export const toUpperTR = (str: string): string => str.toLocaleUpperCase('tr-TR');

export const toLowerTR = (str: string): string => str.toLocaleLowerCase('tr-TR');

export const toTitleCaseTR = (str: string): string =>
  str
    .toLocaleLowerCase('tr-TR')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toLocaleUpperCase('tr-TR') + w.slice(1))
    .join(' ');

export const sortTR = (arr: string[], order: 'asc' | 'desc' = 'asc'): string[] => {
  const collator = new Intl.Collator('tr-TR', { sensitivity: 'base' });
  const dir = order === 'asc' ? 1 : -1;
  return [...arr].sort((a, b) => collator.compare(a, b) * dir);
};
