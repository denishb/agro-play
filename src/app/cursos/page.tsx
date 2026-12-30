import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import Header from '@/components/Header';
import { getCurrentUser } from '@/lib/auth';
import { getCourseCover } from '@/lib/course-cover';
import { getDb } from '@/lib/db';
import { getPublicCatalog } from '@/lib/public-catalog';

export const dynamic = 'force-dynamic';

export default async function Cursos() {
  let courses: Array<{ id: string; title: string; description: string; category: string; cover_url: string | null }> = [];
  let user = null;

  try {
    const [{ rows }, currentUser] = await Promise.all([
      getDb().query<{ id: string; title: string; description: string; category: string; cover_url: string | null }>(
        'select id, title, description, category, cover_url from public.courses where published = true order by created_at asc',
      ),
      getCurrentUser(),
    ]);
    courses = rows;
    user = currentUser;
  } catch {
    const publicCatalog = await getPublicCatalog();
    courses = publicCatalog?.courses.slice(0, 12) ?? [];
  }
  if (courses.length === 0) {
    const publicCatalog = await getPublicCatalog();
    courses = publicCatalog?.courses.slice(0, 12) ?? [];
  }
  return <><Header studentArea={!!user}/><main className="catalog-page"><div className="catalog-heading"><span className="eyebrow">CATÁLOGO AGROCAPACITA</span><h1>Conhecimento para transformar o campo.</h1><p>Explore cursos e desenvolva habilidades em tecnologia aplicada ao agronegócio.</p></div>{courses.length ? <div className="course-grid">{courses.map(c=><article className="course-card" key={c.id}><div className="course-cover"><img src={getCourseCover(c.title, c.cover_url)} alt=""/><span>{c.category || 'Tecnologia no Agro'}</span></div><div className="course-body"><h3>{c.title}</h3><p>{c.description}</p><Link className="text-link" href={`/cursos/${c.id}`}>Ver conteúdo do curso →</Link></div></article>)}</div> : <div className="empty-state"><BookOpen size={32}/><b>Nenhum curso publicado ainda.</b><p>Volte em breve para conferir as novidades.</p></div>}</main></>;
}
