import { sanityFetch } from '@/sanity/lib/live';
import { NAVIGATION_QUERY } from '@/sanity/lib/query';
import { cn } from 'cn';
import { notFound } from 'next/navigation';
import React from 'react';
import { DesktopNav } from './DesktopNav';

export const MainNav = async (): Promise<React.JSX.Element> => {
  const { data: menu } = await sanityFetch({
    query: NAVIGATION_QUERY,
    stega: false,
    perspective: 'published',
  });

  if (!menu) return notFound();

  return (
    <header className={cn('font-header')}>
      <DesktopNav menu={menu} />
    </header>
  );
};
