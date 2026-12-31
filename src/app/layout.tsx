import type { Metadata } from 'next';
import { Gugi, Space_Grotesk, Roboto } from 'next/font/google';
import './globals.css';
import { JsonLd } from '@/components/seo/json-ld';
import { SanityLive } from '@/sanity/lib/live';

const gugi = Gugi({
  weight: '400',
  style: 'normal',
  variable: '--font-header',
});

const roboto = Roboto({
  style: 'normal',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-roboto',
});

const space = Space_Grotesk({
  weight: ['300', '400', '500', '600', '700'],
  style: 'normal',
  variable: '--font-body',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://snoomleng.com'),

  title: {
    default: 'Sai Say Noom Leng | Full-Stack & AI Engineer',
    template: '%s | Sai Say Noom Leng',
  },

  description:
    'Full-stack and AI engineer building web applications with React, Next.js, TypeScript, AI SDK, and Node.js.',

  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Sai Say Noom Leng',
    title: 'Sai Say Noom Leng | Full-Stack & AI Engineer',
    description:
      'Building web applications, exploring systems, and documenting the process.',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Sai Say Noom Leng — Full-Stack & AI Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sai Say Noom Leng | Full-Stack & AI Engineer',
    description:
      'Building web applications, exploring systems, and documenting the process.',
    images: ['/twitter-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://snoomleng.com/#person',
  name: 'Sai Say Noom Leng',
  url: 'https://snoomleng.com',
  jobTitle: 'Full-Stack Developer and AI Engineer',
  knowsAbout: [
    'Full-Stack Development',
    'Artificial Intelligence',
    'Software Architecture',
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'TailwindCSS',
    'Vite',
    'HTML5',
    'CSS3',
    'GSAP',
    'Node.js',
    'Express.js',
    'tRPC',
    'BetterAuth',
    'PostgreSQL',
    'Drizzle',
    'Sanity',
    'SQL',
    'Redis',
    'Stripe',
    'AWS',
    'Git/GitHub',
    'Docker',
    'Linux',
    'Vercel',
    'Vitest',
    'Playwright',
    'Storybook',
    'Figma',
    'Vercel AI SDK',
    'Claude Code',
    'BrainTrust',
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://snoomleng.com/#website',
  name: 'Sai Say Noom Leng',
  url: 'https://snoomleng.com',
  description:
    'Personal portfolio documenting software projects, engineering decisions, and development logs.',
  publisher: {
    '@id': 'https://snoomleng.com/#person',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${gugi.variable} ${space.variable} ${roboto.variable} antialiased`}
    >
      <body>
        <JsonLd data={personSchema} />
        <JsonLd data={websiteSchema} />

        {children}

        <SanityLive />
      </body>
    </html>
  );
}
