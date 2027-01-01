import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/auth';
import { getDb } from '@/lib/db';

type AdminCourse = { id: string; title: string; published: boolean; created_at: Date };

async function createCourse(formData: FormData) {
  'use server';
  const user = await requireAdmin();
  const title = String(formData.get('title') || '').trim();
  const description = String(formData.get('description') || '').trim();
  const category = String(formData.get('category') || '').trim();
  if (!title) throw new Error('Informe o nome do curso.');

  const { rows } = await getDb().query<{ id: string }>(
    `insert into public.courses (title, description, category, created_by)
     values ($1, $2, $3, $4)
     returning id`,
    [title, description, category || 'Tecnologia no Agro', user.id],
  );
  if (!rows.length) throw new Error('Não foi possível cadastrar o curso.');

  revalidatePath('/admin');
}

async function createLesson(formData: FormData) {
  'use server';
  await requireAdmin();
  const courseId = String(formData.get('course_id') || '');
  const title = String(formData.get('lesson_title') || '').trim();
  const description = String(formData.get('lesson_description') || '').trim();
  const videoUrl = String(formData.get('video_url') || '').trim() || null;
  if (!courseId || !title) throw new Error('Selecione um curso e informe o título da aula.');

  const { rows } = await getDb().query(
    `insert into public.lessons (course_id, title, description, video_url, position)
     select $1, $2, $3, $4, coalesce(max(position) + 1, 0)
       from public.lessons
      where course_id = $1
     returning id`,
    [courseId, title, description, videoUrl],
  );
  if (!rows.length) throw new Error('Não foi possível cadastrar a aula.');

  revalidatePath('/admin');
  revalidatePath('/');
  revalidatePath('/cursos');
  revalidatePath(`/cursos/${courseId}`);
  revalidatePath(`/aula/${rows[0].id}`);
}

async function togglePublished(formData: FormData) {
  'use server';
  await requireAdmin();
  const id = String(formData.get('course_id') || '');
  if (!id) throw new Error('Não foi possível identificar o curso.');

  const { rows } = await getDb().query<{ id: string }>(
    `update public.courses
        set published = not published,
            updated_at = now()
      where id = $1
     returning id`,
    [id],
  );
  if (!rows.length) throw new Error('Não foi possível alterar a publicação do curso.');

  revalidatePath('/admin');
  revalidatePath('/');
  revalidatePath('/cursos');
  revalidatePath(`/cursos/${id}`);
}

export default async function Admin() {
  const user = await requireAdmin();
  const [{ rows: courses }, { rows: studentRows }] = await Promise.all([
    getDb().query<AdminCourse>(
      'select id, title, published, created_at from public.courses order by created_at desc',
    ),
    getDb().query<{ count: number }>(
      "select count(*)::int as count from public.profiles where role = 'student'",
    ),
  ]);
  const students = studentRows[0]?.count || 0;

  return (
    <main className="admin-page">
      <header className="app-header">
        <div>
          <span className="eyebrow">PAINEL ADMINISTRATIVO</span>
          <h1>Olá, {user.full_name || 'Administrador'}</h1>
          <p className="muted">Gerencie o conteúdo educacional do AgroCapacita.</p>
        </div>
        <Link className="button button-outline" href="/dashboard">Voltar ao painel</Link>
      </header>
      <section className="stats-grid">
        <article className="stat-card"><span>▤</span><b>{courses.length}</b><small>Cursos cadastrados</small></article>
        <article className="stat-card"><span>♙</span><b>{students}</b><small>Alunos cadastrados</small></article>
      </section>
      <section className="admin-panel">
        <h2>Cadastrar novo curso</h2>
        <form action={createCourse} className="form-stack">
          <label>Nome do curso<input name="title" required placeholder="Ex.: Agricultura de Precisão" /></label>
          <label>Categoria<input name="category" placeholder="Ex.: Agricultura 4.0" /></label>
          <label>Descrição<textarea name="description" rows={3} placeholder="Apresente o conteúdo do curso" /></label>
          <button className="button button-primary">Cadastrar curso</button>
        </form>
      </section>
      <section className="admin-panel">
        <h2>Adicionar aula a um curso</h2>
        <form action={createLesson} className="form-stack">
          <label>Curso<select name="course_id" required defaultValue=""><option value="" disabled>Selecione um curso</option>{courses.map(course => <option value={course.id} key={course.id}>{course.title}</option>)}</select></label>
          <label>Título da aula<input name="lesson_title" required placeholder="Ex.: Introdução à Agricultura 4.0" /></label>
          <label>Descrição<textarea name="lesson_description" rows={2} /></label>
          <label>URL do vídeo<input name="video_url" type="url" placeholder="https://www.youtube.com/watch?v=..." /></label>
          <button className="button button-primary">Adicionar aula</button>
        </form>
      </section>
      <section className="admin-panel">
        <h2>Cursos cadastrados</h2>
        {courses.map(course => (
          <div className="admin-course" key={course.id}>
            <div>
              <b>{course.title}</b>
              <small>{course.published ? 'Publicado' : 'Rascunho'}</small>
              <Link className="text-link" href={`/cursos/${course.id}`}>Visualizar curso →</Link>
            </div>
            <form action={togglePublished}>
              <input type="hidden" name="course_id" value={course.id} />
              <button className="button button-outline">{course.published ? 'Despublicar' : 'Publicar'}</button>
            </form>
          </div>
        ))}
      </section>
    </main>
  );
}
