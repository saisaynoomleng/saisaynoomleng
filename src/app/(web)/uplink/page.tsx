import type { Metadata } from 'next';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { Form } from './_section/Form';
import { Hero } from './_section/Hero';

export const metadata: Metadata = {
  title: 'Uplink',
  description:
    'Establish contact with Sai Say Noom Leng. For professional inquiries, collaborations, and project communications.',
};

const UplinkPage = () => {
  return (
    <Bounded as={'main'} size="md" isCentered>
      <Hero />
      <Form />
    </Bounded>
  );
};

export default UplinkPage;
