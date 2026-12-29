import { cn } from 'cn';
import type React from 'react';

type TechStackCardProps = {
  className?: string;
  stack: string;
};

export const TechStackCard = ({
  className,
  stack,
}: TechStackCardProps): React.JSX.Element => {
  return (
    <div
      className={cn(
        'clip-button border-secondary border p-2 md:p-3',
        className,
      )}
    >
      <p>{stack}</p>
    </div>
  );
};
