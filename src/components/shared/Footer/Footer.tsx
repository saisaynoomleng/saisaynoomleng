import { Separator } from '@/components/ui/separator';
import { urlFor } from '@/sanity/lib/image';
import { sanityFetch } from '@/sanity/lib/live';
import { FOOTER_QUERY } from '@/sanity/lib/query';
import { cn } from 'cn';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { SocialLinks } from '@/components/SocialLinks/SocialLinks';

type FooterProps = {
  className?: string;
};

export const Footer = async ({ className }: FooterProps) => {
  const { data: footer } = await sanityFetch({
    query: FOOTER_QUERY,
    stega: false,
    perspective: 'published',
  });

  if (!footer) return notFound();

  const { logoAlt, logoURL, text, email, city, state } = footer;

  return (
    <footer
      className={cn('bg-brand-neutral-800 px-4 py-10 print:hidden', className)}
    >
      <div className="flex flex-col gap-y-4 md:mx-auto md:max-w-7xl md:gap-y-6 md:px-6">
        <div className="flex flex-col gap-y-2 md:flex-row md:items-center md:justify-between">
          <div>
            {logoURL && (
              <div className="overflow-hidden">
                <Image
                  preload
                  src={urlFor(logoURL).format('webp').url()}
                  alt={logoAlt ?? ''}
                  width={200}
                  height={30}
                />
              </div>
            )}
            <p>{text}</p>
          </div>

          <div>
            <p className="md:text-right">
              <span>{city}, </span>
              <span>{state}</span>
            </p>
            <p>{email}</p>
          </div>
        </div>

        <Separator className="bg-primary" />

        <div className="flex flex-col gap-y-2 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} saisaynoomleng</p>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
};
