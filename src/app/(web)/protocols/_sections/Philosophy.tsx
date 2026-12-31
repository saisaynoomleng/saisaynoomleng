import { cn } from 'cn';
import { PortableText } from 'next-sanity';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SanityPortableText } from '@/components/shared/SanityPortableText/SanityPortableText';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import type { PROTOCOLS_PAGE_QUERY_RESULT } from '@/sanity/types';

type PhilosophyProps = {
  className?: string;
  philosophy: NonNullable<PROTOCOLS_PAGE_QUERY_RESULT>['philosophy'];
};

export const Philosophy = ({
  className,
  philosophy,
}: PhilosophyProps): React.JSX.Element | null => {
  return (
    <Bounded padding="none" className={cn(className)}>
      <SectionTitle as="h2" size="sm">
        Engineering Philosophy
      </SectionTitle>

      {philosophy && (
        <div className="prose prose-md text-foreground w-full">
          <PortableText value={philosophy} components={SanityPortableText} />
        </div>
      )}
    </Bounded>
  );
};
