import Link from 'next/link';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import { Button } from '@/components/ui/button';

const NotFoundPage = () => {
  return (
    <Bounded
      as={'main'}
      className="font-header flex min-h-dvh flex-col items-center justify-center text-center uppercase"
    >
      <SectionTitle as="h2" size="lg">
        <span className="text-destructive">Error code</span>
        <span className="text-primary"> : </span>
        <span className="text-destructive animate-pulse">404</span>
      </SectionTitle>

      <Button asChild>
        <Link href={'/'}>Go to Base</Link>
      </Button>
    </Bounded>
  );
};

export default NotFoundPage;
