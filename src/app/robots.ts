import { MetadataRoute } from 'next';
import { metadata } from '@/content';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = metadata.siteUrl.replace(/\/?$/, '');
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
