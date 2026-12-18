'use server';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
export async function enrollCourse(formData: FormData) {
  const courseId = String(formData.get('course_id') || '');
  const user = await requireUser();
  const { rows } = await getDb().query(
    `insert into public.enrollments (user_id, course_id)
     select $1, c.id from public.courses c
      where c.id = $2 and c.published = true
     on conflict (user_id, course_id) do nothing
     returning id`,
    [user.id, courseId],
  );
  if (!rows.length) {
    const { rows: existing } = await getDb().query(
      'select 1 from public.enrollments where user_id = $1 and course_id = $2 limit 1',
      [user.id, courseId],
    );
    if (!existing.length) throw new Error('Não foi possível realizar sua inscrição.');
  }
  redirect('/dashboard');
}
