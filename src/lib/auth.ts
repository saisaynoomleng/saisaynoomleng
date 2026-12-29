import { betterAuth } from 'better-auth';
import { env } from './env/server';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { admin } from 'better-auth/plugins';
import db from '@/db';
import { nextCookies } from 'better-auth/next-js';
import * as tables from '@/db/schema';
import { ac, user, superadmin } from './access-control';

export const auth = betterAuth({
  plugins: [
    admin({
      ac,
      superadmin,
      user,
    }),
    nextCookies(),
  ],

  appName: env.APP_NAME,

  baseURL: env.BETTER_AUTH_URL,

  secret: env.BETTER_AUTH_SECRET,

  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: {
      user: tables.UserTable,
      session: tables.SessionTable,
      account: tables.AccountTable,
      verification: tables.VerificationTable,
    },
  }),

  emailVerification: {
    sendVerificationEmail: async ({ user, url, token }) => {},
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    expiresIn: 15 * 60,
  },

  emailAndPassword: {
    enabled: true,
    disableSignUp: false,
    requireEmailVerification: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    autoSignIn: true,
  },

  user: {
    modelName: 'users',
    fields: {
      email: 'email',
      name: 'name',
      image: 'imageUrl',
    },
    deleteUser: {
      enabled: false,
    },
  },

  session: {
    modelName: 'sessions',
    fields: {
      userId: 'userId',
    },
    expiresIn: 7 * 24 * 60 * 60,
    updateAge: 1 * 24 * 60 * 60,
    storeSessionInDatabase: true,
    cookieCache: {
      enabled: true,
      maxAge: 15 * 60,
    },
  },

  account: {
    modelName: 'accounts',
    fields: {
      userId: 'userId',
    },
  },

  verification: {
    modelName: 'verifications',
    disableCleanup: false,
    storeIdentifier: 'hashed',
    storeInDatabase: true,
  },

  advanced: {
    database: {
      generateId: 'uuid',
      validateSchema: true,
    },
    useSecureCookies: true,
  },
});
