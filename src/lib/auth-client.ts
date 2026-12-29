import { adminClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';
import { ac, superadmin, user } from './access-control';

export const authClient = createAuthClient({
  plugins: [
    adminClient({
      ac,
      roles: {
        superadmin,
        user,
      },
    }),
  ],
});
