const ONES = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
const TENS = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
const SCALES = ['', 'bin', 'milyon', 'milyar', 'trilyon'];

const threeDigitsToWords = (n: number): string => {
  const hundreds = Math.floor(n / 100);
  const tens = Math.floor((n % 100) / 10);
  const ones = n % 10;
  const parts: string[] = [];
  if (hundreds === 1) parts.push('yüz');
  else if (hundreds > 1) parts.push(`${ONES[hundreds]} yüz`);
  if (tens > 0) parts.push(TENS[tens]);
  if (ones > 0) parts.push(ONES[ones]);
  return parts.join(' ');
};

const intToWordsTR = (num: number): string => {
  if (num === 0) return 'sıfır';
  let n = Math.floor(Math.abs(num));
  const groups: string[] = [];
  let scaleIdx = 0;

  while (n > 0) {
    const chunk = n % 1000;
    if (chunk > 0) {
      if (scaleIdx === 1 && chunk === 1) {
        groups.unshift('bin');
      } else {
        const words = threeDigitsToWords(chunk);
        groups.unshift(SCALES[scaleIdx] ? `${words} ${SCALES[scaleIdx]}` : words);
      }
    }
    n = Math.floor(n / 1000);
    scaleIdx++;
  }
  return groups.join(' ').trim();
};

export const numberToWordsTR = (amount: number, options?: { currency?: boolean }): string => {
  if (!Number.isFinite(amount)) return '';
  const isNeg = amount < 0;
  const abs = Math.abs(amount);
  const whole = Math.floor(abs);
  const frac = Math.round((abs - whole) * 100);
  const prefix = isNeg ? 'eksi ' : '';

  if (options?.currency) {
    const lira = `${intToWordsTR(whole)} lira`;
    const kurus = frac > 0 ? ` ${intToWordsTR(frac)} kuruş` : '';
    return `${prefix}${lira}${kurus}`.trim();
  }
  return `${prefix}${intToWordsTR(whole)}`.trim();
};
