'use client';

import { useEffect } from 'react';
import { startLesson } from '@/app/actions/progress';

export default function StartLesson({ lessonId }: { lessonId: string }) {
  useEffect(() => {
    let active = true;

    startLesson(lessonId).catch((error: unknown) => {
      if (active) {
        console.error('Não foi possível registrar o início da aula.', error);
      }
    });

    return () => {
      active = false;
    };
  }, [lessonId]);

  return null;
}
