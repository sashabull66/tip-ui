import { ADMIN_ONLY_REGEX } from './admin-only';

export type Role = 'admin' | 'user';

export const routeAccessConfig: Array<{ pattern: RegExp; role: Role }> = [
  { pattern: ADMIN_ONLY_REGEX, role: 'admin' },
  {
    pattern: /^(?!\/(login|api\/auth|_next|static|favicon\.ico)).*$/,
    role: 'user',
  },
];
