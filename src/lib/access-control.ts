import { createAccessControl } from 'better-auth/plugins';

const userStatement = [
  'create',
  'list',
  'set-role',
  'ban',
  'impersonate',
  'impersonate-admins',
  'delete',
  'set-password',
  'set-email',
  'set-phone',
  'get',
  'update',
] as const;

const sessionStatement = ['list', 'revoke', 'delete'] as const;

export const ac = createAccessControl({
  user: userStatement,
  session: sessionStatement,
});

export const user = ac.newRole({
  user: ['create'],
});

export const superadmin = ac.newRole({
  user: [...userStatement],
  session: [...sessionStatement],
});
