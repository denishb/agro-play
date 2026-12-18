import Link from 'next/link';
export default function NotFound(){return <main className="empty-state" style={{maxWidth:600,margin:'12vh auto'}}><h1>Conteúdo não encontrado</h1><p>Este conteúdo pode ter sido removido ou não está disponível.</p><Link className="button button-primary" href="/dashboard">Voltar ao painel</Link></main>;}
