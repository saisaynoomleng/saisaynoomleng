import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { sanityFetch } from '@/sanity/lib/live';
import { PROTOCOLS_PAGE_QUERY } from '@/sanity/lib/query';
import { Flow } from './_sections/Flow';
import { Hero } from './_sections/Hero';
import { Philosophy } from './_sections/Philosophy';
import { Principle } from './_sections/Principles';

export const metadata: Metadata = {
  title: 'Protocols',
  description:
    'Engineering principles, development workflows, technical practices, and protocols used throughout my software development process.',
};

const ProtocolsPage = async (): Promise<React.JSX.Element> => {
  const { data: protocols } = await sanityFetch({
    query: PROTOCOLS_PAGE_QUERY,
    stega: false,
    perspective: 'published',
  });

  if (!protocols) return notFound();

  return (
    <Bounded as={'main'} size="md" isCentered>
      <Hero />
      <Flow flows={protocols.flows} />
      <Principle principles={protocols.principles} />
      <Philosophy philosophy={protocols.philosophy} />
    </Bounded>
  );
};

export default ProtocolsPage;
