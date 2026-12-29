import { cn } from 'cn';
import type { ComponentPropsWithoutRef } from 'react';

type Heading = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

type SectionTitleProps<T extends Heading> = {
  as?: T;
  className?: string;
  size?: Size;
  children: React.ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className'>;

type Size = 'sm' | 'md' | 'lg';

const sizeVariants: Record<Size, string> = {
  sm: 'text-fs-500 md:text-fs-600',
  md: 'text-fs-600 md:text-fs-700',
  lg: 'text-fs-700 md:text-fs-800',
};

export const SectionTitle = <T extends Heading>({
  as,
  className,
  size = 'sm',
  children,
  ...props
}: SectionTitleProps<T>) => {
  const Comp = as ?? 'h1';

  return (
    <Comp
      className={cn('font-header capitalize', sizeVariants[size], className)}
      {...props}
    >
      {children}
    </Comp>
  );
};
