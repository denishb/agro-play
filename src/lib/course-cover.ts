export function getCourseCover(title: string, coverUrl?: string | null) {
  const normalized = title.toLowerCase();

  if (normalized.includes('tecnologia no agro')) {
    return '/course-covers/technology-agro.png';
  }
  if (normalized.includes('informática básica')) {
    return '/course-covers/informatics-agriculture.png';
  }
  if (normalized.includes('gps') || normalized.includes('georrefer')) {
    return '/course-covers/gps-agriculture.png';
  }
  if (normalized.includes('drones: mapeamento e análise')) {
    return '/course-covers/drone-mapping.png';
  }
  if (normalized.includes('drone')) {
    return '/course-covers/drone-agriculture.png';
  }
  if (normalized.includes('agricultura de precisão')) {
    return '/course-covers/precision-agriculture.png';
  }
  if (normalized.includes('planilhas e dados para o agro')) {
    return '/course-covers/spreadsheets-agro.png';
  }
  if (normalized.includes('análise de dados agrícolas')) {
    return '/course-covers/agricultural-data-analysis.png';
  }
  if (normalized.includes('sig aplicado ao agronegócio')) {
    return '/course-covers/gis-agro.png';
  }
  if (normalized.includes('automação e máquinas inteligentes')) {
    return '/course-covers/smart-machines.png';
  }
  if (normalized.includes('gestão digital da propriedade rural')) {
    return '/course-covers/digital-farm-management.png';
  }
  if (normalized.includes('sensores, iot e monitoramento do campo')) {
    return '/course-covers/iot-monitoring.png';
  }
  if (coverUrl) {
    return coverUrl;
  }
  if (normalized.includes('sensor') || normalized.includes('iot')) {
    return '/course-covers/iot-sensors.jpg';
  }
  if (
    normalized.includes('dados') ||
    normalized.includes('análise') ||
    normalized.includes('planilha')
  ) {
    return '/course-covers/data-analysis.jpg';
  }
  return '/course-covers/agriculture-4.jpg';
}
