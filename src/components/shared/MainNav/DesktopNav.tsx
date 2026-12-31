'use client';

import { cn } from 'cn';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { urlFor } from '@/sanity/lib/image';
import type { NAVIGATION_QUERY_RESULT } from '@/sanity/types';

type DesktopNavProps = {
  className?: string;
  menu: Menu;
};

type Menu = Omit<
  NonNullable<NAVIGATION_QUERY_RESULT>,
  'mobileLogoUrl' | 'mobileLogoAlt'
>;

export const DesktopNav = ({ className, menu }: DesktopNavProps) => {
  const { logoAlt, logoURL, navigations } = menu;
  const pathname = usePathname();

  return (
    <div
      className={cn(
        'font-header flex items-center justify-between px-6 py-6 md:mx-auto md:max-w-7xl',
        className,
      )}
    >
      {logoURL && (
        <Link href={'/'} className="overflow-hidden">
          <Image
            src={urlFor(logoURL).format('webp').url()}
            alt={logoAlt ?? ''}
            width={200}
            height={30}
            className="mx-auto"
            preload
          />
        </Link>
      )}

      <nav aria-label="Main Menu" className={cn('')}>
        <ul className="flex items-center justify-between gap-x-4">
          {navigations?.map((nav) => (
            <li key={nav._key}>
              <Link
                href={nav.href as string}
                className={cn(
                  'hover:text-primary block capitalize underline-offset-4 hover:underline',
                  pathname === nav.href
                    ? 'text-primary underline'
                    : 'text-brand-neutral-50',
                )}
              >
                {nav.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};
