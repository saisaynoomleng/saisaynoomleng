'use client';

import { cn } from 'cn';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { urlFor } from '@/sanity/lib/image';
import type { NAVIGATION_QUERY_RESULT } from '@/sanity/types';

type MobileNavProps = {
  className?: string;
  menu: Menu;
};

type Menu = Omit<NonNullable<NAVIGATION_QUERY_RESULT>, 'logoUrl' | 'logoAlt'>;

export const MobileNav = ({ className, menu }: MobileNavProps) => {
  const { mobileLogoAlt, mobileLogoUrl, navigations } = menu;
  const pathname = usePathname();
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', open);

    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [open]);

  return (
    <div
      className={cn(
        'font-header flex items-center justify-between px-4 py-6',
        className,
      )}
    >
      {mobileLogoUrl && (
        <Link href={'/'} className="overflow-hidden">
          <Image
            src={urlFor(mobileLogoUrl).format('webp').url()}
            alt={mobileLogoAlt ?? ''}
            width={45}
            height={45}
            className="mx-auto aspect-square"
            preload
          />
        </Link>
      )}

      <button
        type="button"
        aria-controls="mobile-nav"
        className="relative z-20 cursor-pointer"
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? (
          <Image
            width={50}
            height={50}
            preload
            src={'/close.svg'}
            alt="close icon"
            className="max-w-fit"
          />
        ) : (
          <Image
            width={50}
            height={50}
            preload
            src={'/hamburger.svg'}
            alt="hamburger icon"
            className="max-w-fit"
          />
        )}
      </button>

      <nav
        aria-label="Main Menu"
        className={cn(
          'bg-background shadow-primary fixed inset-0 bottom-[20vh] z-10 shadow-lg transition-transform duration-200 ease-in',
          open ? 'translate-y-0' : 'translate-y-[-120%]',
        )}
        id="mobile-nav"
      >
        <ul className="flex h-full flex-col items-center justify-center gap-y-4">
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
                onClick={() => setOpen((prev) => !prev)}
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
