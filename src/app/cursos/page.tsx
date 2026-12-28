import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import Header from '@/components/Header';
import { getCurrentUser } from '@/lib/auth';
import { getCourseCover } from '@/lib/course-cover';
import { getDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function Cursos() {
  const [{ rows: courses }, user] = await Promise.all([
    getDb().query<{ id: string; title: string; description: string; category: string; cover_url: string | null }>(
      'select id, title, description, category, cover_url from public.courses where published = true order by created_at asc',
    ),
    getCurrentUser(),
  ]);
  return <><Header studentArea={!!user}/><main className="catalog-page"><div className="catalog-heading"><span className="eyebrow">CATÁLOGO AGROCAPACITA</span><h1>Conhecimento para transformar o campo.</h1><p>Explore cursos e desenvolva habilidades em tecnologia aplicada ao agronegócio.</p></div>{courses.length ? <div className="course-grid">{courses.map(c=><article className="course-card" key={c.id}><div className="course-cover"><img src={c.cover_url || getCourseCover(c.title)} alt=""/><span>{c.category || 'Tecnologia no Agro'}</span></div><div className="course-body"><h3>{c.title}</h3><p>{c.description}</p><Link className="text-link" href={`/cursos/${c.id}`}>Ver conteúdo do curso →</Link></div></article>)}</div> : <div className="empty-state"><BookOpen size={32}/><b>Nenhum curso publicado ainda.</b><p>Volte em breve para conferir as novidades.</p></div>}</main></>;
}
