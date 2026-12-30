export type PublicCourse = {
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

export const emergencyCourses: Array<PublicCourse & { lesson_count: number }> = [
  { id: 'tecnologia-no-agro', title: 'Tecnologia no Agro: primeiros passos', description: 'Entenda a Agricultura 4.0, as tecnologias que estão transformando o campo e como escolher soluções com benefício econômico e operacional.', category: 'Iniciante', cover_url: null, lesson_count: 1 },
  { id: 'informatica-basica', title: 'Informática básica para o agronegócio', description: 'Desenvolva habilidades essenciais para usar computador, celular, internet, arquivos e planilhas com segurança no cotidiano rural.', category: 'Iniciante', cover_url: null, lesson_count: 1 },
  { id: 'gps-agricola', title: 'GPS agrícola e georreferenciamento', description: 'Aprenda os fundamentos de coordenadas, posicionamento, mapas e uso do GPS em máquinas, propriedades e atividades agrícolas.', category: 'Iniciante', cover_url: null, lesson_count: 1 },
  { id: 'drones-iniciante', title: 'Introdução aos drones agrícolas', description: 'Conheça os tipos de drones, requisitos de segurança, regulamentação básica e as principais aplicações no agronegócio.', category: 'Iniciante', cover_url: null, lesson_count: 1 },
  { id: 'agricultura-precisao', title: 'Agricultura de precisão', description: 'Use dados espaciais para identificar diferenças dentro da área, planejar intervenções localizadas e aumentar eficiência produtiva.', category: 'Intermediário', cover_url: null, lesson_count: 1 },
  { id: 'sensores-iot', title: 'Sensores, IoT e monitoramento do campo', description: 'Aprenda como sensores, conectividade e plataformas de monitoramento transformam leituras do solo, clima e equipamentos em decisões.', category: 'Intermediário', cover_url: null, lesson_count: 1 },
  { id: 'drones-mapeamento', title: 'Drones: mapeamento e análise', description: 'Planeje voos, capture imagens, gere mapas e interprete índices como o NDVI para acompanhar a saúde das culturas.', category: 'Intermediário', cover_url: null, lesson_count: 1 },
  { id: 'planilhas-dados', title: 'Planilhas e dados para o agro', description: 'Organize custos, produtividade, estoque e atividades agrícolas em planilhas claras, confiáveis e úteis para a tomada de decisão.', category: 'Intermediário', cover_url: null, lesson_count: 1 },
  { id: 'analise-dados', title: 'Análise de dados agrícolas', description: 'Transforme dados de campo em indicadores, gráficos e interpretações que apoiem decisões sobre produtividade, custos e riscos.', category: 'Avançado', cover_url: null, lesson_count: 1 },
  { id: 'sig-agro', title: 'SIG aplicado ao agronegócio', description: 'Use Sistemas de Informação Geográfica para organizar camadas, analisar áreas, planejar manejo e gerar mapas profissionais.', category: 'Avançado', cover_url: null, lesson_count: 1 },
  { id: 'automacao-maquinas', title: 'Automação e máquinas inteligentes', description: 'Compreenda piloto automático, controle de aplicação, telemetria e integração entre máquinas, sensores e sistemas agrícolas.', category: 'Avançado', cover_url: null, lesson_count: 1 },
  { id: 'gestao-digital', title: 'Gestão digital da propriedade rural', description: 'Integre dados produtivos, financeiros e operacionais em uma rotina de gestão baseada em indicadores e planejamento.', category: 'Avançado', cover_url: null, lesson_count: 1 },
];

export function getEmergencyCourse(id: string) {
  return emergencyCourses.find((course) => course.id === id) ?? null;
}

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
    if (!coursesResponse || !lessonsResponse) {
      return {
        courses: emergencyCourses,
        availableCourses: emergencyCourses.length,
        videoLessons: emergencyCourses.length,
      };
    }

    const courses = await coursesResponse.json() as PublicCourse[];
    const lessons = await lessonsResponse.json() as Array<{ id: string; course_id: string; video_url: string | null }>;
    if (courses.length === 0) {
      return {
        courses: emergencyCourses,
        availableCourses: emergencyCourses.length,
        videoLessons: emergencyCourses.length,
      };
    }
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
