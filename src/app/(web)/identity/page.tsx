import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { sanityFetch } from '@/sanity/lib/live';
import { IDENTITY_PAGE_QUERY } from '@/sanity/lib/query';
import { Hero } from './_sections/Hero';
import { Roles } from './_sections/Roles';
import { Stacks } from './_sections/Stacks';

export const metadata: Metadata = {
  title: 'Identity',
  description:
    'Identity profile of Sai Say Noom Leng. Background, technical interests, experience, and current engineering focus.',
};

const Identity = async (): Promise<React.JSX.Element> => {
  const { data: id } = await sanityFetch({
    query: IDENTITY_PAGE_QUERY,
    stega: false,
    perspective: 'published',
  });

  if (!id) return notFound();

  return (
    <Bounded as={'main'} size="md" isCentered>
      <Hero about={id.body} />
      <Roles roles={id.roles} />
      <Stacks stacks={id.stacks} />
    </Bounded>
  );
};

export default Identity;
