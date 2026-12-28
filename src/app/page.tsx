import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, Clock3, Cpu, ListChecks, Satellite, ScanLine, Sprout, Wifi } from 'lucide-react';
import Header from '@/components/Header';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

function getCourseCover(title: string) {
  const normalized = title.toLowerCase();
  if (normalized.includes('gps') || normalized.includes('georrefer')) return '/course-covers/gps-agriculture.jpg';
  if (normalized.includes('drone')) return '/course-covers/drone-agriculture.jpg';
  if (normalized.includes('sensor') || normalized.includes('iot')) return '/course-covers/iot-sensors.jpg';
  if (normalized.includes('agricultura de precisão')) return '/course-covers/precision-agriculture.jpg';
  if (normalized.includes('informática')) return '/course-covers/informatics-agriculture.jpg';
  if (normalized.includes('dados') || normalized.includes('análise') || normalized.includes('planilha')) return '/course-covers/data-analysis.jpg';
  return '/course-covers/agriculture-4.jpg';
}

export default async function Home() {
  const [{ rows: courses }, user] = await Promise.all([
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
    getCurrentUser(),
  ]);
  const areas = [{icon:Cpu,title:'Agricultura 4.0',desc:'Automação, conectividade e inteligência aplicada ao campo.'},{icon:Satellite,title:'GPS Agrícola',desc:'Georreferenciamento, orientação e agricultura de precisão.'},{icon:ScanLine,title:'Drones no Agro',desc:'Mapeamento, monitoramento e aplicação inteligente.'},{icon:Wifi,title:'Sensores e IoT',desc:'Dados em tempo real para decisões mais eficientes.'}];
  return <><Header studentArea={!!user}/><main><section className="hero"><div className="hero-copy"><span className="eyebrow"><Sprout size={15}/> EDUCAÇÃO • INOVAÇÃO • AGRONEGÓCIO</span><h1>O futuro do agro começa com <em>conhecimento.</em></h1><p>Aprenda a utilizar tecnologias que estão transformando o campo. Desenvolva habilidades, acompanhe sua evolução e prepare-se para as oportunidades do agronegócio.</p><div className="hero-actions">{!user && <Link className="button button-primary" href="/cadastro">Começar a aprender <ArrowRight size={18}/></Link>}<Link className="button button-outline" href="/cursos">Explorar cursos</Link></div><div className="hero-note"><span className="dot"/> Conhecimento prático para um agro mais conectado</div></div><div className="hero-art" aria-hidden="true"/></section><section className="trust-strip"><span>APRENDA NO SEU RITMO</span><span>CONTEÚDO APLICADO</span><span>EVOLUA PROFISSIONALMENTE</span></section><section className="section" id="sobre"><div className="section-heading"><span className="eyebrow">SOBRE O AGROCAPACITA</span><h2>Conectando pessoas à inovação no campo.</h2><p>Uma plataforma de aprendizagem para estudantes, produtores, técnicos e profissionais que querem dominar as tecnologias do agronegócio.</p></div><div className="feature-grid">{areas.map(({icon:Icon,title,desc})=><article className="feature-card" key={title}><span className="feature-icon"><Icon size={23}/></span><h3>{title}</h3><p>{desc}</p></article>)}</div></section><section className="section courses-section"><div className="section-title-row"><div><span className="eyebrow">ÁREA DE CURSOS</span><h2>Trilhas de aprendizagem</h2><p>Conteúdos práticos para evoluir no agronegócio com tecnologia.</p></div><Link className="course-section-link" href="/cursos">Ver todos os cursos <ArrowRight size={16}/></Link></div>{courses.length ? <div className="home-course-grid">{courses.map((c,index)=>{const cover=getCourseCover(c.title);return <article className="home-course-card" key={c.id}><div className={`home-course-cover course-cover-${index+1}`}><img src={c.cover_url || cover} alt="" /><span>{c.category || 'Tecnologia no Agro'}</span></div><div className="home-course-body"><h3>{c.title}</h3><p>{c.description}</p><div className="course-meta"><span><ListChecks size={14}/>{c.lesson_count} {c.lesson_count===1?'aula':'aulas'}</span><span><Clock3 size={14}/>{Math.max(20,c.lesson_count*20)} min</span></div><Link className="course-arrow" href={`/cursos/${c.id}`} aria-label={`Conhecer ${c.title}`}><ArrowUpRight size={18}/></Link></div></article>})}</div> : <div className="empty-state"><BookOpen size={30}/><b>Novos cursos estão chegando</b><p>Em breve você encontrará trilhas completas de tecnologia aplicada ao agronegócio.</p></div>}</section><section className="cta-section"><div><span className="eyebrow">SEU PRÓXIMO PASSO COMEÇA AQUI</span><h2>Prepare-se para transformar o agro.</h2><p>Crie sua conta e acompanhe sua evolução em uma nova experiência de aprendizagem.</p></div>{!user && <Link className="button button-light" href="/cadastro">Criar minha conta <ArrowRight size={18}/></Link>}</section></main><footer className="footer"><Link className="brand" href="/"><span className="brand-mark"><Sprout size={20}/></span><span>Agro<span>Capacita</span></span></Link><p>Capacitando o agro através da tecnologia.</p><small>© {new Date().getFullYear()} AgroCapacita. Todos os direitos reservados.</small></footer></>;
}
