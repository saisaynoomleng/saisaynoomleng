import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import { IDENTITY_PAGE_QUERY_RESULT } from '@/sanity/types';
import { cn } from 'cn';

type RolesProps = {
  className?: string;
  roles: NonNullable<IDENTITY_PAGE_QUERY_RESULT>['roles'];
};

export const Roles = ({
  className,
  roles,
}: RolesProps): React.JSX.Element | null => {
  if (!roles) return null;

  return (
    <Bounded padding="none" spacing="sm" className={cn(className)}>
      <SectionTitle as="h2" size="sm">
        What I&apos;m looking for
      </SectionTitle>

      <ul className="flex list-inside list-disc flex-col gap-y-2">
        {roles.map((r) => (
          <li key={r._key} className="marker:text-primary">
            <span className="text-primary">{r.name}</span>— {r.desc}
          </li>
        ))}
      </ul>
    </Bounded>
  );
};
