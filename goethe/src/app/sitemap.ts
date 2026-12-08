import type { MetadataRoute } from 'next';
import { LEVELS } from '@/content/goethe';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/guide/', ...LEVELS.map((l) => `/niveaux/${l.slug}/`), '/mentions-legales/'].map((p) => ({ url: `${SITE_URL}${p}` }));
}
