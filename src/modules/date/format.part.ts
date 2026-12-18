export type DateFormatOptions = {
    locale?: string;
    dateStyle?: "full" | "long" | "medium" | "short";
    timeStyle?: "full" | "long" | "medium" | "short";
    format?: string;
};

export const dateFormat = {
    format: (date: Date, options: DateFormatOptions = {}): string => {
        const { locale = "en-US", dateStyle, timeStyle } = options;
        return new Intl.DateTimeFormat(locale, { dateStyle, timeStyle }).format(date);
    },

    toISODate: (date: Date): string => date.toISOString().split('T')[0],

    relative: (date: Date, locale = "en-US"): string => {
        const now = new Date();
        const diffInSeconds = (date.getTime() - now.getTime()) / 1000;

        const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });

        const absDiff = Math.abs(diffInSeconds);

        if (absDiff < 60) return rtf.format(Math.round(diffInSeconds), 'second');
        if (absDiff < 3600) return rtf.format(Math.round(diffInSeconds / 60), 'minute');
        if (absDiff < 86400) return rtf.format(Math.round(diffInSeconds / 3600), 'hour');
        return rtf.format(Math.round(diffInSeconds / 86400), 'day');
    },

    part: (date: Date, part: Intl.DateTimeFormatPartTypes, locale = "en-US"): string => {
        const formatter = new Intl.DateTimeFormat(locale, { [part]: "long" });
        return formatter.format(date);
    },

    diff: (a: Date | string | number, b: Date | string | number, unit: 'ms' | 'seconds' | 'minutes' | 'hours' | 'days' = 'ms'): number => {
        const da = new Date(a);
        const db = new Date(b);
        if (Number.isNaN(da.getTime()) || Number.isNaN(db.getTime())) return NaN;
        const ms = da.getTime() - db.getTime();
        switch (unit) {
            case 'seconds': return Math.trunc(ms / 1000);
            case 'minutes': return Math.trunc(ms / 60_000);
            case 'hours':   return Math.trunc(ms / 3_600_000);
            case 'days':    return Math.trunc(ms / 86_400_000);
            default:        return ms;
        }
    },

    formatDuration: (ms: number): string => {
        if (!Number.isFinite(ms) || ms < 0) return '0s';
        const totalSec = Math.floor(ms / 1000);
        const d = Math.floor(totalSec / 86400);
        const h = Math.floor((totalSec % 86400) / 3600);
        const m = Math.floor((totalSec % 3600) / 60);
        const s = totalSec % 60;
        const parts: string[] = [];
        if (d) parts.push(`${d}d`);
        if (h) parts.push(`${h}h`);
        if (m) parts.push(`${m}m`);
        if (s || parts.length === 0) parts.push(`${s}s`);
        return parts.join(' ');
    }
};