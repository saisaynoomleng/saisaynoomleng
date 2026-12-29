import React from 'react';
import {
  Head,
  Body,
  Html,
  Tailwind,
  Section,
  Preview,
  Text,
  Container,
  Link,
} from 'react-email';
import tailwindConfig from './tailwind.config';
import { LogoEmail } from './LogoEmail';
import { toTitleCase } from '@/lib/utils';

type ContactEmailProps = {
  name: string;
};

const ContactEmail = ({
  name = 'sai',
}: ContactEmailProps): React.JSX.Element => {
  return (
    <Tailwind config={tailwindConfig}>
      <Html>
        <Head>
          <title>Your message have reached!</title>
        </Head>

        <Body className="bg-[#1c1f24] font-mono text-[#eaecf2]">
          <Preview>Your message have reached!</Preview>

          <Container className="mobile:mt-0 mx-auto mt-8 w-full max-w-160 px-4">
            <LogoEmail />

            <Section>
              <Text>
                Hello <span className="text-primary">{toTitleCase(name)}</span>,
              </Text>

              <Text>Thank you for reaching me out!</Text>
              <Text>
                I&apos;m currently offline. I&apos;ll be with you shortly!
              </Text>

              <Text>
                Have a great day!{' '}
                <span className="block">Sai Say Noom Leng</span>
              </Text>
            </Section>

            <Section>
              <Link
                href="https://snoomleng.com"
                className="text-primary! underline underline-offset-4"
              >
                Check out my website here
              </Link>
            </Section>
          </Container>
        </Body>
      </Html>
    </Tailwind>
  );
};

export default ContactEmail;
