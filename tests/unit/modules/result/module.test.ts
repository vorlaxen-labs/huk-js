import { result } from '../../../../src/modules/result';

describe('result module', () => {
  test('ok, err, isOk, isErr, unwrapOr, map, mapErr', () => {
    const okRes = result.ok(10);
    const errRes = result.err('fail');

    expect(result.isOk(okRes)).toBe(true);
    expect(result.isErr(errRes)).toBe(true);
    expect(result.unwrapOr(okRes, 0)).toBe(10);
    expect(result.unwrapOr(errRes, 0)).toBe(0);
    expect(result.map(okRes, (x) => x * 2)).toEqual({ ok: true, value: 20 });
    expect(result.mapErr(errRes, (e) => e.toUpperCase())).toEqual({ ok: false, error: 'FAIL' });
  });

  test('tryCatch & tryCatchAsync', async () => {
    expect(result.tryCatch(() => JSON.parse('{"a":1}'))).toEqual({ ok: true, value: { a: 1 } });
    expect(result.tryCatch(() => JSON.parse('bad')).ok).toBe(false);

    const asyncOk = await result.tryCatchAsync(async () => 42);
    expect(asyncOk).toEqual({ ok: true, value: 42 });

    const asyncErr = await result.tryCatchAsync(async () => {
      throw new Error('boom');
    });
    expect(asyncErr.ok).toBe(false);
  });
});
