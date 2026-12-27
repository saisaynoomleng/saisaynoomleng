import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { timestamps } from './schema-helper';

export const ContactTable = t.pgTable('contacts', {
  id: t.uuid('id').primaryKey().notNull().defaultRandom(),
  name: t.varchar('name', { length: 255 }).notNull(),
  email: t.varchar('email', { length: 255 }).notNull(),
  message: t.text('message').notNull(),
  ...timestamps,
});

export type InferInsertContactTable = InferInsertModel<typeof ContactTable>;
export type InferSelectContactTable = InferSelectModel<typeof ContactTable>;
