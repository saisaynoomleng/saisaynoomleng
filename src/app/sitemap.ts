import { env } from '@/lib/env/server';
import type { MetadataRoute } from 'next';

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
      lastModified: new Date('12/27/2026'),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${env.APP_URL}/identity`,
      lastModified: new Date('12/27/2026'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: `${env.APP_URL}/deployments`,
      lastModified: new Date('12/27/2026'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: `${env.APP_URL}/protocols`,
      lastModified: new Date('12/27/2026'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: `${env.APP_URL}/logs`,
      lastModified: new Date('12/27/2026'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: `${env.APP_URL}/credential`,
      lastModified: new Date('12/27/2026'),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${env.APP_URL}/uplink`,
      lastModified: new Date('12/27/2026'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
  ];

  return [...staticSites];
}
