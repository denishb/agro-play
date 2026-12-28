import Link from 'next/link';
import { Sprout } from 'lucide-react';

type HeaderProps = {
  studentArea?: boolean;
};

export default function Header({ studentArea = false }: HeaderProps) {
  return (
    <header className="topbar">
      <Link className="brand" href="/">
        <span className="brand-mark"><Sprout size={23} /></span>
        <span className="brand-copy">
          <span>Agro<span>Capacita</span></span>
          <small>Tecnologia aplicada ao agro</small>
        </span>
      </Link>
      <nav>
        {studentArea ? (
          <>
            <Link href="/">Início</Link>
            <Link className="nav-login" href="/dashboard">Área do estudante</Link>
          </>
        ) : (
          <>
            <Link href="/">Início</Link>
            <Link href="/cursos">Cursos</Link>
            <Link href="/#trilhas">Trilhas</Link>
            <Link href="/#sobre">Sobre</Link>
            <Link href="/#contato">Contato</Link>
            <Link className="nav-login" href="/login">Entrar</Link>
            <Link className="nav-cta" href="/cadastro">Cadastrar-se</Link>
          </>
        )}
      </nav>
    </header>
  );
}
