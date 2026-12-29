import { Bounded } from '@/components/shared/Bounded/Bounded';
import Image from 'next/image';

const Loading = () => {
  return (
    <Bounded
      as={'main'}
      className="flex min-h-screen flex-col items-center justify-center"
    >
      <Image
        className="animate-travel"
        src={'/loading.svg'}
        width={350}
        height={450}
        alt="robot"
      />
    </Bounded>
  );
};

export default Loading;
