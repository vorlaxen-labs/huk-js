import { isBrowser } from '../../utils/env.util';

export type StorageEngine = 'local' | 'session';

export type StorageOptions = {
  prefix?: string;
  engine?: StorageEngine;
};

export type SetOptions = {
  ttlMs?: number;
};

type StoredEnvelope<T> = {
  v: T;
  exp?: number;
};

export type CookieOptions = {
  maxAge?: number;
  path?: string;
  domain?: string;
  secure?: boolean;
  sameSite?: 'Strict' | 'Lax' | 'None';
};

const getNativeStorage = (engine: StorageEngine): Storage | null => {
  if (!isBrowser()) return null;
  try {
    return engine === 'session' ? window.sessionStorage : window.localStorage;
  } catch {
    return null;
  }
};

export const createStorage = (options: StorageOptions = {}) => {
  const prefix = options.prefix ?? '';
  const engine = options.engine ?? 'local';
  const k = (key: string) => `${prefix}${key}`;

  return {
    set: <T>(key: string, value: T, setOpts?: SetOptions): void => {
      const store = getNativeStorage(engine);
      if (!store) return;
      try {
        const payload: StoredEnvelope<T> | T =
          setOpts?.ttlMs && setOpts.ttlMs > 0
            ? { v: value, exp: Date.now() + setOpts.ttlMs }
            : value;
        store.setItem(k(key), JSON.stringify(payload));
      } catch {
        // Quota, private mode, or serialization failure — fail silently (SSR-safe contract)
      }
    },

    get: <T>(key: string, defaultValue: T | null = null): T | null => {
      const store = getNativeStorage(engine);
      if (!store) return defaultValue;
      try {
        const item = store.getItem(k(key));
        if (item === null) return defaultValue;
        const parsed = JSON.parse(item);
        if (
          parsed !== null &&
          typeof parsed === 'object' &&
          'v' in parsed &&
          'exp' in parsed &&
          typeof parsed.exp === 'number'
        ) {
          if (Date.now() > parsed.exp) {
            store.removeItem(k(key));
            return defaultValue;
          }
          return parsed.v as T;
        }
        return parsed as T;
      } catch {
        return defaultValue;
      }
    },

    remove: (key: string): void => {
      const store = getNativeStorage(engine);
      if (!store) return;
      try {
        store.removeItem(k(key));
      } catch {
        // ignore
      }
    },

    clear: (): void => {
      const store = getNativeStorage(engine);
      if (!store) return;
      try {
        if (!prefix) {
          store.clear();
          return;
        }
        for (let i = store.length - 1; i >= 0; i--) {
          const key = store.key(i);
          if (key && key.startsWith(prefix)) {
            store.removeItem(key);
          }
        }
      } catch {
        // ignore
      }
    },
  };
};

const defaultLocal = createStorage({ engine: 'local' });

export const cookie = {
  parse: (cookieStr?: string): Record<string, string> => {
    const raw =
      cookieStr !== undefined
        ? cookieStr
        : isBrowser()
          ? document.cookie
          : '';
    if (!raw) return {};
    const out: Record<string, string> = {};
    for (const part of raw.split(';')) {
      const idx = part.indexOf('=');
      if (idx === -1) continue;
      const key = decodeURIComponent(part.slice(0, idx).trim());
      const val = decodeURIComponent(part.slice(idx + 1).trim());
      if (key) out[key] = val;
    }
    return out;
  },

  serialize: (name: string, value: string, opts: CookieOptions = {}): string => {
    const parts = [`${encodeURIComponent(name)}=${encodeURIComponent(value)}`];
    if (opts.maxAge !== undefined) parts.push(`Max-Age=${Math.floor(opts.maxAge)}`);
    if (opts.path) parts.push(`Path=${opts.path}`);
    if (opts.domain) parts.push(`Domain=${opts.domain}`);
    if (opts.secure) parts.push('Secure');
    if (opts.sameSite) parts.push(`SameSite=${opts.sameSite}`);
    return parts.join('; ');
  },
};

export const storage = {
  ...defaultLocal,
  session: createStorage({ engine: 'session' }),
  create: createStorage,
  cookie,
};

export type StorageModule = typeof storage;
