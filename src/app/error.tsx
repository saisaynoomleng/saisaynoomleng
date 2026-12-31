'use client';

import { useEffect } from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import { Button } from '@/components/ui/button';

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Bounded
      as={'main'}
      className="flex min-h-screen flex-col items-center justify-center"
    >
      <SectionTitle
        as="h2"
        size="lg"
        className="text-destructive animate-pulse"
      >
        System encounters errors!
      </SectionTitle>
      <Button size={'lg'} onClick={() => retry()}>
        Try again
      </Button>
    </Bounded>
  );
}
