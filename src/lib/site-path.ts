/** Resolve a root-relative site path under Astro's deployment base. */
export function sitePath(path: string, base = import.meta.env.BASE_URL) {
  const prefix = base.replace(/\/$/, '')
  if (!prefix || !path.startsWith('/') || path.startsWith('//')) return path
  if (path === prefix || path.startsWith(prefix + '/')) return path
  return prefix + path
}
