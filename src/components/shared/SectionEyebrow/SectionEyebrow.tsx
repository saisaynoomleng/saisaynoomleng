import { cn } from 'cn';
import type React from 'react';
import { GoDash } from 'react-icons/go';

type SectionEyebrowProps = {
  className?: string;
  children: React.ReactNode;
};

export const SectionEyebrow = ({
  className,
  children,
}: SectionEyebrowProps): React.JSX.Element => {
  return (
    <p
      className={cn(
        'font-header text-secondary flex items-center gap-x-1 tracking-widest',
        className,
      )}
    >
      <GoDash aria-hidden data-testid="icon" />
      <span>{children}</span>
    </p>
  );
};
