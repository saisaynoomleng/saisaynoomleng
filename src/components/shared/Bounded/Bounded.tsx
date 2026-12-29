import { cn } from 'cn';
import type React from 'react';
import type { ComponentPropsWithoutRef } from 'react';

type BoundedProps<T extends React.ElementType> = {
  as?: React.ElementType;
  className?: string;
  size?: Size;
  padding?: Padding;
  isCentered?: boolean;
  children: React.ReactNode;
  spacing?: Spacing;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className'>;

type Size = 'sm' | 'md' | 'full';
type Padding = 'none' | 'sm' | 'md' | 'lg';
type Spacing = 'none' | 'sm' | 'md' | 'lg';

const sizeVariants: Record<Size, string> = {
  sm: 'max-w-4xl',
  md: 'max-w-7xl',
  full: 'max-w-none',
};

const paddingVariants: Record<Padding, string> = {
  none: '',
  sm: 'px-4 md:px-6 lg:px-8',
  md: 'px-6 md:px-8 lg:px-10',
  lg: 'px-8 md:px-10 lg:px-12',
};

const spacingVariants: Record<Spacing, string> = {
  none: '',
  sm: 'space-y-6 md:space-y-8 lg:space-y-10',
  md: 'space-y-8 md:space-y-10 lg:space-y-12',
  lg: 'space-y-10 md:space-y-12 lg:space-y-14',
};

export const Bounded = <T extends React.ElementType>({
  as,
  className,
  size = 'full',
  padding = 'sm',
  spacing = 'md',
  isCentered = false,
  children,
  ...props
}: BoundedProps<T>): React.ReactNode => {
  const Comp = as ?? 'section';

  return (
    <Comp
      className={cn(
        'py-4 md:py-6',
        paddingVariants[padding],
        sizeVariants[size],
        spacingVariants[spacing],
        isCentered && 'mx-auto',
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
};
