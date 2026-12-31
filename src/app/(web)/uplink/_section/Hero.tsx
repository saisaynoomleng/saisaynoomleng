import type React from 'react';
import { SocialLinks } from '@/components/SocialLinks/SocialLinks';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionEyebrow } from '@/components/shared/SectionEyebrow/SectionEyebrow';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';

export const Hero = (): React.JSX.Element => {
  return (
    <Bounded padding="none" spacing="sm">
      <SectionEyebrow>Uplink</SectionEyebrow>
      <SectionTitle as="h1" size="md" className="uppercase">
        communication channel
      </SectionTitle>
      <p>
        Open to opportunities, collaborations, and conversations around software
        engineering and artificial intelligence. If you have something worth
        building, my communication channels are open.
      </p>
      <SocialLinks />
    </Bounded>
  );
};
