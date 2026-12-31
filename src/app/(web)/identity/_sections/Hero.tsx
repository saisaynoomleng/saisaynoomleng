import { cn } from 'cn';
import { PortableText } from 'next-sanity';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { ProjectMetric } from '@/components/shared/ProjectMetric/ProjectMetric';
import { SanityPortableText } from '@/components/shared/SanityPortableText/SanityPortableText';
import { SectionEyebrow } from '@/components/shared/SectionEyebrow/SectionEyebrow';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import type { IDENTITY_PAGE_QUERY_RESULT } from '@/sanity/types';

const Badges = [
  { title: 'Designation', text: 'Full Stack Developer' },
  { title: 'Focus', text: 'Software Engineering' },
  { title: 'Interest', text: 'AI Engineering' },
  { title: 'Status', text: 'Open to opportunities' },
];

type HeroProps = {
  className?: string;
  about: NonNullable<IDENTITY_PAGE_QUERY_RESULT>['body'];
};

export const Hero = ({
  className,
  about,
}: HeroProps): React.JSX.Element | null => {
  if (!about) return null;

  return (
    <Bounded padding="none" spacing="sm" className={cn('', className)}>
      <SectionEyebrow>IDENTITY PROFILE</SectionEyebrow>
      <SectionTitle as="h1" size="md" className="uppercase">
        Human behind the system.
      </SectionTitle>

      <div className="prose prose-md text-foreground min-w-full">
        <PortableText value={about} components={SanityPortableText} />
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {Badges.map((b) => (
          <ProjectMetric metric={b.title} text={b.text} key={b.title} />
        ))}
      </div>
    </Bounded>
  );
};
