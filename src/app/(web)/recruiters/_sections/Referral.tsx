'use client';

import { cn } from 'cn';
import type React from 'react';
import { useState } from 'react';
import { LuClipboard, LuClipboardCheck } from 'react-icons/lu';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';

const REFERRAL_TEXT =
  ` I'd like to recommend Sai for a full-stack developer opportunity. He works primarily with TypeScript, React, Next.js, and Node.js, and has experience building and shipping projects independently. He's someone who enjoys learning, solving problems, and working through the details of building software. You can check out his portfolio and projects here: https://snoomleng.com`.trim();

export const Referral = ({
  className,
}: {
  className?: string;
}): React.JSX.Element => {
  const [isCopy, setIsCopy] = useState<boolean>(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(REFERRAL_TEXT);
    setIsCopy(true);
  };

  return (
    <Bounded padding="none" className={cn(className)}>
      <SectionTitle as="h2" size="sm">
        Help me make an introduction.
      </SectionTitle>
      <p>
        Know someone who's hiring? Here's a short introduction you can copy and
        share.
      </p>

      <div className="border-primary/50 flex flex-col gap-y-2 border p-4">
        <button
          type="button"
          className="cursor-pointer self-end"
          onClick={handleCopy}
        >
          {isCopy ? (
            <LuClipboardCheck aria-hidden className="text-primary" />
          ) : (
            <LuClipboard aria-hidden />
          )}
        </button>
        <p>{REFERRAL_TEXT}</p>
      </div>
    </Bounded>
  );
};
