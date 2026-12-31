import { cn } from 'cn';
import { notFound } from 'next/navigation';
import type React from 'react';
import { sanityFetch } from '@/sanity/lib/live';
import { NAVIGATION_QUERY } from '@/sanity/lib/query';
import { DesktopNav } from './DesktopNav';
import { MobileNav } from './MobileNav';

export const MainNav = async (): Promise<React.JSX.Element> => {
  const { data: menu } = await sanityFetch({
    query: NAVIGATION_QUERY,
    stega: false,
    perspective: 'published',
  });

  if (!menu) return notFound();

  return (
    <header className={cn('font-header shadow-primary shadow-sm print:hidden')}>
      <DesktopNav menu={menu} className="max-md:hidden" />
      <MobileNav menu={menu} className="md:hidden" />
    </header>
  );
};
