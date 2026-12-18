const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

const isSafeKey = (key: string): boolean => !UNSAFE_KEYS.has(key);

const isPlainObj = (val: unknown): val is Record<string, any> => {
  if (typeof val !== 'object' || val === null || Array.isArray(val)) return false;
  const proto = Object.getPrototypeOf(val);
  return proto === Object.prototype || proto === null;
};

export const objectTransform = {
  clone: <T>(obj: T): T => {
    if (typeof structuredClone === 'function') {
      try {
        return structuredClone(obj);
      } catch {
        // fallback for non-cloneable edge cases
      }
    }
    return JSON.parse(JSON.stringify(obj));
  },

  merge: <T extends Record<string, any>>(target: T, source: Partial<T>): T => {
    const result = { ...target };

    for (const key in source) {
      if (!Object.prototype.hasOwnProperty.call(source, key) || !isSafeKey(key)) continue;
      const sourceValue = source[key];
      const targetValue = result[key];

      if (isPlainObj(sourceValue)) {
        result[key as keyof T] = objectTransform.merge(
          (isPlainObj(targetValue) ? targetValue : {}) as any,
          sourceValue as any
        );
      } else {
        result[key as keyof T] = sourceValue as any;
      }
    }
    return result;
  },

  set: <T extends Record<string, any>>(obj: T, path: string, value: any): T => {
    const keys = path.split('.').filter(Boolean);
    if (keys.length === 0 || keys.some((k) => !isSafeKey(k))) return obj;

    let current: any = obj;
    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];
      if (!isPlainObj(current[key])) {
        current[key] = {};
      }
      current = current[key];
    }
    current[keys[keys.length - 1]] = value;
    return obj;
  },

  stripUndefined: <T extends Record<string, any>>(obj: T): Partial<T> => {
    const result: Record<string, any> = {};
    for (const key of Object.keys(obj)) {
      if (obj[key] !== undefined) {
        result[key] = obj[key];
      }
    }
    return result as Partial<T>;
  },

  flatten: (obj: Record<string, any>, prefix = ''): Record<string, any> => {
    const result: Record<string, any> = {};
    for (const key of Object.keys(obj)) {
      if (!isSafeKey(key)) continue;
      const nextKey = prefix ? `${prefix}.${key}` : key;
      const val = obj[key];
      if (isPlainObj(val) && Object.keys(val).length > 0) {
        Object.assign(result, objectTransform.flatten(val, nextKey));
      } else {
        result[nextKey] = val;
      }
    }
    return result;
  },

  unflatten: (obj: Record<string, any>): Record<string, any> => {
    const result: Record<string, any> = {};
    for (const key of Object.keys(obj)) {
      objectTransform.set(result, key, obj[key]);
    }
    return result;
  },
};
