export type PaginateResult<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
};

export const arrayUtils = {
  first: <T>(arr: T[]): T | undefined => arr[0],

  last: <T>(arr: T[]): T | undefined => arr[arr.length - 1],

  sample: <T>(arr: T[]): T | undefined => {
    if (arr.length === 0) return undefined;
    return arr[Math.floor(Math.random() * arr.length)];
  },

  groupBy: <T, K extends string | number | symbol>(arr: T[], fn: (item: T) => K) => {
    return arr.reduce((acc, item) => {
      const key = fn(item);
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    }, {} as Record<K, T[]>);
  },

  keyBy: <T, K extends string | number | symbol>(arr: T[], fn: (item: T) => K): Record<K, T> => {
    return arr.reduce((acc, item) => {
      acc[fn(item)] = item;
      return acc;
    }, {} as Record<K, T>);
  },

  partition: <T>(arr: T[], predicate: (item: T) => boolean): [T[], T[]] => {
    const truthy: T[] = [];
    const falsy: T[] = [];
    for (const item of arr) {
      (predicate(item) ? truthy : falsy).push(item);
    }
    return [truthy, falsy];
  },

  difference: <T>(arr: T[], other: T[]): T[] => {
    const otherSet = new Set(other);
    return arr.filter((item) => !otherSet.has(item));
  },

  intersection: <T>(arr: T[], other: T[]): T[] => {
    const otherSet = new Set(other);
    return Array.from(new Set(arr.filter((item) => otherSet.has(item))));
  },

  paginate: <T>(arr: T[], page = 1, pageSize = 10): PaginateResult<T> => {
    const safePageSize = Math.max(1, Math.floor(pageSize));
    const total = arr.length;
    const totalPages = Math.max(1, Math.ceil(total / safePageSize));
    const safePage = Math.min(Math.max(1, Math.floor(page)), totalPages);
    const start = (safePage - 1) * safePageSize;
    return {
      items: arr.slice(start, start + safePageSize),
      page: safePage,
      pageSize: safePageSize,
      total,
      totalPages,
      hasNext: safePage < totalPages,
      hasPrev: safePage > 1,
    };
  },
};
