import { cn } from 'cn';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { ExperienceCard } from '@/components/shared/ExperienceCard/ExperienceCard';
import { SectionEyebrow } from '@/components/shared/SectionEyebrow/SectionEyebrow';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import type { HOME_PAGE_QUERY_RESULT } from '@/sanity/types';

type ExperienceProps = {
  className?: string;
  experiences: NonNullable<HOME_PAGE_QUERY_RESULT>['experiences'];
};

export const Experience = ({
  className,
  experiences,
}: ExperienceProps): React.JSX.Element | null => {
  if (!experiences) return null;

  return (
    <Bounded padding="none" className={cn('overflow-hidden', className)}>
      <div className="space-y-2">
        <SectionEyebrow>Operational History</SectionEyebrow>
        <SectionTitle as="h2" size="md">
          PROFESSIONAL EVOLUTION
        </SectionTitle>
        <p>
          A record of my professional journey, from visual storytelling to
          software engineering. Each chapter shaped the way I observe, think,
          solve problems, and build.
        </p>
      </div>

      <ScrollArea className="w-full">
        <div className="flex w-max pt-4 pb-8">
          {experiences.map((experience) => (
            <ExperienceCard key={experience._id} experience={experience} />
          ))}
        </div>

        <ScrollBar orientation="horizontal" className="bg-secondary/40" />
      </ScrollArea>
    </Bounded>
  );
};
