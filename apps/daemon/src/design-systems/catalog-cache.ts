// Bounded in-memory cache for design-system directory walks.
//
// Rationale: GET /api/design-systems walks 150+ DESIGN.md + metadata files per
// request (~200ms of syscalls on a quiet disk, seconds under machine load).
// The walk results change only on create/update/delete/import/team-sync, so
// caching them with a short TTL removes the per-request syscall storm while
// keeping reads fresh. Mutations invalidate explicitly (see
// invalidateDesignSystemCatalogCache); the TTL is only a backstop.
//
// Deliberately dependency-free: index.ts (pure fs layer), the import flows,
// server-services.ts, and server.ts team sync all share it without cycles.
// The cached arrays are treated as immutable — callers only ever
// filter/map them into new arrays.
export interface DesignSystemCatalogCacheEntry<T> {
  at: number;
  value: T;
}

const entries = new Map<string, DesignSystemCatalogCacheEntry<unknown>>();

const DEFAULT_TTL_MS = 10_000;
const MAX_ENTRIES = 64;

function cacheKey(parts: Array<string | number | boolean | null | undefined>): string {
  return JSON.stringify(parts);
}

export function cachedDesignSystemCatalogRead<T>(
  keyParts: Array<string | number | boolean | null | undefined>,
  ttlMs: number,
  loader: () => Promise<T>,
): Promise<T> {
  const key = cacheKey(keyParts);
  const now = Date.now();
  const hit = entries.get(key) as DesignSystemCatalogCacheEntry<T> | undefined;
  if (hit && now - hit.at < ttlMs) return Promise.resolve(hit.value);
  return loader().then((value) => {
    if (entries.size >= MAX_ENTRIES) entries.clear();
    entries.set(key, { at: Date.now(), value });
    return value;
  });
}

/**
 * Drop cached walks. With no args, drops everything (rare, always safe — the
 * next read re-walks once). Prefer the scoped form: pass the design-systems
 * root whose entries changed so unrelated roots stay warm.
 */
export function invalidateDesignSystemCatalogCache(root?: string): void {
  if (!root) {
    entries.clear();
    return;
  }
  const prefix = `${JSON.stringify([root])}`.slice(0, -1);
  for (const key of entries.keys()) {
    if (key.startsWith(prefix)) entries.delete(key);
  }
}

export function designSystemCatalogCacheTtlMs(): number {
  return DEFAULT_TTL_MS;
}

/** Test hook: current entry count. */
export function designSystemCatalogCacheSizeForTests(): number {
  return entries.size;
}

/** Test hook: reset cache state. */
export function clearDesignSystemCatalogCacheForTests(): void {
  entries.clear();
}
