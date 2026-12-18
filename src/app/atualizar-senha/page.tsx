import Link from 'next/link';
import { changePassword } from '@/app/actions/auth';
import { requireUser } from '@/lib/auth';

export default async function AtualizarSenha({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string; atualizada?: string }>;
}) {
  await requireUser();
  const params = await searchParams;
  const errorMessages: Record<string, string> = {
    senha: 'A senha precisa ter pelo menos 8 caracteres.',
    nao_confere: 'As senhas não conferem.',
    senha_atual: 'A senha atual está incorreta.',
  };
  const errorMessage = params.erro ? errorMessages[params.erro] || errorMessages.senha_atual : null;

  return (
    <main className="auth-page">
      <section className="auth-main">
        <div className="auth-form-wrap">
          <Link className="back-link" href="/dashboard">← Voltar ao painel</Link>
          <span className="eyebrow">SEGURANÇA DA CONTA</span>
          <h2>Altere sua senha</h2>
          <p className="muted">Confirme sua senha atual e escolha uma nova com pelo menos 8 caracteres.</p>
          {errorMessage && <p className="alert">{errorMessage}</p>}
          {params.atualizada && <p className="success">Senha alterada com sucesso.</p>}
          <form action={changePassword} className="form-stack">
            <label>
              Senha atual
              <input name="currentPassword" type="password" required autoComplete="current-password" />
            </label>
            <label>
              Nova senha
              <input name="password" type="password" required minLength={8} autoComplete="new-password" />
            </label>
            <label>
              Confirme a nova senha
              <input name="confirmation" type="password" required minLength={8} autoComplete="new-password" />
            </label>
            <button className="button button-primary button-full">Alterar senha</button>
          </form>
        </div>
      </section>
    </main>
  );
}
