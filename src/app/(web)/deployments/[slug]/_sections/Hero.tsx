import { cn } from 'cn';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { ProjectLinks } from '@/components/shared/ProjectLinks/ProjectLinks';
import { SectionEyebrow } from '@/components/shared/SectionEyebrow/SectionEyebrow';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableRow,
} from '@/components/ui/table';

type HeroProps = {
  className?: string;
  name: string;
  excerpt: string;
  role: string;
  stack: string[];
  models?: string[];
  integrations?: string[];
  isAI: boolean;
  isPrivate: boolean;
  siteUrl: string;
  repoUrl: string;
};

export const Hero = ({
  className,
  name,
  excerpt,
  role,
  stack,
  models,
  integrations,
  isAI,
  isPrivate,
  siteUrl,
  repoUrl,
}: HeroProps): React.JSX.Element => {
  return (
    <Bounded padding="none" spacing="sm" className={cn(className)}>
      <SectionEyebrow>Deployment Detail</SectionEyebrow>

      <div className="flex items-center gap-x-2">
        <SectionTitle as="h1" size="md">
          {name}
        </SectionTitle>

        {Boolean(isAI) && (
          <p className="text-primary border-primary shadow-primary border px-2 py-1 shadow">
            AI
          </p>
        )}
      </div>

      <p>{excerpt}</p>

      <Table className="caption-top md:max-w-200">
        <TableCaption className="text-primary">
          Project Specification
        </TableCaption>

        <TableBody>
          <TableRow>
            <TableCell className="text-primary">Role</TableCell>
            <TableCell className="text-right">{role}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="text-primary">Stack</TableCell>
            <TableCell className="flex flex-wrap items-end justify-end gap-x-1">
              {stack.map((s) => {
                const isLast = s === stack[stack.length - 1];

                return (
                  <span key={s}>
                    {s}
                    {isLast ? '' : ','}
                  </span>
                );
              })}
            </TableCell>
          </TableRow>

          {models?.length && (
            <TableRow>
              <TableCell className="text-primary">Models</TableCell>
              <TableCell className="flex flex-wrap items-end justify-end gap-x-1">
                {models.map((m) => {
                  const isLast = m === models[models.length - 1];

                  return (
                    <span key={m}>
                      {m}
                      {isLast ? '' : ','}
                    </span>
                  );
                })}
              </TableCell>
            </TableRow>
          )}

          {integrations?.length && (
            <TableRow>
              <TableCell className="text-primary">Integrations</TableCell>
              <TableCell className="flex flex-wrap items-end justify-end gap-x-1">
                {integrations.map((m) => {
                  const isLast = m === integrations[integrations.length - 1];

                  return (
                    <span key={m}>
                      {m}
                      {isLast ? '' : ','}
                    </span>
                  );
                })}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <ProjectLinks siteUrl={siteUrl} repoUrl={repoUrl} />

      {Boolean(isPrivate) && (
        <p className="border-brand-red text-brand-red border-l-4 py-2 pl-4">
          This is a private repository. This page only describe the
          architecture.
        </p>
      )}
    </Bounded>
  );
};
