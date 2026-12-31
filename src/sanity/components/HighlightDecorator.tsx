import { BlockDecoratorProps } from 'sanity';

export const HighlightDecorator = (props: BlockDecoratorProps) => {
  return <span className="bg-primary text-background">{props.children}</span>;
};
