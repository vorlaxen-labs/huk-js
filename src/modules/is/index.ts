export const is = {
  string: (val: unknown): val is string => typeof val === 'string',
  number: (val: unknown): val is number => typeof val === 'number' && !Number.isNaN(val),
  boolean: (val: unknown): val is boolean => typeof val === 'boolean',
  fn: (val: unknown): val is (...args: any[]) => any => typeof val === 'function',
  nullish: (val: unknown): val is null | undefined => val === null || val === undefined,

  array: (val: unknown): val is any[] => Array.isArray(val),
  object: (val: unknown): val is Record<string, any> =>
    typeof val === 'object' && val !== null && !Array.isArray(val),
  plainObject: (val: unknown): val is Record<string, any> => {
    if (typeof val !== 'object' || val === null || Array.isArray(val)) return false;
    const proto = Object.getPrototypeOf(val);
    return proto === Object.prototype || proto === null;
  },
  date: (val: unknown): val is Date => val instanceof Date && !Number.isNaN(val.getTime()),
  promise: <T = unknown>(val: unknown): val is Promise<T> =>
    val instanceof Promise ||
    (val !== null &&
      (typeof val === 'object' || typeof val === 'function') &&
      typeof (val as any).then === 'function'),

  url: (val: unknown): boolean => {
    if (typeof val !== 'string' || val.trim() === '') return false;
    try {
      new URL(val);
      return true;
    } catch {
      return false;
    }
  },
  json: (val: unknown): boolean => {
    if (typeof val !== 'string' || val.trim() === '') return false;
    try {
      JSON.parse(val);
      return true;
    } catch {
      return false;
    }
  },

  browser: (): boolean => typeof window !== 'undefined' && typeof document !== 'undefined',
  server: (): boolean => typeof window === 'undefined',

  empty: (val: unknown): boolean => {
    if (val === null || val === undefined) return true;
    if (typeof val === 'string' && val.trim() === '') return true;
    if (Array.isArray(val) && val.length === 0) return true;
    if (val instanceof Map || val instanceof Set) return val.size === 0;
    if (typeof val === 'object' && Object.keys(val as object).length === 0) return true;
    return false;
  },
};

export type IsModule = typeof is;
