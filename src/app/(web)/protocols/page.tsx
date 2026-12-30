import { Bounded } from '@/components/shared/Bounded/Bounded';
import { Metadata } from 'next';
import { Hero } from './_sections/Hero';
import { Flow } from './_sections/Flow';
import React from 'react';
import { sanityFetch } from '@/sanity/lib/live';
import { PROTOCOLS_PAGE_QUERY } from '@/sanity/lib/query';
import { notFound } from 'next/navigation';
import { Principle } from './_sections/Principles';
import { Philosophy } from './_sections/Philosophy';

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
