// Lesson illustrations (public/images/lecons). None yet for the Italian course: lessons show without a picture.
type Picture = { src: string; alt: string; width: number; height: number };

export const ILLUSTRATIONS: Record<string, Picture> = {};

export const illustrationFor = (level: string, lesson: string): Picture | undefined => ILLUSTRATIONS[`${level}/${lesson}`];
