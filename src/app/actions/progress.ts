'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { getDb } from '@/lib/db';

export async function startLesson(lessonId: string) {
  'use server';
  const user = await requireUser();
  const { rows } = await getDb().query(
    `insert into public.lesson_progress (user_id, lesson_id, completed, completed_at)
     select $1, l.id, false, null
       from public.lessons l
       join public.courses c on c.id = l.course_id
      where l.id = $2
        and c.published = true
        and (
          $3 = 'admin'
          or exists (
            select 1
              from public.enrollments e
             where e.user_id = $1
               and e.course_id = l.course_id
          )
        )
     on conflict (user_id, lesson_id)
     do update set updated_at = now()
     returning id`,
    [user.id, lessonId, user.role],
  );

  if (!rows.length) throw new Error('Não foi possível registrar o início da aula.');
  revalidatePath('/dashboard');
  revalidatePath(`/aula/${lessonId}`);
}

export async function completeLesson(formData: FormData) {
  const lessonId = String(formData.get('lesson_id') || '');
  const user = await requireUser();
  const { rows } = await getDb().query(
    `insert into public.lesson_progress (user_id, lesson_id, completed, completed_at)
     select $1, l.id, true, now()
       from public.lessons l
       join public.courses c on c.id = l.course_id
      where l.id = $2
        and c.published = true
        and (
          $3 = 'admin'
          or exists (select 1 from public.enrollments e where e.user_id = $1 and e.course_id = l.course_id)
        )
     on conflict (user_id, lesson_id)
     do update set completed = true, completed_at = now(), updated_at = now()
     returning id`,
    [user.id, lessonId, user.role],
  );
  if (!rows.length) throw new Error('Não foi possível registrar a conclusão da aula.');
  revalidatePath('/dashboard');
  revalidatePath(`/aula/${lessonId}`);
}

export async function submitQuiz(formData: FormData) {
  const lessonId = String(formData.get('lesson_id') || '');
  const user = await requireUser();
  const { rows: lessonRows } = await getDb().query(
    `select l.id
       from public.lessons l
       join public.courses c on c.id = l.course_id
      where l.id = $1
        and c.published = true
        and (
          $2 = 'admin'
          or exists (select 1 from public.enrollments e where e.user_id = $3 and e.course_id = l.course_id)
        )
      limit 1`,
    [lessonId, user.role, user.id],
  );
  if (!lessonRows.length) throw new Error('Não foi possível acessar o quiz desta aula.');

  const { rows: questions } = await getDb().query<{ id: string; correct_option: number }>(
    'select id, correct_option from public.lesson_quiz_questions where lesson_id = $1 order by position',
    [lessonId],
  );
  if (questions.length !== 5) throw new Error('O quiz desta aula ainda não está completo.');

  let score = 0;
  for (const question of questions) {
    const answer = Number(formData.get(`answer_${question.id}`));
    if (!Number.isInteger(answer) || answer < 0 || answer > 4) {
      throw new Error('Responda todas as questões antes de enviar.');
    }
    if (answer === question.correct_option) score += 1;
  }

  await getDb().query(
    `insert into public.lesson_quiz_attempts (user_id, lesson_id, score)
     values ($1, $2, $3)
     on conflict (user_id, lesson_id)
     do update set score = excluded.score, attempted_at = now()`,
    [user.id, lessonId, score],
  );
  revalidatePath(`/aula/${lessonId}`);
  redirect(`/aula/${lessonId}?quiz=${score}`);
}
