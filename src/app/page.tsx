import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Clock3,
  GraduationCap,
  Laptop,
  ListChecks,
  MonitorCheck,
  Sprout,
  Target,
  Users,
} from 'lucide-react';
import Header from '@/components/Header';
import { getCurrentUser } from '@/lib/auth';
import { getCourseCover } from '@/lib/course-cover';
import { getDb } from '@/lib/db';
import { getPublicCatalog } from '@/lib/public-catalog';

export const dynamic = 'force-dynamic';

const benefits = [
  { icon: GraduationCap, title: 'Cursos especializados', detail: 'Conteúdo técnico e aplicado' },
  { icon: Laptop, title: '100% online', detail: 'Estude no seu ritmo' },
  { icon: Award, title: 'Certificado digital', detail: 'Com validação de habilidades' },
  { icon: Sprout, title: 'Foco no campo', detail: 'Soluções reais do agronegócio' },
];

const reasons = [
  { icon: Target, title: 'Aprendizagem orientada a desafios', detail: 'Conteúdo organizado para resolver situações reais da propriedade rural.' },
  { icon: GraduationCap, title: 'Evolução por trilhas', detail: 'Percursos claros do nível iniciante ao avançado.' },
  { icon: Sprout, title: 'Tecnologia aplicada ao campo', detail: 'GPS, drones, sensores, dados e automação em contexto prático.' },
  { icon: Laptop, title: 'Você no controle do ritmo', detail: 'Aulas digitais, materiais objetivos e progresso ao seu alcance.' },
];

export default async function Home() {
  let courses: Array<{ id: string; title: string; description: string; category: string; cover_url: string | null; lesson_count: number }> = [];
  let platformStats = {
    enrolled_students: 0,
    available_courses: 0,
    video_lessons: 0,
  };
  let user: Awaited<ReturnType<typeof getCurrentUser>> = null;

  try {
    const [{ rows: courseRows }, { rows: statsRows }, currentUser] = await Promise.all([
      getDb().query<{ id: string; title: string; description: string; category: string; cover_url: string | null; lesson_count: number }>(
        `select c.id, c.title, c.description, c.category, c.cover_url,
                count(l.id)::int as lesson_count
           from public.courses c
           left join public.lessons l on l.course_id = c.id
          where c.published = true
          group by c.id
          order by c.created_at asc
          limit 5`,
      ),
      getDb().query<{ enrolled_students: number; available_courses: number; video_lessons: number }>(
        `select
           (select count(distinct e.user_id)::int
              from public.enrollments e) as enrolled_students,
           (select count(*)::int
              from public.courses c
             where c.published = true) as available_courses,
           (select count(*)::int
              from public.lessons l
              join public.courses c on c.id = l.course_id
             where c.published = true
               and nullif(btrim(l.video_url), '') is not null) as video_lessons`,
      ),
      getCurrentUser(),
    ]);
    courses = courseRows;
    platformStats = statsRows[0] ?? platformStats;
    user = currentUser;
  } catch (error) {
    console.error('Não foi possível carregar os dados da página inicial:', error);
    const publicCatalog = await getPublicCatalog();
    if (publicCatalog) {
      courses = publicCatalog.courses.slice(0, 5);
      platformStats = {
        enrolled_students: platformStats.enrolled_students,
        available_courses: publicCatalog.availableCourses,
        video_lessons: publicCatalog.videoLessons,
      };
    }
  }
  if (courses.length === 0) {
    const publicCatalog = await getPublicCatalog();
    if (publicCatalog) {
      courses = publicCatalog.courses.slice(0, 5);
      platformStats = {
        enrolled_students: platformStats.enrolled_students,
        available_courses: publicCatalog.availableCourses,
        video_lessons: publicCatalog.videoLessons,
      };
    }
  }
  const stats = [
    {
      icon: Users,
      value: platformStats.enrolled_students.toLocaleString('pt-BR'),
      label: 'Alunos matriculados',
    },
    {
      icon: BookOpen,
      value: platformStats.available_courses.toLocaleString('pt-BR'),
      label: 'Cursos disponíveis',
    },
    {
      icon: MonitorCheck,
      value: platformStats.video_lessons.toLocaleString('pt-BR'),
      label: 'Videoaulas',
    },
  ];

  return (
    <>
      <Header studentArea={!!user} />
      <main className="home-page">
        <section className="hero home-hero" aria-labelledby="home-hero-title">
          <Image
            className="home-hero-image"
            src="/agro-tech-hero.png"
            alt="Tecnologia aplicada ao agronegócio"
            fill
            priority
            sizes="100vw"
          />
          <div className="home-hero-overlay" aria-hidden="true" />
          <div className="hero-copy">
            <span className="eyebrow">
              <Sprout size={15} /> EDUCAÇÃO • INOVAÇÃO • AGRONEGÓCIO
            </span>
            <h1 id="home-hero-title">
              Capacitação em Tecnologia para o <em>Agronegócio</em>
            </h1>
            <p>
              Aprenda, na prática, como a tecnologia está transformando o campo e
              aumente sua produtividade, eficiência e competitividade.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/cursos">
                Explorar cursos <ArrowRight size={18} />
              </Link>
              <Link className="button button-outline" href="/#sobre">
                Como funciona <BookOpen size={18} />
              </Link>
            </div>
            <div className="home-hero-proof" aria-label="Destaques da plataforma">
              <span><b>Conteúdo prático</b><small>Aprenda com exemplos reais</small></span>
              <span><b>Acesse de qualquer lugar</b><small>Estude no seu ritmo</small></span>
            </div>
          </div>
        </section>

        <section className="trust-strip home-benefits" aria-label="Benefícios da plataforma">
          {benefits.map(({ icon: Icon, title, detail }) => (
            <article className="trust-item" key={title}>
              <Icon size={31} strokeWidth={1.8} />
              <span>
                <b>{title}</b>
                <small>{detail}</small>
              </span>
            </article>
          ))}
        </section>

        <section className="section courses-section home-courses" id="trilhas">
          <div className="section-title-row">
            <div>
              <span className="eyebrow">ÁREA DE CURSOS</span>
              <h2>Trilhas de aprendizagem</h2>
              <p>Conteúdos práticos para evoluir no agronegócio com tecnologia.</p>
            </div>
            <Link className="course-section-link" href="/cursos">
              Ver todos os cursos <ArrowRight size={16} />
            </Link>
          </div>
          {courses.length ? (
            <div className="home-course-grid">
              {courses.map((course, index) => {
                return (
                  <article className="home-course-card" key={course.id}>
                    <div className={`home-course-cover course-cover-${index + 1}`}>
                      <Image
                        src={getCourseCover(course.title, course.cover_url)}
                        alt=""
                        fill
                        sizes="(max-width: 700px) 100vw, (max-width: 1000px) 33vw, 20vw"
                      />
                      <span>{course.category || 'Tecnologia no Agro'}</span>
                    </div>
                    <div className="home-course-body">
                      <h3>{course.title}</h3>
                      <p>{course.description}</p>
                      <div className="course-meta">
                        <span>
                          <ListChecks size={14} />
                          {course.lesson_count} {course.lesson_count === 1 ? 'aula' : 'aulas'}
                        </span>
                        <span>
                          <Clock3 size={14} />
                          {Math.max(20, course.lesson_count * 20)} min
                        </span>
                      </div>
                      <Link
                        className="course-arrow"
                        href={`/cursos/${course.id}`}
                        aria-label={`Conhecer ${course.title}`}
                      >
                        <ArrowUpRight size={18} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <BookOpen size={30} />
              <b>Novos cursos estão chegando</b>
              <p>Em breve você encontrará trilhas completas de tecnologia aplicada ao agronegócio.</p>
            </div>
          )}
        </section>

        <section className="stats-section home-stats" aria-label="Nossos resultados">
          {stats.map(({ icon: Icon, value, label }) => (
            <span className="stat-item" key={label}>
              <Icon size={38} strokeWidth={1.8} />
              <span>
                <b>{value}</b>
                <small>{label}</small>
              </span>
            </span>
          ))}
        </section>

        <section className="why-section home-why" id="sobre">
          <div className="why-image">
            <Image
              src="/agro-tech-hero.png"
              alt="Tecnologia aplicada ao agronegócio"
              fill
              sizes="(max-width: 900px) 100vw, 42vw"
            />
          </div>
          <div>
            <span className="eyebrow">DIFERENCIAIS AGROCAPACITA</span>
            <h2>Conhecimento técnico para gerar resultados no campo</h2>
            <div className="why-grid">
              {reasons.map(({ icon: Icon, title, detail }) => (
                <article className="why-card" key={title}>
                  <Icon size={28} strokeWidth={1.8} />
                  <span>
                    <b>{title}</b>
                    <small>{detail}</small>
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div>
            <span className="eyebrow">SEU PRÓXIMO PASSO COMEÇA AQUI</span>
            <h2>Pronto para transformar o seu conhecimento em resultados no campo?</h2>
            <p>Cadastre-se gratuitamente e comece hoje sua jornada na AgroCapacita.</p>
          </div>
          {!user && (
            <Link className="button cta-create-account" href="/cadastro">
              Criar minha conta <ArrowRight size={18} />
            </Link>
          )}
        </section>
      </main>
    </>
  );
}
