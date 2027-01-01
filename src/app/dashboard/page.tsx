import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
  LayoutDashboard,
  Sprout,
  Target,
  Trophy,
} from 'lucide-react';
import { requireUser } from '@/lib/auth';
import { getCourseCover } from '@/lib/course-cover';
import { getDb } from '@/lib/db';
import LogoutButton from '@/components/LogoutButton';
type Enrollment = {
  course_id: string;
  courses: { id: string; title: string; description: string; category: string; cover_url: string | null };
  lesson_count: number;
  completed_lessons: number;
  has_quiz_activity: boolean;
  has_lesson_activity: boolean;
};

type RecentProgress = {
  lesson_id: string;
  lesson_title: string;
  course_id: string;
  course_title: string;
  completed_at: Date | null;
};

type QuizAttempt = {
  lesson_id: string;
  lesson_title: string;
  course_id: string;
  course_title: string;
  score: number;
  attempted_at: Date;
};

export const dynamic = 'force-dynamic';

export default async function Dashboard() {
  const user = await requireUser();
  const [
    { rows: enrollments },
    { rows: progress },
    { rows: recentProgress },
    { rows: quizAttempts },
  ] = await Promise.all([
    getDb().query<Enrollment>(
      `select e.course_id,
              json_build_object('id', c.id, 'title', c.title, 'description', c.description, 'category', c.category, 'cover_url', c.cover_url) as courses,
              count(distinct l.id)::int as lesson_count,
              count(distinct lp.lesson_id) filter (where lp.completed = true)::int as completed_lessons,
              exists (
                select 1
                  from public.lesson_quiz_attempts qa
                  join public.lessons quiz_lesson on quiz_lesson.id = qa.lesson_id
                 where qa.user_id = e.user_id
                   and quiz_lesson.course_id = c.id
              ) as has_quiz_activity,
              exists (
                select 1
                  from public.lesson_progress lp_activity
                  join public.lessons activity_lesson on activity_lesson.id = lp_activity.lesson_id
                 where lp_activity.user_id = e.user_id
                   and activity_lesson.course_id = c.id
              ) as has_lesson_activity
         from public.enrollments e
         join public.courses c on c.id = e.course_id
         left join public.lessons l on l.course_id = c.id
         left join public.lesson_progress lp on lp.lesson_id = l.id and lp.user_id = e.user_id
        where e.user_id = $1
        group by e.course_id, e.user_id, c.id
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
    getDb().query<RecentProgress>(
      `select l.id as lesson_id,
              l.title as lesson_title,
              c.id as course_id,
              c.title as course_title,
              lp.completed_at
         from public.lesson_progress lp
         join public.lessons l on l.id = lp.lesson_id
         join public.courses c on c.id = l.course_id
        where lp.user_id = $1
          and lp.completed = true
          and lp.completed_at is not null
        order by lp.completed_at desc
        limit 5`,
      [user.id],
    ),
    getDb().query<QuizAttempt>(
      `select l.id as lesson_id,
              l.title as lesson_title,
              c.id as course_id,
              c.title as course_title,
              qa.score,
              qa.attempted_at
         from public.lesson_quiz_attempts qa
         join public.lessons l on l.id = qa.lesson_id
         join public.courses c on c.id = l.course_id
        where qa.user_id = $1
        order by qa.attempted_at desc
        limit 5`,
      [user.id],
    ),
  ]);
  const completed = progress.length;
  const totalLessons = enrollments.reduce((total, enrollment) => total + enrollment.lesson_count, 0);
  const totalCompleted = enrollments.reduce((total, enrollment) => total + enrollment.completed_lessons, 0);
  const overallProgress = totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;
  const name = user.full_name || user.email.split('@')[0] || 'Aluno';

  const getCourseStatus = (enrollment: Enrollment) => {
    if (
      enrollment.lesson_count > 0
      && enrollment.completed_lessons === enrollment.lesson_count
    ) {
      return 'Concluído';
    }

    if (
      enrollment.completed_lessons > 0
      || enrollment.has_lesson_activity
      || enrollment.has_quiz_activity
    ) {
      return 'Em andamento';
    }

    return 'Não iniciado';
  };

  const inProgress = enrollments.filter(
    (enrollment) => getCourseStatus(enrollment) === 'Em andamento',
  );
  const notStarted = enrollments.filter(
    (enrollment) => getCourseStatus(enrollment) === 'Não iniciado',
  );
  const completedCourses = enrollments.filter(
    (enrollment) => getCourseStatus(enrollment) === 'Concluído',
  );

  const recentActivities = [
    ...recentProgress.map((item) => ({
      type: 'progress' as const,
      date: item.completed_at,
      title: item.lesson_title,
      courseTitle: item.course_title,
      courseId: item.course_id,
    })),
    ...quizAttempts.map((item) => ({
      type: 'quiz' as const,
      date: item.attempted_at,
      title: item.lesson_title,
      courseTitle: item.course_title,
      courseId: item.course_id,
      score: item.score,
    })),
  ].sort((a, b) => {
    const aTime = a.date ? new Date(a.date).getTime() : 0;
    const bTime = b.date ? new Date(b.date).getTime() : 0;
    return bTime - aTime;
  }).slice(0, 6);

  const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <Link className="dashboard-brand" href="/">
          <span className="dashboard-brand-mark"><Sprout size={23} /></span>
          <span className="dashboard-brand-copy">
            <strong>Agro<span>Capacita</span></strong>
            <small>Área do estudante</small>
          </span>
        </Link>

        <nav className="dashboard-nav" aria-label="Navegação do estudante">
          <Link className="dashboard-nav-link active" href="/dashboard">
            <LayoutDashboard size={18} />
            <span>Visão geral</span>
          </Link>
          <Link className="dashboard-nav-link" href="/cursos">
            <BookOpen size={18} />
            <span>Explorar cursos</span>
          </Link>
          <Link className="dashboard-nav-link" href="/atualizar-senha">
            <Target size={18} />
            <span>Alterar senha</span>
          </Link>
          {user.role === 'admin' && (
            <Link className="dashboard-nav-link" href="/admin">
              <GraduationCap size={18} />
              <span>Administração</span>
            </Link>
          )}
        </nav>

        <div className="dashboard-sidebar-courses">
          <span className="dashboard-sidebar-label">MEUS CURSOS</span>
          {enrollments.length ? enrollments.slice(0, 5).map((enrollment) => {
            const courseProgress = enrollment.lesson_count > 0
              ? Math.round((enrollment.completed_lessons / enrollment.lesson_count) * 100)
              : 0;
            return (
              <Link className="dashboard-sidebar-course" href={`/cursos/${enrollment.course_id}`} key={enrollment.course_id}>
                <span>{enrollment.courses.title}</span>
                  <small>{getCourseStatus(enrollment)} · {courseProgress}% concluído</small>
              </Link>
            );
          }) : (
            <small className="dashboard-sidebar-empty">Nenhum curso inscrito.</small>
          )}
        </div>

        <div className="dashboard-user">
          <span className="dashboard-user-avatar">{name.slice(0, 1).toUpperCase()}</span>
          <div>
            <strong>{name}</strong>
            <small>{user.role === 'admin' ? 'Administrador' : 'Estudante'}</small>
          </div>
          <LogoutButton />
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="dashboard-eyebrow">SUA ÁREA DE APRENDIZAGEM</span>
            <h1>Olá, {name.split(' ')[0]}!</h1>
            <p>Acompanhe sua evolução e continue aprendendo no seu ritmo.</p>
          </div>
          <Link className="dashboard-primary-button" href="/cursos">
            Explorar cursos
            <ArrowRight size={17} />
          </Link>
        </header>

        <section className="dashboard-overview" aria-label="Resumo do progresso">
          <article className="dashboard-stat-card">
            <span className="dashboard-stat-icon"><BookOpen size={20} /></span>
            <div>
              <small>Cursos inscritos</small>
              <strong>{enrollments.length}</strong>
            </div>
          </article>
          <article className="dashboard-stat-card">
            <span className="dashboard-stat-icon"><CheckCircle2 size={20} /></span>
            <div>
              <small>Aulas concluídas</small>
              <strong>{completed}</strong>
            </div>
          </article>
          <article className="dashboard-stat-card dashboard-stat-progress">
            <span className="dashboard-stat-icon"><GraduationCap size={20} /></span>
            <div>
              <small>Progresso geral</small>
              <strong>{overallProgress}%</strong>
            </div>
            <span className="dashboard-progress-track" aria-hidden="true">
              <span style={{ width: `${overallProgress}%` }} />
            </span>
          </article>
          <article className="dashboard-stat-card">
            <span className="dashboard-stat-icon"><Trophy size={20} /></span>
            <div>
              <small>Resultados de quiz</small>
              <strong>{quizAttempts.length}</strong>
            </div>
          </article>
        </section>

        <section className="dashboard-content-grid">
          <div className="dashboard-courses-section">
            <div className="dashboard-section-heading">
              <div>
                <span className="dashboard-eyebrow">CONTINUE APRENDENDO</span>
                <h2>Meus cursos</h2>
              </div>
              <Link href="/cursos">Ver catálogo <ArrowRight size={15} /></Link>
            </div>

            {enrollments.length ? (
              <div className="dashboard-course-grid">
                {enrollments.map((enrollment) => {
                  const courseProgress = enrollment.lesson_count > 0
                    ? Math.round((enrollment.completed_lessons / enrollment.lesson_count) * 100)
                    : 0;
                  const status = getCourseStatus(enrollment);

                  return (
                    <article className="dashboard-course-card" key={enrollment.course_id}>
                      <div className="dashboard-course-cover">
                        <Image
                          src={getCourseCover(enrollment.courses.title, enrollment.courses.cover_url)}
                          alt=""
                          fill
                          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                        />
                        <span className={`dashboard-course-status status-${status === 'Concluído' ? 'completed' : status === 'Em andamento' ? 'progress' : 'new'}`}>
                          {status}
                        </span>
                      </div>
                      <div className="dashboard-course-body">
                        <span className="dashboard-course-category">{enrollment.courses.category || 'Tecnologia no Agro'}</span>
                        <h3>{enrollment.courses.title}</h3>
                        <p>{enrollment.completed_lessons} de {enrollment.lesson_count} aulas concluídas</p>
                        <div className="dashboard-course-progress" aria-label={`${courseProgress}% concluído`}>
                          <span style={{ width: `${courseProgress}%` }} />
                        </div>
                        <div className="dashboard-course-footer">
                          <strong>{courseProgress}%</strong>
                          <Link href={`/cursos/${enrollment.course_id}`}>
                            {status === 'Concluído' ? 'Revisar curso' : status === 'Em andamento' ? 'Continuar estudando' : 'Começar curso'}
                            <ArrowRight size={15} />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="dashboard-empty">
                <span><BookOpen size={28} /></span>
                <h3>Você ainda não iniciou sua jornada</h3>
                <p>Explore o catálogo e escolha uma trilha para começar.</p>
                <Link className="dashboard-primary-button" href="/cursos">
                  Explorar cursos
                  <ArrowRight size={17} />
                </Link>
              </div>
            )}
          </div>

          <aside className="dashboard-side-content">
            <section className="dashboard-panel">
              <div className="dashboard-panel-heading">
                <div>
                  <span className="dashboard-eyebrow">ATIVIDADE</span>
                  <h2>Recentes</h2>
                </div>
                <Clock3 size={19} />
              </div>
              {recentActivities.length ? (
                <div className="dashboard-activity-list">
                  {recentActivities.map((activity, index) => (
                    <Link
                      className="dashboard-activity"
                      href={`/cursos/${activity.courseId}`}
                      key={`${activity.type}-${activity.courseId}-${activity.title}-${index}`}
                    >
                      <span className={`dashboard-activity-icon ${activity.type}`}>
                        {activity.type === 'quiz' ? <Award size={16} /> : <CheckCircle2 size={16} />}
                      </span>
                      <div>
                        <strong>
                          {activity.type === 'quiz'
                            ? `Quiz concluído: ${activity.score}/5`
                            : 'Aula concluída'}
                        </strong>
                        <small>{activity.title}</small>
                        {activity.date && <time>{dateFormatter.format(new Date(activity.date))}</time>}
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="dashboard-panel-empty">
                  <Clock3 size={24} />
                  <p>Nenhuma atividade registrada ainda.</p>
                </div>
              )}
            </section>

            <section className="dashboard-panel dashboard-summary-panel">
              <div className="dashboard-panel-heading">
                <div>
                  <span className="dashboard-eyebrow">SEUS RESULTADOS</span>
                  <h2>Resumo</h2>
                </div>
                <Target size={19} />
              </div>
              <div className="dashboard-summary-list">
                <div><span>Não iniciados</span><strong>{notStarted.length}</strong></div>
                <div><span>Em andamento</span><strong>{inProgress.length}</strong></div>
                <div><span>Concluídos</span><strong>{completedCourses.length}</strong></div>
              </div>
            </section>
          </aside>
        </section>
      </main>
    </div>
  );
}
