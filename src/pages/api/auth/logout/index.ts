import type { NextApiRequest, NextApiResponse } from 'next';

import { COOKIE_NAME, serializeCookie } from 'lib/auth';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).json({ ok: false, error: 'method_not_allowed' });
    }

    res.setHeader(
      'Set-Cookie',
      serializeCookie(COOKIE_NAME, '', {
        httpOnly: true,
        sameSite: 'lax',
        secure: false,
        path: '/',
        maxAge: 0,
      })
    );

    return res.status(200).json({ ok: true });
  } catch (e: any) {
    return res
      .status(500)
      .json({ ok: false, error: 'internal_error', message: e?.message });
  }
}
