import { cn } from 'cn';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionEyebrow } from '@/components/shared/SectionEyebrow/SectionEyebrow';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';

export const Hero = ({
  className,
}: {
  className?: string;
}): React.JSX.Element => {
  return (
    <Bounded padding="none" spacing="sm" className={cn(className)}>
      <SectionEyebrow>Deployments</SectionEyebrow>
      <SectionTitle as="h1" size="md">
        From local development to production.
      </SectionTitle>
      <p>
        Building is only part of the process. I also work on getting
        applications deployed, configured, and running reliably in production.
      </p>
    </Bounded>
  );
};
