import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { completeLesson } from '@/app/actions/progress';
type Lesson = { id: string; title: string; description: string; video_url: string | null; course_id: string; course_title: string };

export const dynamic = 'force-dynamic';

export default async function Aula({ params }: { params: Promise<{id:string}> }) {
  const { id } = await params;
  const user = await requireUser();
  const { rows: lessons } = await getDb().query<Lesson>(
    `select l.id, l.title, l.description, l.video_url, l.course_id, c.title as course_title
       from public.lessons l
       join public.courses c on c.id = l.course_id
      where l.id = $1 and c.published = true`,
    [id],
  );
  const lesson = lessons[0];
  if (!lesson) notFound();

  if (user.role !== 'admin') {
    const { rows } = await getDb().query(
      'select 1 from public.enrollments where user_id = $1 and course_id = $2 limit 1',
      [user.id, lesson.course_id],
    );
    if (!rows.length) notFound();
  }

  const { rows: progressRows } = await getDb().query<{ completed: boolean }>(
    'select completed from public.lesson_progress where user_id = $1 and lesson_id = $2 limit 1',
    [user.id, id],
  );
  const progress = progressRows[0];
  const embed = lesson.video_url?.replace('watch?v=', 'embed/').replace('youtu.be/', 'www.youtube.com/embed/');
  return <main className="lesson-page"><header className="lesson-header"><Link href="/dashboard" className="brand"><span className="brand-mark">A</span><span>Agro<span>Capacita</span></span></Link><Link href="/cursos" className="text-link">Voltar aos cursos</Link></header><div className="lesson-content"><span className="eyebrow">{lesson.course_title || 'CURSO'}</span><h1>{lesson.title}</h1><div className="video-frame">{embed ? <iframe src={embed} title={lesson.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/> : <p>Vídeo ainda não disponível.</p>}</div><div className="lesson-description"><div><h2>Sobre esta aula</h2><p>{lesson.description || 'Conteúdo de aprendizagem AgroCapacita.'}</p></div><form action={completeLesson}><input type="hidden" name="lesson_id" value={lesson.id}/><button className="button button-primary" disabled={!!progress?.completed}>{progress?.completed?'✓ Aula concluída':'Marcar como concluída'}</button></form></div></div></main>;
}
