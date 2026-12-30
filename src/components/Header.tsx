'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Sprout } from 'lucide-react';

type HeaderProps = {
  studentArea?: boolean;
};

export default function Header({ studentArea = false }: HeaderProps) {
  const pathname = usePathname();
  const [activeHref, setActiveHref] = useState('');

  useEffect(() => {
    const updateActiveHref = () => {
      if (window.location.pathname === '/') {
        setActiveHref(window.location.hash ? `/#${window.location.hash.slice(1)}` : '/');
      } else {
        setActiveHref(window.location.pathname);
      }
    };
    updateActiveHref();
    window.addEventListener('hashchange', updateActiveHref);
    window.addEventListener('popstate', updateActiveHref);
    return () => {
      window.removeEventListener('hashchange', updateActiveHref);
      window.removeEventListener('popstate', updateActiveHref);
    };
  }, [pathname]);

  const isActive = (href: string) => {
    return activeHref === href;
  };

  const selectNavigation = (href: string) => () => setActiveHref(href);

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
            <Link className={isActive('/') ? 'nav-active' : ''} href="/" onClick={selectNavigation('/')}>Início</Link>
            <Link className={isActive('/cursos') ? 'nav-active' : ''} href="/cursos" onClick={selectNavigation('/cursos')}>Cursos</Link>
            <Link className={isActive('/#trilhas') ? 'nav-active' : ''} href="/#trilhas" onClick={selectNavigation('/#trilhas')}>Trilhas</Link>
            <Link className={isActive('/#sobre') ? 'nav-active' : ''} href="/#sobre" onClick={selectNavigation('/#sobre')}>Sobre</Link>
            <Link className={`nav-student-cta ${isActive('/dashboard') ? 'nav-active' : ''}`} href="/dashboard" onClick={selectNavigation('/dashboard')}>Área do estudante</Link>
          </>
        ) : (
          <>
            <Link className={isActive('/') ? 'nav-active' : ''} href="/" onClick={selectNavigation('/')}>Início</Link>
            <Link className={isActive('/cursos') ? 'nav-active' : ''} href="/cursos" onClick={selectNavigation('/cursos')}>Cursos</Link>
            <Link className={isActive('/#trilhas') ? 'nav-active' : ''} href="/#trilhas" onClick={selectNavigation('/#trilhas')}>Trilhas</Link>
            <Link className={isActive('/#sobre') ? 'nav-active' : ''} href="/#sobre" onClick={selectNavigation('/#sobre')}>Sobre</Link>
            <Link className={`nav-login ${isActive('/login') ? 'nav-active' : ''}`} href="/login" onClick={selectNavigation('/login')}>Entrar</Link>
            <Link className={`nav-cta ${isActive('/cadastro') ? 'nav-active' : ''}`} href="/cadastro" onClick={selectNavigation('/cadastro')}>Cadastrar-se</Link>
          </>
        )}
      </nav>
    </header>
  );
}
