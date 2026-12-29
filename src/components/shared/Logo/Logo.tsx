import { cn } from 'cn';
import Image from 'next/image';
import type React from 'react';

type LogoProps = {
  className?: string;
  isFull?: boolean;
};

export const Logo = ({
  className,
  isFull = true,
}: LogoProps): React.JSX.Element => {
  return (
    <div className={cn('overflow-hidden', className)}>
      {isFull ? (
        <Image
          src={'/logo.svg'}
          alt="sai say noom leng full logo"
          width={250}
          height={50}
          className="mx-auto w-full object-cover"
        />
      ) : (
        <Image
          src={'/logo-s.svg'}
          alt="sai say noom leng s logo"
          width={250}
          height={50}
          className="mx-auto w-full object-cover"
        />
      )}
    </div>
  );
};
