import type { Metadata } from 'next';
import { metadata as site, profile, type PageCopy } from '@/content';

/**
 * Metadata for an inner page. Keeps the site-wide OG image, since Next.js
 * replaces (does not merge) a parent's openGraph object.
 */
export function pageMetadata(page: PageCopy): Metadata {
  const title = `${page.metaTitle} | ${profile.name}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: page.path },
    openGraph: {
      type: 'website',
      url: page.path,
      title,
      description: page.metaDescription,
      siteName: profile.name,
      images: [{ url: site.ogImage, width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title, description: page.metaDescription, images: [site.ogImage] },
  };
}
