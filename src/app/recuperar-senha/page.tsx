import Link from 'next/link';

export default function RecuperarSenha() {
  return (
    <main className="auth-page">
      <section className="auth-main">
        <div className="auth-form-wrap">
          <Link className="back-link" href="/login">← Voltar ao login</Link>
          <span className="eyebrow">RECUPERAÇÃO DE ACESSO</span>
          <h2>Esqueceu sua senha?</h2>
          <p className="muted">
            A recuperação automática por e-mail não está disponível. Peça ajuda ao administrador da plataforma.
          </p>
        </div>
      </section>
    </main>
  );
}
