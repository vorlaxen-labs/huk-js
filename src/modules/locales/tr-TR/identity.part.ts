export const isTCKN = (value: string): boolean => {
  if (!/^[1-9]\d{10}$/.test(value)) return false;
  const digits = value.split('').map(Number);
  const oddSum = digits[0] + digits[2] + digits[4] + digits[6] + digits[8];
  const evenSum = digits[1] + digits[3] + digits[5] + digits[7];
  const d10 = ((oddSum * 7 - evenSum) % 10 + 10) % 10;
  if (digits[9] !== d10) return false;
  const sum10 = digits.slice(0, 10).reduce((a, b) => a + b, 0);
  return digits[10] === sum10 % 10;
};

export const isVKN = (value: string): boolean => {
  if (!/^\d{10}$/.test(value)) return false;
  const digits = value.split('').map(Number);
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    const tmp = (digits[i] + (9 - i)) % 10;
    const pow = (tmp * Math.pow(2, 9 - i)) % 9;
    sum += tmp !== 0 && pow === 0 ? 9 : pow;
  }
  const check = (10 - (sum % 10)) % 10;
  return digits[9] === check;
};
