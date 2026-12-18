import { string } from '../../src/modules/string';
import { number } from '../../src/modules/number';
import { is } from '../../src/modules/is';

describe('package subpath exports (source)', () => {
  test('string subpath', () => {
    expect(string.slugify('Hello')).toBe('hello');
  });

  test('number subpath', () => {
    expect(number.isNumber(1)).toBe(true);
  });

  test('is subpath', () => {
    expect(is.string('x')).toBe(true);
  });

  test('locales/tr-TR subpath is configured in package.json', () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const pkg = require('../../package.json');
    expect(pkg.exports['./locales/tr-TR']).toEqual({
      types: './dist/modules/locales/tr-TR/index.d.ts',
      import: './dist/modules/locales/tr-TR/index.js',
      require: './dist/modules/locales/tr-TR/index.cjs',
    });
    expect(pkg.typesVersions['*']['locales/tr-TR']).toEqual(['./dist/modules/locales/tr-TR/index.d.ts']);
  });
});
