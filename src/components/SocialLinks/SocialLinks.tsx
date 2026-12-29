import { cn } from 'cn';
import Link from 'next/link';
import type React from 'react';
import { PiLinkedinLogo } from 'react-icons/pi';
import { VscGithub } from 'react-icons/vsc';
import { TfiEmail } from 'react-icons/tfi';

type SocialLinksProps = {
  className?: string;
};

export const SocialLinks = ({
  className,
}: SocialLinksProps): React.JSX.Element => {
  return (
    <div className={cn('flex items-center gap-x-4', className)}>
      <Link
        href={`https://github.com/saisaynoomleng`}
        target="_blank"
        rel="nofollow noreferrer"
      >
        <span>
          <VscGithub aria-hidden className="text-primary size-6" />
        </span>
        <span className="sr-only">GitHub Profile URL</span>
      </Link>

      <Link
        href={`https://www.linkedin.com/in/sai-say-noom-leng-72a94031a/`}
        target="_blank"
        rel="nofollow noreferrer"
      >
        <span className="sr-only">LinkedIn Profile URL</span>
        <span>
          <PiLinkedinLogo aria-hidden className="text-primary size-6" />
        </span>
      </Link>

      <Link href={`mailto:saileng9723@gmail.com`}>
        <span>
          <TfiEmail aria-hidden className="text-primary size-6" />
        </span>
        <span className="sr-only">Email saisaynoomleng</span>
      </Link>
    </div>
  );
};
