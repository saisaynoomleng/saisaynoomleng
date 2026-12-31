import { cn } from 'cn';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import { replaceUnderscore, toTitleCase } from '@/lib/utils';
import type { RECRUITER_PAGE_QUERY_RESULT } from '@/sanity/types';

export type SpecificationProps = {
  className?: string;
  spec: NonNullable<RECRUITER_PAGE_QUERY_RESULT>['spec'];
};

export const Specification = ({ className, spec }: SpecificationProps) => {
  if (!spec) return null;

  const work = spec.setup?.join(', ');

  return (
    <Bounded padding="none" className={cn('md:max-w-200', className)}>
      <Table className="caption-top">
        <TableCaption className="text-primary">
          Sai Say Noom Leng Specification
        </TableCaption>

        <TableBody>
          <TableRow>
            <TableCell className="text-primary">Roles</TableCell>
            <TableCell className="text-right">
              {spec.roles?.join(', ')}
            </TableCell>
          </TableRow>

          <TableRow>
            <TableCell className="text-primary">Location</TableCell>
            <TableCell className="text-right">
              <span>{spec.location?.city}, </span>
              <span>{spec.location?.state}, </span>
              <span>{spec.location?.country}</span>
            </TableCell>
          </TableRow>

          <TableRow>
            <TableCell className="text-primary">Work Setup</TableCell>
            <TableCell className="text-right">
              {toTitleCase(replaceUnderscore({ input: work as string }))}
            </TableCell>
          </TableRow>

          <TableRow>
            <TableCell className="text-primary">Availability</TableCell>
            <TableCell className="text-right">
              {toTitleCase(
                replaceUnderscore({ input: spec.availablity as string }),
              )}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Bounded>
  );
};
