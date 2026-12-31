import { cn } from 'cn';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { FlowCard } from '@/components/shared/FlowCard/FlowCard';
import type { PROTOCOLS_PAGE_QUERY_RESULT } from '@/sanity/types';

type FlowProps = {
  className?: string;
  flows: NonNullable<PROTOCOLS_PAGE_QUERY_RESULT>['flows'];
};

export const Flow = ({
  className,
  flows,
}: FlowProps): React.JSX.Element | null => {
  if (!flows) return null;

  return (
    <Bounded
      padding="none"
      className={cn(
        'grid gap-8 md:grid-cols-3 md:grid-rows-3 md:gap-12',
        className,
      )}
    >
      {flows.map((flow) => (
        <FlowCard key={flow._key} flow={flow} className="h-full" />
      ))}
    </Bounded>
  );
};
