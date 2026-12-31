import type { MetadataRoute } from 'next';
import { env } from '@/lib/env/server';

const statics = [
  '/',
  '/identity',
  '/deployments',
  '/protocols',
  '/logs',
  '/credential',
  '/uplink',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticSites: MetadataRoute.Sitemap = [
    {
      url: `${env.APP_URL}`,
      lastModified: new Date('12/30/2026'),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${env.APP_URL}/identity`,
      lastModified: new Date('12/29/2026'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: `${env.APP_URL}/deployments`,
      lastModified: new Date('12/29/2026'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: `${env.APP_URL}/protocols`,
      lastModified: new Date('12/30/2026'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: `${env.APP_URL}/logs`,
      lastModified: new Date('12/28/2026'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: `${env.APP_URL}/credential`,
      lastModified: new Date('12/30/2026'),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${env.APP_URL}/uplink`,
      lastModified: new Date('12/29/2026'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
  ];

  // const blogs: MetadataRoute.Sitemap =

  return [...staticSites];
}
