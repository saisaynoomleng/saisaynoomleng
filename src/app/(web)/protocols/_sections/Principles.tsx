import { cn } from 'cn';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import { prefixNumber } from '@/lib/utils';
import type { PROTOCOLS_PAGE_QUERY_RESULT } from '@/sanity/types';

type PrincipleProps = {
  className?: string;
  principles: NonNullable<PROTOCOLS_PAGE_QUERY_RESULT>['principles'];
};

export const Principle = ({ className, principles }: PrincipleProps) => {
  if (!principles) return null;

  const total = principles.length;

  return (
    <Bounded padding="none" className={cn('', className)}>
      <SectionTitle as="h2" size="sm">
        {total} Engineering Principles
      </SectionTitle>

      {principles.map((p) => (
        <div key={p._key}>
          <p>
            {p.prefix && (
              <span className="text-fs-300 tabular-nums">
                {prefixNumber(p.prefix)}.{' '}
              </span>
            )}
            <span className="text-primary text-fs-500">{p.title}</span>
          </p>

          <p>{p.body}</p>
        </div>
      ))}
    </Bounded>
  );
};
