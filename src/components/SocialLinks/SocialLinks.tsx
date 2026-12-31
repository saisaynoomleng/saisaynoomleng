import { cn } from 'cn';
import Link from 'next/link';
import type React from 'react';
import { PiLinkedinLogo } from 'react-icons/pi';
import { TfiEmail } from 'react-icons/tfi';
import { VscGithub } from 'react-icons/vsc';
import { env } from '@/lib/env/server';

type SocialLinksProps = {
  className?: string;
};

export const SocialLinks = ({
  className,
}: SocialLinksProps): React.JSX.Element => {
  return (
    <div className={cn('flex items-center gap-x-4', className)}>
      <Link href={env.GITHUB_URL} target="_blank" rel="nofollow noreferrer">
        <span>
          <VscGithub aria-hidden className="text-primary size-6" />
        </span>
        <span className="sr-only">GitHub Profile URL</span>
      </Link>

      <Link href={env.LINKEDIN_URL} target="_blank" rel="nofollow noreferrer">
        <span className="sr-only">LinkedIn Profile URL</span>
        <span>
          <PiLinkedinLogo aria-hidden className="text-primary size-6" />
        </span>
      </Link>

      <Link href={`mailto:${env.EMAIL}`}>
        <span>
          <TfiEmail aria-hidden className="text-primary size-6" />
        </span>
        <span className="sr-only">Email saisaynoomleng</span>
      </Link>
    </div>
  );
};
