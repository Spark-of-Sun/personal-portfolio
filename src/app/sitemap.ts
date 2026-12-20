import { MetadataRoute } from 'next';
import { metadata, pages } from '@/content';

/** Home plus every page in `pages` (src/content/pages.ts). */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = metadata.siteUrl.replace(/\/?$/, '');
  const now = new Date();
  return [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...Object.values(pages).map((p) => ({
      url: `${baseUrl}${p.path}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
