import Link from 'next/link';
import { Sprout } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer" id="contato">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link className="brand" href="/">
            <span className="brand-mark"><Sprout size={20} /></span>
            <span className="brand-copy">
              <span>Agro<span>Capacita</span></span>
              <small>Tecnologia aplicada ao agro</small>
            </span>
          </Link>
          <p>Aprender, evoluir e levar tecnologia para cada etapa do campo.</p>
        </div>
        <nav className="footer-links" aria-label="Links do rodapé">
          <b>Explore</b>
          <Link href="/#trilhas">Trilhas</Link>
          <Link href="/cursos">Todos os cursos</Link>
          <Link href="/#sobre">Sobre nós</Link>
        </nav>
        <nav className="footer-links" aria-label="Acesso da plataforma">
          <b>Minha área</b>
          <Link href="/login">Entrar</Link>
          <Link href="/cadastro">Criar conta</Link>
          <Link href="/dashboard">Meus cursos</Link>
        </nav>
      </div>
      <div className="footer-bottom">
        <small>© {new Date().getFullYear()} AgroCapacita. Todos os direitos reservados.</small>
        <span>Educação • Inovação • Agronegócio</span>
      </div>
    </footer>
  );
}
