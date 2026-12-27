import { drizzle } from 'drizzle-orm/postgres/neon-http';
import { env } from '@/lib/env/server';
import { relations } from './relations';

const db = drizzle(env.DATABASE_URL, { relations });
export default db;
