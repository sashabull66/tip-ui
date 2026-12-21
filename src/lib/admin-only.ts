export const ADMIN_ONLY_PATHS = ['/new-task'] as const;

export const buildUnionPrefixRegex = (paths: readonly string[]): RegExp => {
  const normalized = paths
    .map((p) => (p.endsWith('/') ? p.slice(0, -1) : p))
    .filter(Boolean);

  return {
    test: (pathname: string) => {
      return normalized.some((prefix) => {
        if (!pathname.startsWith(prefix)) return false;

        const rest = pathname.slice(prefix.length);
        return rest === '' || /^\/.*/.test(rest);
      });
    },
  } as unknown as RegExp;
};

export const ADMIN_ONLY_REGEX = buildUnionPrefixRegex(ADMIN_ONLY_PATHS);

export const isAdminOnlyPath = (pathname: string): boolean => {
  return ADMIN_ONLY_REGEX.test(pathname);
};
