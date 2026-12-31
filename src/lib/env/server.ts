import { createEnv } from '@t3-oss/env-nextjs';
import { error } from 'console';
import * as z from 'zod';

export const env = createEnv({
  emptyStringAsUndefined: true,
  server: {
    APP_URL: z
      .url({ error: 'Must be a valid URL' })
      .min(1, { error: 'App URL is required' }),
    APP_NAME: z.string().min(1, { error: 'App name is required' }),

    DATABASE_URL: z
      .string()
      .startsWith('postgresql://')
      .min(1, { error: 'Database URL is required' }),

    SANITY_READ_TOKEN: z
      .string()
      .min(1, { error: 'Sanity Read Token is Required.' }),
    SANITY_WRITE_TOKEN: z
      .string()
      .min(1, { error: 'Sanity Write Token is required.' }),

    BETTER_AUTH_SECRET: z
      .string()
      .min(1, { error: 'BetterAuth Secret is required' }),
    BETTER_AUTH_URL: z
      .url({ error: 'Must be a valid URL' })
      .min(1, { error: 'BetterAuth URL is required.' }),

    RESEND_API_KEY: z.string().min(1, { error: 'Resend API key is required.' }),

    LINKEDIN_URL: z
      .url({ error: 'Must be a valid URL' })
      .min(1, { error: 'LinkedIn URL is required.' }),
    GITHUB_URL: z
      .url({ error: 'Must be a valid URL' })
      .min(1, { error: 'GitHub URL is required.' }),
    EMAIL: z
      .email({ error: 'Must be a valid email address' })
      .min(1, { error: 'Email is required.' }),
  },
  runtimeEnv: {
    APP_URL: process.env.APP_URL,
    APP_NAME: process.env.APP_NAME,

    DATABASE_URL: process.env.DATABASE_URL,

    SANITY_READ_TOKEN: process.env.SANITY_READ_TOKEN,
    SANITY_WRITE_TOKEN: process.env.SANITY_WRITE_TOKEN,

    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,

    RESEND_API_KEY: process.env.RESEND_API_KEY,

    LINKEDIN_URL: process.env.LINKEDIN_URL,
    GITHUB_URL: process.env.GITHUB_URL,
    EMAIL: process.env.EMAIL,
  },
});
