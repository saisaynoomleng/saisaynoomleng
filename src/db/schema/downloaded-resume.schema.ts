import * as t from 'drizzle-orm/pg-core';
import { timestamps } from './schema-helper';

export const DownloadedResumeTable = t.pgTable(
  'downloaded_resume',
  {
    id: t.uuid('id').primaryKey().defaultRandom().notNull(),
    ...timestamps,
  },
  (table) => [t.index('createdAt_id_idx').on(table.createdAt)],
);
