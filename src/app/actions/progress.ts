'use server';
import { revalidatePath } from 'next/cache';
import { requireUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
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
