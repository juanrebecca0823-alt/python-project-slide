export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  if (!path.startsWith('/')) return path;
  if (base === '/') return path;
  return `${base.replace(/\/$/, '')}${path}`;
}
