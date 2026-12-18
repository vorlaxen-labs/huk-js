import { TURKISH_CHAR_MAP } from '../../constants';

export class StringTransform {
  public static slugify(str: string): string {
    let result = str;

    Object.keys(TURKISH_CHAR_MAP).forEach((key) => {
      result = result.replace(new RegExp(key, 'g'), TURKISH_CHAR_MAP[key]);
    });

    return result
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  public static truncate(str: string, length: number = 30, suffix: string = '...'): string {
    return str.length <= length ? str : str.substring(0, length).trim() + suffix;
  }

  public static toPascalCase(str: string): string {
    return (str.match(/[a-zA-Z0-9]+/g) || [])
      .map(w => w.charAt(0).toUpperCase() + w.substring(1).toLowerCase())
      .join('');
  }

  public static toCamelCase(str: string): string {
    const pascal = this.toPascalCase(str);
    return pascal.charAt(0).toLowerCase() + pascal.slice(1);
  }

  public static toTitleCase(str: string): string {
    return str
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  public static toSentenceCase(str: string): string {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  public static removeWhitespace(str: string): string {
    return str.replace(/\s+/g, '');
  }

  public static truncateWords(str: string, limit: number = 20, suffix: string = '...'): string {
    if (str.length <= limit) return str;
    const sub = str.substring(0, limit);
    return sub.substring(0, Math.min(sub.length, sub.lastIndexOf(' '))) + suffix;
  }

  public static removeNumbers(str: string): string {
    return str.replace(/[0-9]/g, '');
  }

  public static reverse(str: string): string {
    return str.split('').reverse().join('');
  }

  public static interpolate = (template: string, values: Record<string, any>) => {
    return template.replace(/{(\w+)}/g, (_, key) => values[key] ?? `{${key}}`);
  };

  public static toKebabCase(str: string): string {
    return str
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
      .replace(/[\s_]+/g, '-')
      .toLowerCase()
      .replace(/^-+|-+$/g, '');
  }

  public static toSnakeCase(str: string): string {
    return str
      .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
      .replace(/[\s-]+/g, '_')
      .toLowerCase()
      .replace(/^_+|_+$/g, '');
  }

  public static initials(str: string, maxLength: number = 2): string {
    return str
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, maxLength)
      .map((w) => w.charAt(0).toUpperCase())
      .join('');
  }

  public static levenshtein(a: string, b: string): number {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      let prev = dp[0];
      dp[0] = i;
      for (let j = 1; j <= n; j++) {
        const temp = dp[j];
        dp[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1]);
        prev = temp;
      }
    }
    return dp[n];
  }
}