type PublicCourse = {
  id: string;
  title: string;
  description: string;
  category: string;
  cover_url: string | null;
};

type PublicCatalogResult = {
  courses: Array<PublicCourse & { lesson_count: number }>;
  availableCourses: number;
  videoLessons: number;
};

async function supabaseFetch(path: string) {
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!baseUrl || !anonKey) return null;

  const response = await fetch(`${baseUrl}/rest/v1/${path}`, {
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
    },
    cache: 'no-store',
  });
  if (!response.ok) return null;
  return response;
}

export async function getPublicCatalog(): Promise<PublicCatalogResult | null> {
  try {
    const coursesResponse = await supabaseFetch(
      'courses?select=id,title,description,category,cover_url,published,created_at&published=eq.true&order=created_at.asc',
    );
    const lessonsResponse = await supabaseFetch(
      'lessons?select=id,course_id,video_url&video_url=not.is.null',
    );
    if (!coursesResponse || !lessonsResponse) return null;

    const courses = await coursesResponse.json() as PublicCourse[];
    const lessons = await lessonsResponse.json() as Array<{ id: string; course_id: string; video_url: string | null }>;
    const lessonCountByCourse = new Map<string, number>();
    for (const lesson of lessons) {
      if (!lesson.video_url?.trim()) continue;
      lessonCountByCourse.set(lesson.course_id, (lessonCountByCourse.get(lesson.course_id) ?? 0) + 1);
    }

    return {
      courses: courses.map((course) => ({
        ...course,
        lesson_count: lessonCountByCourse.get(course.id) ?? 0,
      })),
      availableCourses: courses.length,
      videoLessons: lessons.filter((lesson) => lesson.video_url?.trim()).length,
    };
  } catch {
    return null;
  }
}
