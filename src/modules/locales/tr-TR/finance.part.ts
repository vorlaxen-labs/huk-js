export const isIBAN = (iban: string): boolean => {
  const clean = iban.replace(/\s+/g, '').toUpperCase();
  if (!/^TR\d{24}$/.test(clean)) return false;
  const rearranged = clean.slice(4) + clean.slice(0, 4);
  const numeric = rearranged.replace(/[A-Z]/g, (ch) => String(ch.charCodeAt(0) - 55));
  let remainder = 0;
  for (let i = 0; i < numeric.length; i++) {
    remainder = (remainder * 10 + Number(numeric[i])) % 97;
  }
  return remainder === 1;
};

export const formatIBAN = (iban: string): string =>
  iban.replace(/\s+/g, '').toUpperCase().replace(/(.{4})/g, '$1 ').trim();
