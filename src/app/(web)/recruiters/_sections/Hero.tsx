import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionEyebrow } from '@/components/shared/SectionEyebrow/SectionEyebrow';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import { Button } from '@/components/ui/button';
import { cn } from 'cn';
import Link from 'next/link';

export const Hero = ({ className }: { className?: string }) => {
  return (
    <Bounded padding="none" spacing="sm" className={cn(className)}>
      <SectionEyebrow>For Recruiters</SectionEyebrow>
      <SectionTitle as="h1" size="md">
        A quick introduction, without the long scroll.
      </SectionTitle>
      <p>
        I'm a full-stack developer who enjoys building thoughtful, practical web
        applications and figuring out how things work behind the scenes. I work
        primarily with TypeScript, React, Next.js, and Node.js, and I'm looking
        for an opportunity to grow, contribute, and build useful things with a
        team.
      </p>

      <div className="flex gap-x-2">
        <Button asChild size={'lg'}>
          <Link
            href={`https://www.linkedin.com/in/sai-say-noom-leng-72a94031a/`}
            target="_blank"
            rel="nofollow noreferrer"
          >
            Message me on LinkedIn
          </Link>
        </Button>

        <Button asChild variant={'secondary'} size={'lg'}>
          <Link href={'/resume'}>Resume</Link>
        </Button>
      </div>
    </Bounded>
  );
};
