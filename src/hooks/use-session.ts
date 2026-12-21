import { useEffect, useState } from 'react';

type Session = { login: string; role: 'admin' | 'user'; exp: number };

export function useSession() {
  const [user, setUser] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/auth/me', { credentials: 'include' });

        if (!res.ok) throw new Error('unauth');
        const data = await res.json();
        if (!cancelled) setUser(data.user);
      } catch {
        // Локальная симуляция для статического хостинга (GitHub Pages):
        // API-роутов нет, считаем, что пользователь уже вошёл администратором.
        if (!cancelled) {
          setUser({
            login: 'admin',
            role: 'admin',
            exp: Math.floor(Date.now() / 1000) + 7 * 24 * 3600,
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { user, loading, isAdmin: user?.role === 'admin' };
}
