import Link from 'next/link';
import { Sprout } from 'lucide-react';
import { signIn } from '@/app/actions/auth';

export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const params = await searchParams;
  const errorMessage = params.erro ? 'E-mail ou senha inválidos. Verifique seus dados.' : null;

  return (
    <main className="auth-page">
      <section className="auth-aside">
        <Link className="brand brand-white" href="/">
          <span className="brand-mark"><Sprout /></span>
          <span className="brand-copy">
            <span>Agro<span>Capacita</span></span>
            <small>Tecnologia aplicada ao agro</small>
          </span>
        </Link>
        <div>
          <span className="eyebrow eyebrow-light">BEM-VINDO DE VOLTA</span>
          <h1>Seu conhecimento é a semente da transformação.</h1>
          <p>Continue sua jornada de aprendizagem em tecnologia aplicada ao agronegócio.</p>
        </div>
        <small>Educação • Inovação • Agronegócio</small>
      </section>
      <section className="auth-main">
        <div className="auth-form-wrap">
          <Link className="back-link" href="/">← Voltar ao início</Link>
          <span className="eyebrow">ÁREA DO ALUNO</span>
          <h2>Acesse sua conta</h2>
          <p className="muted">Entre para continuar aprendendo.</p>
          {errorMessage && <p className="alert">{errorMessage}</p>}
          <form action={signIn} className="form-stack">
            <label>
              E-mail
              <input name="email" type="email" placeholder="voce@exemplo.com" required autoComplete="email" />
            </label>
            <label>
              Senha
              <input name="password" type="password" placeholder="Sua senha" required autoComplete="current-password" />
            </label>
            <button className="button button-primary button-full">Entrar na plataforma <span>→</span></button>
          </form>
          <p className="auth-switch"><Link href="/recuperar-senha">Esqueci minha senha</Link></p>
          <p className="auth-switch">Ainda não tem conta? <Link href="/cadastro">Cadastre-se gratuitamente</Link></p>
        </div>
      </section>
    </main>
  );
}
