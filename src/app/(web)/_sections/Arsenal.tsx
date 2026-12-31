'use client';

import { useState } from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionEyebrow } from '@/components/shared/SectionEyebrow/SectionEyebrow';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import { Separator } from '@/components/ui/separator';
import { cn, prefixNumber } from '@/lib/utils';
import type { HOME_PAGE_QUERY_RESULT } from '@/sanity/types';

type ArsenalProps = {
  className?: string;
  stacks: NonNullable<HOME_PAGE_QUERY_RESULT>['techStacks'];
};

export const Arsenal = ({
  className,
  stacks,
}: ArsenalProps): React.JSX.Element | null => {
  const [current, setCurrent] = useState<number>(1);
  const currentStack = stacks.filter((s) => s.prefix === current)[0];

  if (!stacks) return null;

  return (
    <Bounded
      padding="none"
      className={cn('grid gap-6 md:grid-cols-2', className)}
    >
      <div className="flex flex-col gap-y-4">
        <div className="space-y-2">
          <SectionEyebrow>Technical Arsenal</SectionEyebrow>
          <SectionTitle as="h2" size="md">
            The Tools Behind The Systems I Build.
          </SectionTitle>
          <p>
            A carefully selected toolkit spanning frontend, backend, databases,
            infrastructure, and artificial intelligence. Continuously expanding,
            refining, and putting technology to work.
          </p>
        </div>

        <div className="space-y-4">
          {stacks.map(
            (s) =>
              s.prefix && (
                <div
                  className={cn(
                    'flex items-center justify-between',
                    current === s.prefix ? 'text-primary' : '',
                  )}
                  key={s._id}
                >
                  <button
                    type="button"
                    onClick={() => setCurrent(s.prefix as number)}
                    className="hover:text-primary cursor-pointer"
                  >
                    {s.prefix && <span>{prefixNumber(s.prefix, 2)} — </span>}
                    <span>{s.name}</span>
                  </button>
                  {s.total && <p>{prefixNumber(s.total)}</p>}
                </div>
              ),
          )}
        </div>
      </div>

      <div className="flex flex-col gap-y-4">
        <p className="text-fs-600 md:text-fs-700">
          {currentStack.prefix && (
            <span>{prefixNumber(currentStack.prefix, 2)} — </span>
          )}
          <span>{currentStack.name}</span>
        </p>

        <Separator className="bg-secondary" />

        <div className="flex flex-wrap gap-6">
          {currentStack.stacks?.map((s) => (
            <p
              key={s}
              className="border-secondary clip-button border px-4 py-2"
            >
              {s}
            </p>
          ))}
        </div>
      </div>
    </Bounded>
  );
};
