import Link from 'next/link';
import { Sprout } from 'lucide-react';
export default function Header() { return <header className="topbar"><Link className="brand" href="/"><span className="brand-mark"><Sprout size={23}/></span><span>Agro<span>Capacita</span></span></Link><nav><Link href="/cursos">Cursos</Link><Link href="/#sobre">Sobre</Link><Link className="nav-login" href="/login">Entrar</Link><Link className="nav-cta" href="/cadastro">Começar agora</Link></nav></header>; }
