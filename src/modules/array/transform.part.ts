export const arrayTransform = {
  compact: <T>(arr: T[]): T[] => arr.filter(Boolean),

  unique: <T>(arr: T[]): T[] => Array.from(new Set(arr)),

  uniqueBy: <T, K>(arr: T[], fn: (item: T) => K): T[] => {
    const seen = new Set<K>();
    const result: T[] = [];
    for (const item of arr) {
      const key = fn(item);
      if (!seen.has(key)) {
        seen.add(key);
        result.push(item);
      }
    }
    return result;
  },

  flatten: <T>(arr: any[]): T[] => arr.flat(Infinity),

  chunk: <T>(arr: T[], size: number): T[][] => {
    if (size <= 0 || !Number.isFinite(size)) return [];
    const result: T[][] = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  },

  shuffle: <T>(arr: T[]): T[] => {
    const newArr = [...arr];
    for (let i = newArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
  },

  sortBy: <T>(arr: T[], fn: (item: T) => number | string, order: 'asc' | 'desc' = 'asc'): T[] => {
    const dir = order === 'asc' ? 1 : -1;
    return [...arr].sort((a, b) => {
      const va = fn(a);
      const vb = fn(b);
      if (va < vb) return -1 * dir;
      if (va > vb) return 1 * dir;
      return 0;
    });
  },
};
