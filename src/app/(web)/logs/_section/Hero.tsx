import type React from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionEyebrow } from '@/components/shared/SectionEyebrow/SectionEyebrow';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';

export const Hero = (): React.JSX.Element => {
  return (
    <Bounded padding="none">
      <SectionEyebrow>Engineering Journal</SectionEyebrow>
      <SectionTitle as="h1" size="md">
        Thoughts, Experiments, and Discoveries.
      </SectionTitle>

      <p>
        A collection of technical notes, engineering insights, experiments, and
        lessons learned along the way. Documenting what I explore, what I build,
        and what I discover.
      </p>
    </Bounded>
  );
};
