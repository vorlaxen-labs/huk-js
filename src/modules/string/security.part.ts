import { randomBytes } from 'crypto';

export class StringSecurity {
  /**
   * @description Masks sensitive data. e.g. "4444********1111"
   */
  public static mask(str: string, options?: { visibleStart?: number; visibleEnd?: number; char?: string }): string {
    const { visibleStart = 0, visibleEnd = 4, char = '*' } = options || {};
    const startCount = Math.max(0, visibleStart);
    const endCount = Math.max(0, visibleEnd);
    if (str.length <= startCount + endCount) return str;

    const start = str.slice(0, startCount);
    // slice(-0) is slice(0), which would leak the whole string when nothing should stay visible.
    const end = endCount === 0 ? '' : str.slice(-endCount);
    const middle = char.repeat(str.length - (startCount + endCount));
    return `${start}${middle}${end}`;
  }

  /**
   * @description Cryptographically secure random string.
   */
  public static secureRandom(length: number = 16): string {
    return randomBytes(Math.ceil(length / 2))
      .toString('hex')
      .slice(0, length);
  }

  /**
   * @description Simple escape for HTML to prevent XSS.
   */
  public static escapeHtml(str: string): string {
    const tagsToReplace: Record<string, string> = {
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    };
    return str.replace(/[&<>"']/g, (tag) => tagsToReplace[tag] || tag);
  }

  public static unescapeHtml(str: string): string {
    const entities: Record<string, string> = {
      '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&#x27;': "'"
    };
    return str.replace(/&(amp|lt|gt|quot|#39|#x27);/g, (m) => entities[m] || m);
  }

  public static stripHtml(str: string): string {
    return str.replace(/<[^>]*>/g, '');
  }
}