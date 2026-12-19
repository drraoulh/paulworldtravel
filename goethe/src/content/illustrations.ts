/** Lesson illustrations, by `level/lesson-slug`. Files live in public/images/lecons/. */
export const ILLUSTRATIONS: Record<string, { src: string; alt: string; width: number; height: number }> = {
  'a1/se-presenter': { src: '/images/lecons/a1-se-presenter.jpg', alt: 'Deux écolières se saluent dans un parc. Anna : « Hallo, ich heiße Anna. » Lisa : « Freut mich, ich bin Lisa. »', width: 900, height: 900 },
};

export const illustrationFor = (level: string, lesson: string) => ILLUSTRATIONS[`${level}/${lesson}`];
