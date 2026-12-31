import { cn } from 'cn';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { SocialLinks } from '@/components/SocialLinks/SocialLinks';
import { Separator } from '@/components/ui/separator';
import { urlFor } from '@/sanity/lib/image';
import { sanityFetch } from '@/sanity/lib/live';
import { FOOTER_QUERY } from '@/sanity/lib/query';

type FooterProps = {
  className?: string;
};

export const Footer = async ({ className }: FooterProps) => {
  const { data } = await sanityFetch({
    query: FOOTER_QUERY,
    stega: false,
    perspective: 'published',
  });

  if (!data) return notFound();

  const { footer, info } = data;

  if (!footer) return notFound();
  if (!info) return notFound();

  return (
    <footer
      className={cn('bg-brand-neutral-800 px-4 py-10 print:hidden', className)}
    >
      <div className="flex flex-col gap-y-4 md:mx-auto md:max-w-7xl md:gap-y-6 md:px-6">
        <div className="flex flex-col gap-y-2 md:flex-row md:items-center md:justify-between">
          <div>
            {footer.logoURL && (
              <div className="overflow-hidden">
                <Image
                  preload
                  src={urlFor(footer.logoURL).format('webp').url()}
                  alt={footer.logoAlt ?? ''}
                  width={200}
                  height={30}
                />
              </div>
            )}
            <p>{footer.text}</p>
          </div>

          <div>
            <p className="md:text-right">
              <span>{info.city}, </span>
              <span>{info.state}</span>
            </p>
            <p className="md:text-right">{info.country}</p>
            <p>{info.email}</p>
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
