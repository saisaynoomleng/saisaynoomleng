import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type React from 'react';
import { BlogCard } from '@/components/shared/BlogCard/BlogCard';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { sanityFetch } from '@/sanity/lib/live';
import { ALL_BLOGS_QUERY_ASC, ALL_BLOGS_QUERY_DESC } from '@/sanity/lib/query';
import { Hero } from './_section/Hero';
import { Sort } from './_section/Sort';

export const metadata: Metadata = {
  title: 'Logs',
  description:
    'System logs containing technical notes, engineering observations, development records, and documentation from ongoing work.',
};

const LogsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ sort?: string }>;
}): Promise<React.JSX.Element> => {
  const { sort } = await searchParams;

  const latest = sort === 'latest' || '';

  const { data: logs } = await sanityFetch({
    query: latest ? ALL_BLOGS_QUERY_DESC : ALL_BLOGS_QUERY_ASC,
    stega: false,
    perspective: 'published',
  });

  if (!logs) return notFound();

  return (
    <Bounded as={'main'} size="md" isCentered>
      <Hero />

      <div className="flex items-end justify-end">
        <Sort />
      </div>

      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {logs.map((log) => (
          <BlogCard key={log.slug} blog={log} />
        ))}
      </div>
    </Bounded>
  );
};

export default LogsPage;
