import Link from 'next/link';
import { BookOpen, CheckCircle2, Clock3, GraduationCap, Sprout } from 'lucide-react';
import { requireUser } from '@/lib/auth';
import { getCourseCover } from '@/lib/course-cover';
import { getDb } from '@/lib/db';
import LogoutButton from '@/components/LogoutButton';
type Enrollment = {
  course_id: string;
  courses: { id: string; title: string; description: string; category: string; cover_url: string | null };
  lesson_count: number;
  completed_lessons: number;
};

export const dynamic = 'force-dynamic';

export default async function Dashboard() {
  const user = await requireUser();
  const [{ rows: enrollments }, { rows: progress }] = await Promise.all([
    getDb().query<Enrollment>(
      `select e.course_id,
              json_build_object('id', c.id, 'title', c.title, 'description', c.description, 'category', c.category, 'cover_url', c.cover_url) as courses,
              count(distinct l.id)::int as lesson_count,
              count(distinct lp.lesson_id) filter (where lp.completed = true)::int as completed_lessons
         from public.enrollments e
         join public.courses c on c.id = e.course_id
         left join public.lessons l on l.course_id = c.id
         left join public.lesson_progress lp on lp.lesson_id = l.id and lp.user_id = e.user_id
        where e.user_id = $1
        group by e.course_id, c.id
        order by case
                   when lower(c.category) = 'iniciante' then 1
                   when lower(c.category) = 'intermediario' then 2
                   when lower(c.category) = 'avancado' then 3
                   else 4
                 end,
                 c.created_at asc`,
      [user.id],
    ),
    getDb().query<{ id: string; completed: boolean }>(
      'select id, completed from public.lesson_progress where user_id = $1 and completed = true',
      [user.id],
    ),
  ]);
  const completed = progress.length;
  const totalLessons = enrollments.reduce((total, enrollment) => total + enrollment.lesson_count, 0);
  const totalCompleted = enrollments.reduce((total, enrollment) => total + enrollment.completed_lessons, 0);
  const overallProgress = totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;
  const name = user.full_name || user.email.split('@')[0] || 'Aluno';
  return <div className="app-shell"><aside className="app-sidebar"><Link className="brand" href="/"><span className="brand-mark"><Sprout size={23}/></span><span className="brand-copy"><span>Agro<span>Capacita</span></span><small>Tecnologia aplicada ao agro</small></span></Link><span className="side-label">MENU PRINCIPAL</span><Link className="side-link active" href="/dashboard">▦　Visão geral</Link><Link className="side-link" href="/cursos">▤　Explorar cursos</Link><Link className="side-link" href="/atualizar-senha">🔒　Alterar senha</Link>{user.role==='admin' && <Link className="side-link" href="/admin">⚙　Administração</Link>}<div className="sidebar-courses"><span className="side-label">CURSOS INSCRITOS</span>{enrollments.length ? enrollments.map(e=>{const courseProgress=e.lesson_count>0 ? Math.round((e.completed_lessons/e.lesson_count)*100) : 0; return <Link className={`sidebar-course-link ${courseProgress===100?'completed':''}`} href={`/cursos/${e.course_id}`} key={e.course_id}><BookOpen size={14}/><span>{e.courses.title}</span>{courseProgress===100 && <b className="course-complete">100%</b>}</Link>}) : <small className="sidebar-course-empty">Nenhum curso inscrito.</small>}</div><div className="sidebar-bottom"><div className="user-mini"><span>{name.slice(0,1).toUpperCase()}</span><div><b>{name}</b><small>{user.role==='admin'?'Administrador':'Aluno'}</small></div></div><LogoutButton/></div></aside><main className="app-main"><header className="app-header"><div><span className="eyebrow">SEU ESPAÇO DE APRENDIZAGEM</span><h1>Olá, {name.split(' ')[0]}! 👋</h1><p className="muted">Que tal avançar um pouco mais hoje?</p></div><Link href="/cursos" className="button button-primary">Explorar cursos <span>→</span></Link></header><section className="stats-grid"><article className="stat-card"><span><BookOpen/></span><b>{enrollments.length}</b><small>Cursos inscritos</small></article><article className="stat-card"><span><CheckCircle2/></span><b>{completed}</b><small>Aulas concluídas</small></article><article className="stat-card"><span><GraduationCap/></span><b>{overallProgress}%</b><small>Seu progresso</small></article><article className="stat-card"><span><Clock3/></span><b>—</b><small>Tempo de estudo</small></article></section><section className="dashboard-section"><div className="section-title-row"><div><span className="eyebrow">SUA APRENDIZAGEM</span><h2>Meus cursos</h2></div><Link className="text-link" href="/cursos">Ver catálogo →</Link></div>{enrollments.length ? <div className="course-grid">{enrollments.map(e=><article className="course-card" key={e.course_id}><div className="course-cover"><img src={getCourseCover(e.courses.title, e.courses.cover_url)} alt=""/><span>{e.courses.category || 'Tecnologia no Agro'}</span></div><div className="course-body"><h3>{e.courses.title}</h3><p>{e.courses.description}</p><Link className="text-link" href={`/cursos/${e.course_id}`}>Acessar curso →</Link></div></article>)}</div> : <div className="empty-state"><BookOpen size={30}/><b>Você ainda não está inscrito em nenhum curso.</b><p>Explore o catálogo e encontre sua próxima trilha de aprendizagem.</p><Link className="button button-primary" href="/cursos">Explorar cursos</Link></div>}</section></main></div>;
}
