import { Bounded } from '@/components/shared/Bounded/Bounded';
import { Button } from '@/components/ui/button';
import { Hero } from './_sections/Hero';
import { sanityFetch } from '@/sanity/lib/live';
import { HOME_PAGE_QUERY } from '@/sanity/lib/query';
import { notFound } from 'next/navigation';
import { Arsenal } from './_sections/Arsenal';
import { Deployment } from './_sections/Deployment';
import { Experience } from './_sections/Experience';
import { Uplink } from './_sections/Uplink';

export default async function Home() {
  const { data } = await sanityFetch({
    query: HOME_PAGE_QUERY,
    stega: false,
    perspective: 'published',
  });

  if (!data) return notFound();

  return (
    <Bounded as={'main'} isCentered size="md">
      <Hero hero={data.hero} />
      <Arsenal stacks={data.techStacks} />
      <Deployment projects={data.projects} />
      <Experience experiences={data.experiences} />
      <Uplink />
    </Bounded>
  );
}
