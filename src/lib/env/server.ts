import { createEnv } from '@t3-oss/env-nextjs';
import * as z from 'zod';

export const env = createEnv({
  emptyStringAsUndefined: true,
  server: {
    APP_URL: z
      .url({ error: 'Must be a valid URL' })
      .min(1, { error: 'App URL is required' }),

    DATABASE_URL: z
      .string()
      .startsWith('postgresql://')
      .min(1, { error: 'Database URL is required' }),
    BETTER_AUTH_SECRET: z
      .string()
      .min(1, { error: 'BetterAuth Secret is required' }),

    SANITY_READ_TOKEN: z
      .string()
      .min(1, { error: 'Sanity Read Token is Required.' }),
    SANITY_WRITE_TOKEN: z
      .string()
      .min(1, { error: 'Sanity Write Token is required.' }),
  },
  runtimeEnv: {
    DATABASE_URL: process.env.DATABASE_URL,
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    APP_URL: process.env.APP_URL,
    SANITY_READ_TOKEN: process.env.SANITY_READ_TOKEN,
    SANITY_WRITE_TOKEN: process.env.SANITY_WRITE_TOKEN,
  },
});
