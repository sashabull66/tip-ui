import type { NextApiRequest, NextApiResponse } from 'next';

import bcrypt from 'bcryptjs';
import {
  COOKIE_NAME,
  COOKIE_SAMESITE,
  COOKIE_SECURE,
  COOKIE_TTL,
  encodeSession,
  serializeCookie,
} from 'lib/auth';
import { USERS } from 'lib/users.server';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).json({ ok: false, error: 'method_not_allowed' });
    }

    const { login, password } = (req.body ?? {}) as {
      login?: string;
      password?: string;
    };

    const user = USERS.find((u) => u.login === login);
    if (!user)
      return res.status(401).json({ ok: false, error: 'invalid_credentials' });

    const okPass = await bcrypt.compare(password ?? '', user.passHash);
    if (!okPass)
      return res.status(401).json({ ok: false, error: 'invalid_credentials' });

    const now = Math.floor(Date.now() / 1000);
    const cookieValue = encodeSession({
      login: user.login,
      role: user.role,
      exp: now + COOKIE_TTL,
    });

    res.setHeader(
      'Set-Cookie',
      serializeCookie(COOKIE_NAME, cookieValue, {
        httpOnly: true,
        sameSite: COOKIE_SAMESITE,
        secure: COOKIE_SECURE,
        path: '/',
        maxAge: COOKIE_TTL,
      })
    );

    res.setHeader('Cache-Control', 'no-store');

    res.status(302).setHeader('Location', '/');
    return res.end();
  } catch (e: any) {
    return res
      .status(500)
      .json({ ok: false, error: 'internal_error', message: e?.message });
  }
}
