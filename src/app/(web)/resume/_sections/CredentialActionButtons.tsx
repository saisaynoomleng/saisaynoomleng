'use client';

import { cn } from 'cn';
import Link from 'next/link';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { Button } from '@/components/ui/button';

type SavePDFProps = {
  className?: string;
};

export const CredentialActionButtons = ({
  className,
}: SavePDFProps): React.JSX.Element => {
  const handleDownload = () => {
    window.print();
  };

  return (
    <Bounded
      padding="none"
      className={cn('flex gap-x-4 print:hidden', className)}
    >
      <Button onClick={handleDownload} size={'lg'} className="block">
        Print or Save PDF
      </Button>

      <Button asChild variant={'secondary'} size={'lg'}>
        <Link href={'/recruiters'} className="block">
          Recruiter Fast Lane
        </Link>
      </Button>
    </Bounded>
  );
};
