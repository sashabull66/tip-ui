export type Role = 'admin' | 'user';
export type LiteSession = { login: string; role: Role; exp: number };

export const COOKIE_NAME = 'tip_auth';
export const COOKIE_TTL = 7 * 24 * 3600; // 7 дней
export const COOKIE_SAMESITE: 'lax' | 'strict' = 'lax';
export const COOKIE_SECURE = false;

const te = new TextEncoder();
const td = new TextDecoder();

function toBase64Url(u8: Uint8Array): string {
  if (typeof Buffer !== 'undefined') {
    const b64 = Buffer.from(u8).toString('base64');
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  } else {
    let bin = '';
    for (let i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
    const b64 = btoa(bin);
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }
}
function fromBase64Url(b64url: string): Uint8Array {
  let b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = b64.length % 4;
  if (pad) b64 += '='.repeat(4 - pad);

  if (typeof Buffer !== 'undefined') {
    return new Uint8Array(Buffer.from(b64, 'base64'));
  } else {
    const bin = atob(b64);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return u8;
  }
}

export function encodeSession(s: LiteSession): string {
  const json = JSON.stringify(s);
  return toBase64Url(te.encode(json));
}

export function decodeSession(
  raw?: string
): { ok: true; session: LiteSession } | { ok: false; reason: string } {
  if (!raw) return { ok: false, reason: 'no_cookie' };
  try {
    const u8 = fromBase64Url(raw);
    const s = JSON.parse(td.decode(u8)) as LiteSession;
    if (!s?.login || (s.role !== 'admin' && s.role !== 'user'))
      return { ok: false, reason: 'bad_payload' };
    const now = Math.floor(Date.now() / 1000);
    if (!s.exp || now >= s.exp) return { ok: false, reason: 'expired' };
    return { ok: true, session: s };
  } catch {
    return { ok: false, reason: 'decode_error' };
  }
}

export function serializeCookie(
  name: string,
  value: string,
  opts: {
    httpOnly?: boolean;
    maxAge?: number;
    path?: string;
    sameSite?: 'lax' | 'strict' | 'none';
    secure?: boolean;
  }
) {
  const parts = [`${name}=${value}`];
  if (opts.maxAge) parts.push(`Max-Age=${opts.maxAge}`);
  parts.push(`Path=${opts.path ?? '/'}`);
  if (opts.httpOnly) parts.push('HttpOnly');
  if (opts.secure) parts.push('Secure');
  if (opts.sameSite) parts.push(`SameSite=${opts.sameSite}`);
  return parts.join('; ');
}
