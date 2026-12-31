import { cn } from 'cn';
import type React from 'react';

type ProjectMetricProps = {
  className?: string;
  metric: string;
  text: string;
};

export const ProjectMetric = ({
  className,
  metric,
  text,
}: ProjectMetricProps): React.JSX.Element => {
  return (
    <div
      className={cn(
        'border-brand-secondary flex flex-col items-center justify-center border border-dashed p-4 md:p-6',
        className,
      )}
    >
      <p className="text-primary text-fs-500 font-header">{metric}</p>
      <p className="text-center">{text}</p>
    </div>
  );
};
