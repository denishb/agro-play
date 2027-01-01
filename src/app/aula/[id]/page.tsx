import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, LayoutDashboard, Sprout } from 'lucide-react';
import { requireUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { completeLesson, submitQuiz } from '@/app/actions/progress';
import StartLesson from '@/components/StartLesson';
type Lesson = { id: string; title: string; description: string; video_url: string | null; course_id: string; course_title: string };
type QuizQuestion = { id: string; prompt: string; options: string[]; position: number };

export const dynamic = 'force-dynamic';

export default async function Aula({
  params,
  searchParams,
}: {
  params: Promise<{id:string}>;
  searchParams: Promise<{quiz?: string}>;
}) {
  const { id } = await params;
  const query = await searchParams;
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
  const { rows: questions } = await getDb().query<QuizQuestion>(
    'select id, prompt, options, position from public.lesson_quiz_questions where lesson_id = $1 order by position',
    [id],
  );
  const parsedScore = Number(query.quiz);
  const quizScore = Number.isInteger(parsedScore) && parsedScore >= 0 && parsedScore <= 5
    ? parsedScore
    : null;
  let embed: string | null = null;
  if (lesson.video_url) {
    try {
      const videoUrl = new URL(lesson.video_url);
      let videoId = videoUrl.searchParams.get('v');
      if (!videoId && videoUrl.hostname.includes('youtu.be')) {
        videoId = videoUrl.pathname.slice(1);
      }
      if (!videoId && videoUrl.pathname.startsWith('/embed/')) {
        videoId = videoUrl.pathname.slice('/embed/'.length);
      }
      if (!videoId && videoUrl.pathname.startsWith('/shorts/')) {
        videoId = videoUrl.pathname.slice('/shorts/'.length);
      }
      if (videoId) {
        embed = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;
      }
    } catch {
      embed = null;
    }
  }
  return <><StartLesson lessonId={lesson.id} /><main className="lesson-page"><header className="lesson-header"><Link href="/dashboard" className="brand"><span className="brand-mark"><Sprout size={23}/></span><span className="brand-copy"><span>Agro<span>Capacita</span></span><small>Tecnologia aplicada ao agro</small></span></Link><nav className="lesson-nav-actions" aria-label="Navegação da aula"><Link className="lesson-back-course" href={`/cursos/${lesson.course_id}`}><ArrowLeft size={16}/> Voltar ao curso</Link><Link className="lesson-back-dashboard" href="/dashboard"><LayoutDashboard size={16}/> Área do estudante</Link></nav></header><div className="lesson-content"><span className="eyebrow">{lesson.course_title || 'CURSO'}</span><h1>{lesson.title}</h1><div className="video-frame">{embed ? <iframe src={embed} title={lesson.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/> : <p>Vídeo ainda não disponível.</p>}</div><div className="lesson-description"><div><h2>Material de estudo</h2><p>{lesson.description || 'Conteúdo de aprendizagem AgroCapacita.'}</p></div><form action={completeLesson}><input type="hidden" name="lesson_id" value={lesson.id}/><button className="button button-primary" disabled={!!progress?.completed}>{progress?.completed?'✓ Aula concluída':'Marcar como concluída'}</button></form></div>{questions.length === 5 && <section className="lesson-quiz"><div className="quiz-heading"><span className="eyebrow">VERIFIQUE SEU APRENDIZADO</span><h2>Questões da aula</h2><p>Escolha uma alternativa para cada questão. São 5 questões, com 5 opções cada.</p></div>{quizScore !== null && <div className="quiz-result" role="status"><b>Resultado: {quizScore} de 5 acertos</b><span>{quizScore >= 4 ? 'Excelente! Você compreendeu bem o conteúdo.' : quizScore >= 3 ? 'Bom resultado. Revise os pontos que ainda geraram dúvida.' : 'Revise o material e tente novamente.'}</span></div>}<form action={submitQuiz}><input type="hidden" name="lesson_id" value={lesson.id}/>{questions.map((question,index)=><fieldset className="quiz-question" key={question.id}><legend>{index+1}. {question.prompt}</legend>{question.options.map((option,optionIndex)=><label key={`${question.id}-${optionIndex}`}><input type="radio" name={`answer_${question.id}`} value={optionIndex} required/><span>{String.fromCharCode(65+optionIndex)}. {option}</span></label>)}</fieldset>)}<button className="button button-primary">Enviar respostas</button></form></section>}</div></main></>;
}
