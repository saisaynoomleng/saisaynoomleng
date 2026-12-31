import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { ProjectCard } from '@/components/shared/ProjectCard/ProjectCard';
import { sanityFetch } from '@/sanity/lib/live';
import { ALL_PROJECTS_QUERY } from '@/sanity/lib/query';
import { Hero } from './_sections/Hero';

export const metadata: Metadata = {
  title: 'Deployments',
  description:
    'An archive of software deployments, including project specifications, architecture, engineering decisions, and implementation details.',
};

const DeploymentPage = async () => {
  const { data: projects } = await sanityFetch({
    query: ALL_PROJECTS_QUERY,
    stega: false,
    perspective: 'published',
  });

  if (!projects) return notFound();

  return (
    <Bounded as={'main'} size="md" isCentered>
      <Hero />

      <div className="flex flex-col gap-y-4">
        {projects.map((p) => (
          <ProjectCard
            key={p.slug}
            project={{
              name: p.name,
              slug: p.slug,
              category: p.category,
              tag: p.tag,
              siteUrl: p.siteUrl,
              imageAlt: p.imageAlt,
              imageUrl: p.imageUrl,
              excerpt: p.excerpt,
              repoUrl: p.repoUrl,
              prefix: p.prefix,
              _updatedAt: p._updatedAt,
            }}
          />
        ))}
      </div>
    </Bounded>
  );
};

export default DeploymentPage;
