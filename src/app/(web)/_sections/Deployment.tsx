import { cn } from 'cn';
import Image from 'next/image';
import Link from 'next/link';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { ProjectLinks } from '@/components/shared/ProjectLinks/ProjectLinks';
import { SectionEyebrow } from '@/components/shared/SectionEyebrow/SectionEyebrow';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import { prefixNumber } from '@/lib/utils';
import { urlFor } from '@/sanity/lib/image';
import type { HOME_PAGE_QUERY_RESULT } from '@/sanity/types';

type DeploymentProps = {
  className?: string;
  projects: NonNullable<HOME_PAGE_QUERY_RESULT>['projects'];
};

export const Deployment = ({
  className,
  projects,
}: DeploymentProps): React.JSX.Element | null => {
  if (!projects) return null;

  return (
    <Bounded padding="none" className={cn(className)}>
      <div className="space-y-2">
        <SectionEyebrow>Deployment</SectionEyebrow>
        <SectionTitle as="h2" size="md">
          ENGINEERING OUTPUT
        </SectionTitle>
        <p>
          A record of my professional journey, from visual storytelling to
          software engineering. Each chapter shaped the way I observe, think,
          solve problems, and build.
        </p>
      </div>

      {projects.map((p) => (
        <div key={p._id} className="grid items-center gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-y-2">
            <p className="text-primary font-header">
              {p.prefix && <span>{prefixNumber(p.prefix, 2)} — </span>}
              <span>{p.name}</span>
            </p>
            <p>{p.excerpt}</p>

            <div className="flex items-center gap-x-2">
              <Link
                href={`/deployments/${p.slug}`}
                className="decoration-primary hover:text-primary underline underline-offset-4"
              >
                Preview
              </Link>

              <ProjectLinks
                siteUrl={p.siteUrl as string}
                repoUrl={p.repoUrl as string}
              />
            </div>
          </div>

          <div className="p-10">
            {p.imageUrl && (
              <Image
                src={urlFor(p.imageUrl).format('webp').url()}
                alt={p.alt ?? ''}
                preload
                width={600}
                height={600}
                className="image-shadow mx-auto"
              />
            )}
          </div>
        </div>
      ))}
    </Bounded>
  );
};
