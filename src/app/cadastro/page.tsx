import Link from 'next/link';
import { Sprout } from 'lucide-react';
import { signUp } from '@/app/actions/auth';

export default async function Cadastro({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const params = await searchParams;
  const errorMessages: Record<string, string> = {
    nome: 'Informe um nome com pelo menos 3 caracteres.',
    senha: 'A senha precisa ter pelo menos 8 caracteres.',
    email_cadastrado: 'Este e-mail já tem uma conta. Tente fazer login.',
    cadastro: 'Não foi possível concluir o cadastro. Verifique os dados e tente novamente.',
  };
  const errorMessage = params.erro ? errorMessages[params.erro] || errorMessages.cadastro : null;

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
          <span className="eyebrow eyebrow-light">APRENDA E EVOLUA</span>
          <h1>Plante conhecimento. Colha oportunidades.</h1>
          <p>Faça parte de uma comunidade que acredita no poder da tecnologia para transformar o agronegócio.</p>
        </div>
        <small>Educação • Inovação • Agronegócio</small>
      </section>
      <section className="auth-main">
        <div className="auth-form-wrap">
          <Link className="back-link" href="/">← Voltar ao início</Link>
          <span className="eyebrow">CRIE SUA CONTA</span>
          <h2>Comece sua jornada</h2>
          <p className="muted">Cadastre-se e entre na plataforma imediatamente.</p>
          {errorMessage && <p className="alert">{errorMessage}</p>}
          <form action={signUp} className="form-stack">
            <label>
              Nome completo
              <input name="name" type="text" placeholder="Seu nome" required minLength={3} autoComplete="name" />
            </label>
            <label>
              E-mail
              <input name="email" type="email" placeholder="voce@exemplo.com" required autoComplete="email" />
            </label>
            <label>
              Senha
              <input name="password" type="password" placeholder="Mínimo de 8 caracteres" required minLength={8} autoComplete="new-password" />
            </label>
            <button className="button button-primary button-full">Criar minha conta <span>→</span></button>
          </form>
          <p className="auth-switch">Já possui cadastro? <Link href="/login">Faça login</Link></p>
        </div>
      </section>
    </main>
  );
}
