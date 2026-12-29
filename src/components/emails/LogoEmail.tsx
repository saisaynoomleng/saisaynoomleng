import type React from 'react';
import { Hr, Img, Section } from 'react-email';

export const LogoEmail = (): React.JSX.Element => {
  return (
    <Section>
      <Img
        src={`https://cdn.sanity.io/images/a9gf0xp7/production/cecbd415a9297bc2d254c72170bec23ee005c3c4-213x30.png`}
        alt="sai say noom leng logo"
        width={200}
        height={32}
        className="mx-auto"
      />

      <Hr className="my-6" />
    </Section>
  );
};
