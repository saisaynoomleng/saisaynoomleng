import { cn } from 'cn';
import type React from 'react';
import { toTitleCase } from '@/lib/utils';
import type {
  ALL_EXPERIENCES_QUERY_RESULT,
  HOME_PAGE_QUERY_RESULT,
} from '@/sanity/types';

type ExperienceCardProps = {
  className?: string;
  experience: Experience;
};

type Experience = NonNullable<
  NonNullable<HOME_PAGE_QUERY_RESULT>['experiences']
>[number];

export const ExperienceCard = ({
  className,
  experience,
}: ExperienceCardProps): React.JSX.Element | null => {
  if (!experience) return null;

  const { name, details, organization, role, startedAt } = experience;

  const hasOrganization = organization !== null;

  return (
    <div className={cn('relative pt-3 max-md:max-w-100 md:w-200', className)}>
      <div className="bg-secondary absolute -top-1 aspect-square w-3 animate-pulse" />
      <div className="absolute top-0.5 right-0 left-3 overflow-hidden">
        <div className="bg-secondary h-px w-full" />
      </div>

      <div className="flex flex-col gap-y-2 pl-6">
        {startedAt && (
          <p className="text-fs-300 text-primary">
            {new Date(startedAt).getFullYear()}
          </p>
        )}

        <p className="text-fs-500 font-header">{name}</p>

        <div className="text-primary flex items-center justify-between">
          {role && <p>{toTitleCase(role)}</p>}
          {hasOrganization && <p>{toTitleCase(organization)}</p>}
        </div>

        <ul className="list-disc space-y-2">
          {details?.map((d) => (
            <li key={d} className="marker:text-primary list-inside">
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
