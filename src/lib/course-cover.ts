export function getCourseCover(title: string) {
  const normalized = title.toLowerCase();
  if (normalized.includes('gps') || normalized.includes('georrefer')) {
    return '/course-covers/gps-agriculture.jpg';
  }
  if (normalized.includes('drone')) {
    return '/course-covers/drone-agriculture.jpg';
  }
  if (normalized.includes('sensor') || normalized.includes('iot')) {
    return '/course-covers/iot-sensors.jpg';
  }
  if (normalized.includes('agricultura de precisão')) {
    return '/course-covers/precision-agriculture.jpg';
  }
  if (normalized.includes('informática')) {
    return '/course-covers/informatics-agriculture.jpg';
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
