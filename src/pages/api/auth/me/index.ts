import type { NextApiRequest, NextApiResponse } from 'next';

import { COOKIE_NAME, decodeSession } from 'lib/auth';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    if (req.method !== 'GET') {
      res.setHeader('Allow', 'GET');
      return res.status(405).json({ ok: false, error: 'method_not_allowed' });
    }

    const raw = req.cookies[COOKIE_NAME];
    const r = decodeSession(raw);

    if (!r.ok) {
      return res.status(401).json({ authenticated: false, reason: r.reason });
    }

    return res.status(200).json({
      authenticated: true,
      user: r.session, // { login, role, exp }
    });
  } catch (e: any) {
    return res
      .status(500)
      .json({ ok: false, error: 'internal_error', message: e?.message });
  }
}
