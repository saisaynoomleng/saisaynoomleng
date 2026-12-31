import Image from 'next/image';
import { Bounded } from '@/components/shared/Bounded/Bounded';

const Loading = () => {
  return (
    <Bounded
      as={'main'}
      className="flex min-h-screen flex-col items-center justify-center"
    >
      <Image
        className="animate-travel max-md:w-50 md:w-100"
        src={'/loading.svg'}
        width={350}
        height={450}
        alt="robot"
      />
    </Bounded>
  );
};

export default Loading;
