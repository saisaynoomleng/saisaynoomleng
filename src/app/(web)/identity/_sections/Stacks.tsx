import { cn } from 'cn';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import type { IDENTITY_PAGE_QUERY_RESULT } from '@/sanity/types';

type StacksProps = {
  className?: string;
  stacks: NonNullable<IDENTITY_PAGE_QUERY_RESULT>['stacks'];
};

export const Stacks = ({
  className,
  stacks,
}: StacksProps): React.JSX.Element | null => {
  if (!stacks) return null;

  return (
    <Bounded padding="none" spacing="sm" className={cn(className)}>
      <SectionTitle as="h2" size="sm">
        Skills
      </SectionTitle>

      <div className="grid gap-6 md:grid-cols-3">
        {stacks.map((s) => (
          <div key={s._id} className="space-y-4">
            <p className="text-primary text-fs-500">{s.name}</p>
            <ul className="flex flex-wrap gap-4">
              {s.languages?.map((l) => (
                <li key={l} className="border px-2 py-1">
                  {l}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Bounded>
  );
};
