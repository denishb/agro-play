'use server';
import { redirect } from 'next/navigation';
import { clearSession, createSession, requireUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { hashPassword, verifyPassword } from '@/lib/password';

type LoginProfile = {
  id: string;
  email: string;
  full_name: string;
  password_hash: string | null;
};

function isUniqueViolation(error: unknown) {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === '23505';
}

export async function signIn(formData: FormData) {
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');
  const { rows } = await getDb().query<LoginProfile>(
    'select id, email, full_name, password_hash from public.profiles where lower(email) = $1 limit 1',
    [email],
  );
  const profile = rows[0];
  if (!profile?.password_hash) {
    await hashPassword(password);
    redirect('/login?erro=credenciais');
  }

  const validPassword = await verifyPassword(password, profile.password_hash);
  if (!validPassword) redirect('/login?erro=credenciais');

  if (profile.password_hash.startsWith('$2')) {
    const upgradedHash = await hashPassword(password);
    await getDb().query('update public.profiles set password_hash = $1 where id = $2', [upgradedHash, profile.id]);
  }

  await createSession(profile.id);
  redirect('/dashboard');
}

export async function signUp(formData: FormData) {
  const fullName = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');
  if (fullName.length < 3) redirect('/cadastro?erro=nome');
  if (password.length < 8) redirect('/cadastro?erro=senha');

  const passwordHash = await hashPassword(password);
  let userId: string;
  try {
    const { rows } = await getDb().query<{ id: string }>(
      `insert into public.profiles (full_name, email, password_hash, email_verified_at)
       values ($1, $2, $3, now())
       returning id`,
      [fullName, email, passwordHash],
    );
    userId = rows[0].id;
  } catch (error) {
    if (isUniqueViolation(error)) redirect('/cadastro?erro=email_cadastrado');
    throw error;
  }

  await createSession(userId);
  redirect('/dashboard');
}

export async function signOut() {
  await clearSession();
  redirect('/');
}

export async function changePassword(formData: FormData) {
  const user = await requireUser();
  const currentPassword = String(formData.get('currentPassword') || '');
  const password = String(formData.get('password') || '');
  const confirmation = String(formData.get('confirmation') || '');
  if (password.length < 8) redirect('/atualizar-senha?erro=senha');
  if (password !== confirmation) redirect('/atualizar-senha?erro=nao_confere');

  const client = await getDb().connect();
  let passwordChanged = false;
  try {
    await client.query('begin');
    const { rows } = await client.query<{ password_hash: string | null }>(
      'select password_hash from public.profiles where id = $1 for update',
      [user.id],
    );
    const storedHash = rows[0]?.password_hash;
    if (!storedHash || !(await verifyPassword(currentPassword, storedHash))) {
      await client.query('rollback');
    } else {
      const passwordHash = await hashPassword(password);
      await client.query('update public.profiles set password_hash = $1 where id = $2', [passwordHash, user.id]);
      await client.query('delete from public.app_sessions where profile_id = $1', [user.id]);
      await client.query('commit');
      passwordChanged = true;
    }
  } catch (error) {
    await client.query('rollback');
    throw error;
  } finally {
    client.release();
  }

  if (!passwordChanged) redirect('/atualizar-senha?erro=senha_atual');
  await createSession(user.id);
  redirect('/atualizar-senha?atualizada=1');
}
