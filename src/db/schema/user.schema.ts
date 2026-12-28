import * as t from 'drizzle-orm/pg-core';
import { timestamps } from './schema-helper';

export const UserTable = t.pgTable('users', {
  id: t.uuid('id').primaryKey().defaultRandom().notNull(),
  name: t.text('name').notNull(),
  email: t.text('email').notNull().unique(),
  emailVerified: t.boolean('email_verified').default(false).notNull(),
  imageUrl: t.text('image_url'),
  role: t.text('role'),
  banned: t.boolean('banned').default(false),
  banReason: t.text('ban_reason'),
  banExpires: t.timestamp('ban_expires', { withTimezone: true }),
  ...timestamps,
});
