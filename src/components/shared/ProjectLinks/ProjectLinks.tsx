import { cn } from 'cn';
import Link from 'next/link';
import type React from 'react';
import { RxExternalLink } from 'react-icons/rx';
import { VscGithub } from 'react-icons/vsc';

type ProjectLinkProps = {
  className?: string;
  repoUrl: string;
  siteUrl: string;
};

export const ProjectLinks = ({
  className,
  repoUrl,
  siteUrl,
}: ProjectLinkProps): React.JSX.Element => {
  return (
    <div className={cn('flex items-center gap-x-4', className)}>
      <Link
        href={siteUrl}
        target="_blank"
        rel="nofollow noreferrer"
        className="decoration-primary flex items-center gap-x-1 underline underline-offset-4"
        data-testid="site-url"
      >
        <span className="hover:text-primary">Live Site</span>
        <span>
          <RxExternalLink aria-hidden className="text-primary" />
        </span>
      </Link>

      <Link
        href={repoUrl}
        data-testid="repo"
        target="_blank"
        rel="nofollow noreferrer"
      >
        <span>
          <VscGithub aria-hidden className="text-primary size-6" />
        </span>
        <span className="sr-only">Repository URL</span>
      </Link>
    </div>
  );
};
