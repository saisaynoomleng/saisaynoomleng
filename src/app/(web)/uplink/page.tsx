import { Bounded } from '@/components/shared/Bounded/Bounded';
import { Metadata } from 'next';
import { Hero } from './_section/Hero';
import { Form } from './_section/Form';

export const metadata: Metadata = {
  title: 'Uplink',
  description:
    'Get in touch with Sai Say Noom Leng for job opportunities, collaborations, or project inquiries.',
};

const UplinkPage = () => {
  return (
    <Bounded as={'main'}>
      <Hero />
      <Form />
    </Bounded>
  );
};

export default UplinkPage;
