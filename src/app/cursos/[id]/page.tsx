import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, PlayCircle } from 'lucide-react';
import Header from '@/components/Header';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { enrollCourse } from '@/app/actions/enrollment';
import { getEmergencyCourse } from '@/lib/public-catalog';

export const dynamic = 'force-dynamic';

type Course = { id: string; title: string; description: string; category: string; published: boolean };
type Lesson = { id: string; title: string; description: string; position: number };

export default async function CourseDetail({ params }: { params: Promise<{id:string}> }) {
  const {id} = await params;
  let course: Course | undefined;
  let lessons: Lesson[] = [];
  try {
    const { rows: courseRows } = await getDb().query<Course>(
      'select id, title, description, category, published from public.courses where id = $1 limit 1',
      [id],
    );
    course = courseRows[0];
  } catch {
    const emergencyCourse = getEmergencyCourse(id);
    if (emergencyCourse) {
      course = { ...emergencyCourse, published: true };
    }
  }
  if (!course || !course.published) notFound();
  if (lessons.length === 0 && course.id === id) {
    try {
      const { rows } = await getDb().query<Lesson>(
        'select id, title, description, position from public.lessons where course_id = $1 order by position',
        [id],
      );
      lessons = rows;
    } catch {
      lessons = [];
    }
  }
  const user = await getCurrentUser();
  let enrolled = false;
  if (user) {
    const { rows } = await getDb().query(
      'select 1 from public.enrollments where course_id = $1 and user_id = $2 limit 1',
      [id, user.id],
    );
    enrolled = rows.length > 0;
  }
  return <><Header studentArea={!!user}/><main className="catalog-page"><Link className="back-to-courses" href="/cursos"><ArrowLeft size={17}/> Voltar para todos os cursos</Link><section className="course-overview"><span className="eyebrow">{course.category}</span><h1>{course.title}</h1><p>{course.description}</p>{user ? enrolled ? <Link className="button button-primary" href="/dashboard">Acessar minha área <ArrowRight size={18}/></Link> : <form action={enrollCourse}><input type="hidden" name="course_id" value={course.id}/><button className="button button-primary">Inscrever-se no curso <ArrowRight size={18}/></button></form> : <Link className="button button-primary" href="/login">Entrar para se inscrever <ArrowRight size={18}/></Link>}</section><section className="course-content-panel"><h2>Conteúdo do curso</h2>{lessons.length ? lessons.map((lesson,index)=><div className="course-lesson" key={lesson.id}><div><b>{String(index+1).padStart(2,'0')} · {lesson.title}</b><p>{lesson.description || 'Aula do curso'}</p></div>{enrolled ? <Link className="lesson-watch-button" href={`/aula/${lesson.id}`}><span className="lesson-watch-icon"><PlayCircle size={24}/></span><span><small>Pronto para aprender</small><b>Assistir aula</b></span><ArrowRight size={18}/></Link> : <span className="lesson-lock"><BookOpen size={15}/> Aula disponível após inscrição</span>}</div>) : <p className="muted">As aulas deste curso serão disponibilizadas em breve.</p>}</section></main></>;
}
