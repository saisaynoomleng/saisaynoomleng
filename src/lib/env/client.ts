import { createEnv } from '@t3-oss/env-nextjs';
import * as z from 'zod';

export const env = createEnv({
  emptyStringAsUndefined: true,
  client: {
    NEXT_PUBLIC_APP_URL: z
      .url({ error: 'Must be a valid URL' })
      .min(1, { error: 'Next Public App URL is required' }),

    NEXT_PUBLIC_SANITY_DATASET: z
      .enum(['production', 'development'])
      .default('production'),
    NEXT_PUBLIC_SANITY_PROJECT_ID: z
      .string()
      .min(1, { error: 'Sanity Project ID is required' }),
    NEXT_PUBLIC_SANITY_APP_ID: z
      .string()
      .min(1, { error: 'Sanity App ID is required' }),
    NEXT_PUBLIC_SANITY_API_VERSION: z
      .string()
      .min(1, { error: 'Sanity API Versoin is required' }),

    NEXT_PUBLIC_LINKEDIN_URL: z
      .url({ error: 'Must be a valid URL' })
      .min(1, { error: 'LinkedIn URL is required.' }),
    NEXT_PUBLIC_GITHUB_URL: z
      .url({ error: 'Must be a valid URL' })
      .min(1, { error: 'GitHub URL is required.' }),
    NEXT_PUBLIC_EMAIL: z
      .email({ error: 'Must be a valid email address' })
      .min(1, { error: 'Email is required.' }),
  },
  runtimeEnv: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_SANITY_DATASET: process.env.NEXT_PUBLIC_SANITY_DATASET,
    NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    NEXT_PUBLIC_SANITY_APP_ID: process.env.NEXT_PUBLIC_SANITY_APP_ID,
    NEXT_PUBLIC_SANITY_API_VERSION: process.env.NEXT_PUBLIC_SANITY_API_VERSION,

    NEXT_PUBLIC_LINKEDIN_URL: process.env.LINKEDIN_URL,
    NEXT_PUBLIC_GITHUB_URL: process.env.GITHUB_URL,
    NEXT_PUBLIC_EMAIL: process.env.GITHUB_URL,
  },
});
