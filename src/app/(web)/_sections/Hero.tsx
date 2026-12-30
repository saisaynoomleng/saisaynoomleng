import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionEyebrow } from '@/components/shared/SectionEyebrow/SectionEyebrow';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import { SocialLinks } from '@/components/SocialLinks/SocialLinks';
import { Button } from '@/components/ui/button';
import { HOME_PAGE_QUERY_RESULT } from '@/sanity/types';
import { cn } from 'cn';
import Image from 'next/image';
import Link from 'next/link';

type HeroProps = {
  className?: string;
  hero: NonNullable<HOME_PAGE_QUERY_RESULT>['hero'];
};

export const Hero = ({
  className,
  hero,
}: HeroProps): React.JSX.Element | null => {
  if (!hero) return null;

  const { roles, city, state } = hero;

  return (
    <Bounded
      padding="none"
      className={cn('grid gap-6 md:grid-cols-[2fr_1fr]', className)}
    >
      <div className="flex flex-col gap-y-4 md:gap-y-6">
        <SectionEyebrow>Fullstack & AI Engineer</SectionEyebrow>
        <SectionTitle as="h1" size="lg">
          Engineering intelligent systems, one build at a time.
        </SectionTitle>

        <p>
          I&apos;m Sai, a software developer focused on full-stack engineering
          and artificial intelligence. I build web applications, explore
          intelligent systems, and turn complex ideas into practical solutions.
        </p>

        <div className="flex items-center gap-x-4 md:gap-x-6">
          <Button asChild>
            <Link href={'/'}>Download Resume</Link>
          </Button>

          <Button asChild variant={'secondary'}>
            <Link href={'/deployments'}>Deployments</Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2 p-2">
            <p className="text-primary uppercase">Role</p>
            <div className="flex gap-x-2">
              {roles?.map((r) => {
                const isLast = r.name === roles[roles.length - 1].name;

                return (
                  <p key={r._key}>
                    {r.name}
                    {isLast ? '' : ','}
                  </p>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 p-2">
            <p className="text-primary uppercase">Based in</p>
            <div className="flex gap-x-2">
              <p>
                <span>{city}, </span>
                <span>{state}</span>
              </p>
            </div>
          </div>
        </div>

        <SocialLinks />
      </div>

      <div className="overflow-hidden p-6 md:place-self-end md:p-10">
        <Image
          src={'/me.svg'}
          alt=""
          width={800}
          height={800}
          className="image-shadow max-w-50"
        />
      </div>
    </Bounded>
  );
};
