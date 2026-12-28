import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BookOpen, PlayCircle } from 'lucide-react';
import Header from '@/components/Header';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { enrollCourse } from '@/app/actions/enrollment';

export const dynamic = 'force-dynamic';

type Course = { id: string; title: string; description: string; category: string; published: boolean };
type Lesson = { id: string; title: string; description: string; position: number };

export default async function CourseDetail({ params }: { params: Promise<{id:string}> }) {
  const {id} = await params;
  const { rows: courseRows } = await getDb().query<Course>(
    'select id, title, description, category, published from public.courses where id = $1 limit 1',
    [id],
  );
  const course = courseRows[0];
  if (!course || !course.published) notFound();
  const { rows: lessons } = await getDb().query<Lesson>(
    'select id, title, description, position from public.lessons where course_id = $1 order by position',
    [id],
  );
  const user = await getCurrentUser();
  let enrolled = false;
  if (user) {
    const { rows } = await getDb().query(
      'select 1 from public.enrollments where course_id = $1 and user_id = $2 limit 1',
      [id, user.id],
    );
    enrolled = rows.length > 0;
  }
  return <><Header studentArea={!!user}/><main className="catalog-page"><Link className="back-link" href="/cursos">← Voltar ao catálogo</Link><section className="course-overview"><span className="eyebrow">{course.category}</span><h1>{course.title}</h1><p>{course.description}</p>{user ? enrolled ? <Link className="button button-primary" href="/dashboard">Acessar minha área →</Link> : <form action={enrollCourse}><input type="hidden" name="course_id" value={course.id}/><button className="button button-primary">Inscrever-se no curso →</button></form> : <Link className="button button-primary" href="/login">Entrar para se inscrever →</Link>}</section><section className="course-content-panel"><h2>Conteúdo do curso</h2>{lessons.length ? lessons.map((lesson,index)=><div className="course-lesson" key={lesson.id}><div><b>{String(index+1).padStart(2,'0')} · {lesson.title}</b><p>{lesson.description || 'Aula do curso'}</p></div>{enrolled ? <Link className="text-link" href={`/aula/${lesson.id}`}><PlayCircle size={16}/> Assistir</Link> : <span className="lesson-lock"><BookOpen size={15}/> Aula</span>}</div>) : <p className="muted">As aulas deste curso serão disponibilizadas em breve.</p>}</section></main></>;
}
