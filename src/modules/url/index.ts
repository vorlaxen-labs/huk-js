export type QueryValue = string | number | boolean | null | undefined | Array<string | number | boolean>;

export const url = {
  parseQuery: (input: string): Record<string, string | string[]> => {
    const query = input.includes('?') ? input.slice(input.indexOf('?') + 1) : input;
    const clean = query.startsWith('?') ? query.slice(1) : query;
    const params = new URLSearchParams(clean);
    const result: Record<string, string | string[]> = {};

    for (const [key, value] of params.entries()) {
      if (Object.prototype.hasOwnProperty.call(result, key)) {
        const existing = result[key];
        result[key] = Array.isArray(existing) ? [...existing, value] : [existing, value];
      } else {
        result[key] = value;
      }
    }
    return result;
  },

  stringifyQuery: (params: Record<string, QueryValue>): string => {
    const sp = new URLSearchParams();
    for (const [key, val] of Object.entries(params)) {
      if (val === null || val === undefined) continue;
      if (Array.isArray(val)) {
        for (const item of val) {
          sp.append(key, String(item));
        }
      } else {
        sp.append(key, String(val));
      }
    }
    return sp.toString();
  },

  joinUrl: (...parts: string[]): string => {
    if (parts.length === 0) return '';
    return parts
      .map((part, idx) => {
        if (idx === 0) return part.replace(/\/+$/, '');
        if (idx === parts.length - 1) return part.replace(/^\/+/, '');
        return part.replace(/^\/+|\/+$/g, '');
      })
      .filter(Boolean)
      .join('/');
  },

  addQueryParams: (rawUrl: string, params: Record<string, QueryValue>): string => {
    const [base, hash] = rawUrl.split('#');
    const [path, existingQuery] = base.split('?');
    const sp = new URLSearchParams(existingQuery ?? '');
    for (const [key, val] of Object.entries(params)) {
      if (val === null || val === undefined) continue;
      sp.delete(key);
      if (Array.isArray(val)) {
        for (const item of val) sp.append(key, String(item));
      } else {
        sp.set(key, String(val));
      }
    }
    const qs = sp.toString();
    return `${path}${qs ? `?${qs}` : ''}${hash !== undefined ? `#${hash}` : ''}`;
  },

  removeQueryParams: (rawUrl: string, keys: string[]): string => {
    const [base, hash] = rawUrl.split('#');
    const [path, existingQuery] = base.split('?');
    if (!existingQuery) return rawUrl;
    const sp = new URLSearchParams(existingQuery);
    for (const key of keys) sp.delete(key);
    const qs = sp.toString();
    return `${path}${qs ? `?${qs}` : ''}${hash !== undefined ? `#${hash}` : ''}`;
  },

  isSafeRedirect: (target: string, allowedOrigins: string[] = []): boolean => {
    if (!target || typeof target !== 'string') return false;
    const trimmed = target.trim();
    if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.startsWith('/\\')) {
      return true;
    }
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
      return allowedOrigins.includes(parsed.origin);
    } catch {
      return false;
    }
  },

  isSameOrigin: (urlA: string, urlB: string): boolean => {
    try {
      return new URL(urlA).origin === new URL(urlB).origin;
    } catch {
      return false;
    }
  },
};

export type UrlModule = typeof url;
