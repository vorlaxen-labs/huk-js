export const normalizePhoneTR = (phone: string): string | null => {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10 && digits.startsWith('5')) return `+90${digits}`;
  if (digits.length === 11 && digits.startsWith('05')) return `+90${digits.slice(1)}`;
  if (digits.length === 12 && digits.startsWith('905')) return `+${digits}`;
  return null;
};

export const formatPhoneTR = (phone: string): string => {
  const norm = normalizePhoneTR(phone);
  if (!norm) return phone;
  const local = norm.slice(3);
  return `0 (${local.slice(0, 3)}) ${local.slice(3, 6)} ${local.slice(6, 8)} ${local.slice(8, 10)}`;
};
