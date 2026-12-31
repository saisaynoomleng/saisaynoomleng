import type { MetadataRoute } from 'next';
import { env } from '@/lib/env/server';
import { sanityFetch } from '@/sanity/lib/live';
import { ALL_BLOGS_QUERY_ASC, ALL_PROJECTS_QUERY } from '@/sanity/lib/query';

const getBlogs = async () => {
  const { data } = await sanityFetch({
    query: ALL_BLOGS_QUERY_ASC,
    stega: false,
    perspective: 'published',
  });

  return [...data.map((d) => ({ slug: d.slug, updatedAt: d._updatedAt }))];
};

const getProjects = async () => {
  const { data } = await sanityFetch({
    query: ALL_PROJECTS_QUERY,
    stega: false,
    perspective: 'published',
  });

  return [...data.map((d) => ({ slug: d.slug, updatedAt: d._updatedAt }))];
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const allBlogs = await getBlogs();
  const allProjects = await getProjects();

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
      url: `${env.APP_URL}/resume`,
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

  const blogs: MetadataRoute.Sitemap = allBlogs.map((b) => ({
    url: `${env.APP_URL}/logs/${b.slug}`,
    lastModified: new Date(b.updatedAt),
  }));

  const projects: MetadataRoute.Sitemap = allProjects.map((p) => ({
    url: `${env.APP_URL}/deployments/${p.slug}`,
    lastModified: new Date(p.updatedAt),
  }));

  return [...staticSites, ...blogs, ...projects];
}
