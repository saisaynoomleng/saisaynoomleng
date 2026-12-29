import type React from 'react';
import { Hr, Img, Section } from 'react-email';

export const LogoEmail = (): React.JSX.Element => {
  return (
    <Section>
      <Img
        src={`https://cdn.sanity.io/images/a9gf0xp7/production/0a3eaec4340b51e23e6df3f503ce4f2b276933f6-213x30.svg`}
        alt="sai say noom leng logo"
        width={200}
        height={32}
        className="mx-auto"
      />

      <Hr className="my-6" />
    </Section>
  );
};
