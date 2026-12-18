import {
  tr,
  isTCKN,
  isVKN,
  isIBAN,
  formatIBAN,
  normalizePhoneTR,
  formatPhoneTR,
  toUpperTR,
  toLowerTR,
  toTitleCaseTR,
  sortTR,
  numberToWordsTR,
} from '../../../../src/modules/locales/tr-TR';

describe('tr module', () => {
  test('isTCKN validates Turkish ID numbers accurately', () => {
    expect(tr.isTCKN('10000000146')).toBe(true);
    expect(tr.isTCKN('01234567890')).toBe(false);
    expect(tr.isTCKN('10000000147')).toBe(false);
    expect(tr.isTCKN('12345')).toBe(false);
  });

  test('isVKN validates Turkish tax numbers', () => {
    expect(tr.isVKN('1234567890')).toBe(true);
    expect(tr.isVKN('1234567891')).toBe(false);
    expect(tr.isVKN('123')).toBe(false);
  });

  test('isIBAN and formatIBAN handle Turkish IBANs', () => {
    const valid = 'TR330006100519786457841326';
    expect(tr.isIBAN(valid)).toBe(true);
    expect(tr.isIBAN('TR33 0006 1005 1978 6457 8413 26')).toBe(true);
    expect(tr.isIBAN('TR000006100519786457841326')).toBe(false);
    expect(tr.formatIBAN(valid)).toBe('TR33 0006 1005 1978 6457 8413 26');
  });

  test('normalizePhoneTR and formatPhoneTR', () => {
    expect(tr.normalizePhoneTR('0532 123 45 67')).toBe('+905321234567');
    expect(tr.normalizePhoneTR('905321234567')).toBe('+905321234567');
    expect(tr.normalizePhoneTR('5321234567')).toBe('+905321234567');
    expect(tr.normalizePhoneTR('12345')).toBeNull();
    expect(tr.formatPhoneTR('5321234567')).toBe('0 (532) 123 45 67');
  });

  test('Turkish case transforms and sorting', () => {
    expect(tr.toUpperTR('istanbul')).toBe('İSTANBUL');
    expect(tr.toLowerTR('İSTANBUL')).toBe('istanbul');
    expect(tr.toTitleCaseTR('ısparta izmir')).toBe('Isparta İzmir');
    expect(tr.sortTR(['çay', 'badem', 'ağaç', 'ığdır'])).toEqual(['ağaç', 'badem', 'çay', 'ığdır']);
  });

  test('numberToWordsTR converts numbers and currency', () => {
    expect(tr.numberToWordsTR(0)).toBe('sıfır');
    expect(tr.numberToWordsTR(1250)).toBe('bin iki yüz elli');
    expect(tr.numberToWordsTR(1250.5, { currency: true })).toBe('bin iki yüz elli lira elli kuruş');
    expect(tr.numberToWordsTR(-42)).toBe('eksi kırk iki');
    expect(tr.numberToWordsTR(Number.NaN)).toBe('');
    expect(tr.numberToWordsTR(Number.POSITIVE_INFINITY)).toBe('');
  });

  test('named exports match tr object methods and edge cases', () => {
    expect(isTCKN('10000000146')).toBe(true);
    expect(isVKN('1234567890')).toBe(true);
    expect(isIBAN('TR330006100519786457841326')).toBe(true);
    expect(formatIBAN('tr330006100519786457841326')).toBe('TR33 0006 1005 1978 6457 8413 26');
    expect(normalizePhoneTR('5321234567')).toBe('+905321234567');
    expect(formatPhoneTR('invalid')).toBe('invalid');
    expect(toUpperTR('i')).toBe('İ');
    expect(toLowerTR('I')).toBe('ı');
    expect(toTitleCaseTR('  istanbul   izmir ')).toBe('İstanbul İzmir');
    expect(sortTR(['a', 'z'], 'desc')).toEqual(['z', 'a']);
    expect(numberToWordsTR(1000000)).toBe('bir milyon');
  });
});
