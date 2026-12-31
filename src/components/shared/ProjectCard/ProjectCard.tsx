'use client';

import { cn } from 'cn';
import Image from 'next/image';
import Link from 'next/link';
import type React from 'react';
import { useState } from 'react';
import { TiMediaPlayOutline } from 'react-icons/ti';
import { prefixNumber } from '@/lib/utils';
import { urlFor } from '@/sanity/lib/image';
import type { ALL_PROJECTS_QUERY_RESULT } from '@/sanity/types';
import { ProjectLinks } from '../ProjectLinks/ProjectLinks';

type ProjectCardProps = {
  className?: string;
  project: Project;
};

type Project = NonNullable<ALL_PROJECTS_QUERY_RESULT>[number];

export const ProjectCard = ({
  className,
  project,
}: ProjectCardProps): React.JSX.Element | null => {
  const {
    name,
    slug,
    category,
    repoUrl,
    tag,
    siteUrl,
    imageAlt,
    imageUrl,
    excerpt,
    prefix,
  } = project;
  const [expand, setExpand] = useState<boolean>(false);

  if (!project) return null;

  return (
    <div
      className={cn(
        'border-primary space-y-4 border px-4 py-2 max-md:max-w-100 md:space-y-6',
        className,
      )}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <p className="text-fs-500 font-header" data-testid="project-name">
          {prefix && (
            <span className="text-fs-300">{prefixNumber(prefix)}. </span>
          )}
          <span className="text-primary">{name}</span>
        </p>

        <div className="flex items-center gap-x-2">
          <p
            className="border-secondary border px-2 py-1"
            data-testid="category"
          >
            {category}
          </p>
          <p className="border-secondary border px-2 py-1" data-testid="tag">
            {tag}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setExpand((prev) => !prev)}
          className={cn(
            'text-primary flex items-center gap-x-0 transition-transform duration-200 ease-in-out max-md:self-end',
          )}
        >
          <span>Expand</span>
          <span className={cn(expand ? 'rotate-90' : 'rotate-0')}>
            <TiMediaPlayOutline aria-hidden className="text-primary size-8" />
          </span>
        </button>
      </div>

      {expand ? (
        <div className="grid gap-2 md:grid-cols-2">
          {imageUrl && (
            <div className="p-6 md:p-8">
              <Image
                src={urlFor(imageUrl).format('webp').url()}
                alt={imageAlt ?? ''}
                width={400}
                height={400}
                className="image-shadow w-75 object-contain md:w-full"
                preload
              />
            </div>
          )}

          <div className="flex flex-col gap-y-2">
            <p data-testid="excerpt">{excerpt}</p>

            <div className="flex items-center gap-x-4">
              <Link
                href={`/deployments/${slug}`}
                className="decoration-primary hover:text-primary underline underline-offset-4"
              >
                Preview
              </Link>

              <ProjectLinks
                repoUrl={repoUrl as string}
                siteUrl={siteUrl as string}
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
