export type RgbColor = { r: number; g: number; b: number };
export type HslColor = { h: number; s: number; l: number };

const clampByte = (n: number): number => Math.max(0, Math.min(255, Math.round(n)));

const relativeLuminance = ({ r, g, b }: RgbColor): number => {
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
};

export const color = {
  hexToRgb: (hex: string): RgbColor | null => {
    const clean = hex.trim().replace(/^#/, '');
    const full =
      clean.length === 3
        ? clean.split('').map((c) => c + c).join('')
        : clean;
    if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
    const num = parseInt(full, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
    };
  },

  rgbToHex: (r: number, g: number, b: number): string =>
    `#${[r, g, b].map((v) => clampByte(v).toString(16).padStart(2, '0')).join('')}`,

  hexToHsl: (hex: string): HslColor | null => {
    const rgb = color.hexToRgb(hex);
    if (!rgb) return null;
    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  },

  lighten: (hex: string, amount: number): string => {
    const rgb = color.hexToRgb(hex);
    if (!rgb) return hex;
    const factor = Math.max(0, Math.min(1, amount));
    return color.rgbToHex(
      rgb.r + (255 - rgb.r) * factor,
      rgb.g + (255 - rgb.g) * factor,
      rgb.b + (255 - rgb.b) * factor
    );
  },

  darken: (hex: string, amount: number): string => {
    const rgb = color.hexToRgb(hex);
    if (!rgb) return hex;
    const factor = Math.max(0, Math.min(1, amount));
    return color.rgbToHex(
      rgb.r * (1 - factor),
      rgb.g * (1 - factor),
      rgb.b * (1 - factor)
    );
  },

  contrastRatio: (hex1: string, hex2: string): number => {
    const rgb1 = color.hexToRgb(hex1);
    const rgb2 = color.hexToRgb(hex2);
    if (!rgb1 || !rgb2) return 0;
    const l1 = relativeLuminance(rgb1);
    const l2 = relativeLuminance(rgb2);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
  },

  isAccessible: (hex1: string, hex2: string, level: 'AA' | 'AAA' = 'AA'): boolean => {
    const ratio = color.contrastRatio(hex1, hex2);
    return level === 'AAA' ? ratio >= 7 : ratio >= 4.5;
  },
};

export type ColorModule = typeof color;
