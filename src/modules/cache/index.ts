export type CacheOptions = {
  maxSize?: number;
  ttlMs?: number;
};

type CacheEntry<V> = {
  value: V;
  expiresAt?: number;
};

export const createLRUCache = <K, V>(options: CacheOptions = {}) => {
  const maxSize = Math.max(1, options.maxSize ?? 100);
  const defaultTtl = options.ttlMs;
  const store = new Map<K, CacheEntry<V>>();

  const isExpired = (entry: CacheEntry<V>): boolean =>
    entry.expiresAt !== undefined && Date.now() > entry.expiresAt;

  return {
    get: (key: K): V | undefined => {
      const entry = store.get(key);
      if (!entry) return undefined;
      if (isExpired(entry)) {
        store.delete(key);
        return undefined;
      }
      // Refresh LRU order
      store.delete(key);
      store.set(key, entry);
      return entry.value;
    },

    set: (key: K, value: V, ttlMs: number | undefined = defaultTtl): void => {
      if (store.has(key)) store.delete(key);
      else if (store.size >= maxSize) {
        const oldestKey = store.keys().next().value;
        if (oldestKey !== undefined) store.delete(oldestKey);
      }
      const expiresAt = ttlMs && ttlMs > 0 ? Date.now() + ttlMs : undefined;
      store.set(key, { value, expiresAt });
    },

    has: (key: K): boolean => {
      const entry = store.get(key);
      if (!entry) return false;
      if (isExpired(entry)) {
        store.delete(key);
        return false;
      }
      return true;
    },

    delete: (key: K): boolean => store.delete(key),

    clear: (): void => store.clear(),

    size: (): number => store.size,

    getOrSet: async (
      key: K,
      factory: () => Promise<V> | V,
      ttlMs?: number
    ): Promise<V> => {
      const existing = store.get(key);
      if (existing && !isExpired(existing)) {
        store.delete(key);
        store.set(key, existing);
        return existing.value;
      }
      if (existing) store.delete(key);
      const value = await factory();
      const expiresAt = (ttlMs ?? defaultTtl) && (ttlMs ?? defaultTtl)! > 0
        ? Date.now() + (ttlMs ?? defaultTtl)!
        : undefined;
      if (store.size >= maxSize) {
        const oldestKey = store.keys().next().value;
        if (oldestKey !== undefined) store.delete(oldestKey);
      }
      store.set(key, { value, expiresAt });
      return value;
    },
  };
};

export const cache = {
  createLRU: createLRUCache,
  createTTL: <K, V>(ttlMs: number, maxSize = 100) =>
    createLRUCache<K, V>({ ttlMs, maxSize }),
};

export type CacheModule = typeof cache;
