import Link from 'next/link';
import { BookOpen, CheckCircle2, Clock3, GraduationCap, Sprout } from 'lucide-react';
import { requireUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import LogoutButton from '@/components/LogoutButton';
type Enrollment = { course_id: string; courses: { id: string; title: string; description: string; category: string } };

export const dynamic = 'force-dynamic';

export default async function Dashboard() {
  const user = await requireUser();
  const [{ rows: enrollments }, { rows: progress }] = await Promise.all([
    getDb().query<Enrollment>(
      `select e.course_id,
              json_build_object('id', c.id, 'title', c.title, 'description', c.description, 'category', c.category) as courses
         from public.enrollments e
         join public.courses c on c.id = e.course_id
        where e.user_id = $1`,
      [user.id],
    ),
    getDb().query<{ id: string; completed: boolean }>(
      'select id, completed from public.lesson_progress where user_id = $1 and completed = true',
      [user.id],
    ),
  ]);
  const completed = progress.length;
  const name = user.full_name || user.email.split('@')[0] || 'Aluno';
  return <div className="app-shell"><aside className="app-sidebar"><Link className="brand" href="/"><span className="brand-mark"><Sprout/></span><span>Agro<span>Capacita</span></span></Link><span className="side-label">MENU PRINCIPAL</span><Link className="side-link active" href="/dashboard">▦　Visão geral</Link><Link className="side-link" href="/cursos">▤　Explorar cursos</Link><Link className="side-link" href="/atualizar-senha">🔒　Alterar senha</Link>{user.role==='admin' && <Link className="side-link" href="/admin">⚙　Administração</Link>}<div className="sidebar-bottom"><div className="user-mini"><span>{name.slice(0,1).toUpperCase()}</span><div><b>{name}</b><small>{user.role==='admin'?'Administrador':'Aluno'}</small></div></div><LogoutButton/></div></aside><main className="app-main"><header className="app-header"><div><span className="eyebrow">SEU ESPAÇO DE APRENDIZAGEM</span><h1>Olá, {name.split(' ')[0]}! 👋</h1><p className="muted">Que tal avançar um pouco mais hoje?</p></div><Link href="/cursos" className="button button-primary">Explorar cursos <span>→</span></Link></header><section className="stats-grid"><article className="stat-card"><span><BookOpen/></span><b>{enrollments.length}</b><small>Cursos inscritos</small></article><article className="stat-card"><span><CheckCircle2/></span><b>{completed}</b><small>Aulas concluídas</small></article><article className="stat-card"><span><GraduationCap/></span><b>{completed>0?'Em evolução':'0%'}</b><small>Seu progresso</small></article><article className="stat-card"><span><Clock3/></span><b>—</b><small>Tempo de estudo</small></article></section><section className="dashboard-section"><div className="section-title-row"><div><span className="eyebrow">SUA APRENDIZAGEM</span><h2>Meus cursos</h2></div><Link className="text-link" href="/cursos">Ver catálogo →</Link></div>{enrollments.length ? <div className="course-grid">{enrollments.map(e=><article className="course-card" key={e.course_id}><div className="course-cover"><BookOpen size={32}/><span>{e.courses.category || 'Tecnologia no Agro'}</span></div><div className="course-body"><h3>{e.courses.title}</h3><p>{e.courses.description}</p><Link className="text-link" href={`/cursos`}>Acessar curso →</Link></div></article>)}</div> : <div className="empty-state"><BookOpen size={30}/><b>Você ainda não está inscrito em nenhum curso.</b><p>Explore o catálogo e encontre sua próxima trilha de aprendizagem.</p><Link className="button button-primary" href="/cursos">Explorar cursos</Link></div>}</section></main></div>;
}
