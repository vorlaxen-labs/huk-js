import { defineConfig } from 'tsup';

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/modules/string/index.ts',
    'src/modules/number/index.ts',
    'src/modules/array/index.ts',
    'src/modules/object/index.ts',
    'src/modules/is/index.ts',
    'src/modules/storage/index.ts',
    'src/modules/crypto/index.ts',
    'src/modules/date/index.ts',
    'src/modules/function/index.ts',
    'src/modules/locales/tr-TR/index.ts',
    'src/modules/url/index.ts',
    'src/modules/result/index.ts',
    'src/modules/async/index.ts',
    'src/modules/cache/index.ts',
    'src/modules/events/index.ts',
    'src/modules/color/index.ts',
  ],
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  minify: true,
  sourcemap: true,
  splitting: false,
});
