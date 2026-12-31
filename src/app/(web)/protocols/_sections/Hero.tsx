import type React from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionEyebrow } from '@/components/shared/SectionEyebrow/SectionEyebrow';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';

export const Hero = (): React.JSX.Element => {
  return (
    <Bounded padding="none">
      <SectionEyebrow>How I Build</SectionEyebrow>
      <SectionTitle as="h1" size="md">
        Each Structure Goes a long way
      </SectionTitle>
      <p>
        I don't jump straight into writing code. I start by understanding the
        problem, shaping the data, validating assumptions, and building things
        in small, testable pieces.
      </p>
    </Bounded>
  );
};
