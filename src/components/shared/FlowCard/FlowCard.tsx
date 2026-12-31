import { cn } from 'cn';
import type React from 'react';
import type { PROTOCOLS_PAGE_QUERY_RESULT } from '@/sanity/types';

type FlowCardProps = {
  className?: string;
  flow: NonNullable<NonNullable<PROTOCOLS_PAGE_QUERY_RESULT>['flows']>[number];
};

export const FlowCard = ({
  className,
  flow,
}: FlowCardProps): React.JSX.Element => {
  return (
    <div
      className={cn(
        'border-secondary flex flex-col items-center justify-center gap-y-2 border-2 border-dotted p-4 text-center',
        className,
      )}
    >
      <p className="text-fs-300 tabular-nums">
        {String(flow.prefix).padStart(3, '00')}
      </p>

      <p className="text-primary text-fs-500">{flow.title}</p>

      <p className="text-fs-300">{flow.desc}</p>
    </div>
  );
};
