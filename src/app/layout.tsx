import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { about, metadata as site, profile, projects, socials } from '@/content';

/* Fonts (self-hosted at build time by next/font). Same families as onekami.site. */
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const serif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  style: ['normal', 'italic'],
});
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: { default: site.title, template: `%s | ${profile.name}` },
  description: site.description,
  keywords: site.keywords,
  alternates: { canonical: '/' },
  authors: [{ name: profile.name, url: site.siteUrl }],
  creator: profile.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: site.siteUrl,
    title: { default: site.title, template: `%s | ${profile.name}` },
    description: site.description,
    siteName: profile.name,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: `${profile.name}, ${profile.headline}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: { default: site.title, template: `%s | ${profile.name}` },
    description: site.description,
    images: [site.ogImage],
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/apple-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfaf7' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0b0a' },
  ],
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: 'Full-Stack AI/ML Engineer',
  description: site.description,
  url: site.siteUrl,
  email: `mailto:${profile.email}`,
  ...(profile.phone ? { telephone: profile.phone.replace(/\s+/g, '') } : {}),
  sameAs: socials.filter((s) => s.href.startsWith('http')).map((s) => s.href),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'AMC Engineering College' },
  knowsLanguage: profile.languages,
  knowsAbout: ['LLMs', 'Retrieval-Augmented Generation', 'AI Agents', 'FastAPI', 'Python', ...about.learning],
  owns: projects
    .filter((p) => p.liveUrl)
    .map((p) => ({ '@type': 'SoftwareApplication', name: p.name, url: p.liveUrl, description: p.summary })),
};

/* Sets the theme class before first paint: saved choice, else system preference. */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
