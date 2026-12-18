import { asyncUtils } from '../../../../src/modules/async';

describe('async module', () => {
  test('pool limits concurrency and preserves order', async () => {
    let active = 0;
    let maxActive = 0;
    const out = await asyncUtils.pool([1, 2, 3, 4, 5], 2, async (n) => {
      active++;
      maxActive = Math.max(maxActive, active);
      await new Promise((r) => setTimeout(r, 10));
      active--;
      return n * 10;
    });
    expect(maxActive).toBeLessThanOrEqual(2);
    expect(out).toEqual([10, 20, 30, 40, 50]);
  });

  test('withTimeout rejects when slow and resolves when fast', async () => {
    await expect(asyncUtils.withTimeout(Promise.resolve('ok'), 50)).resolves.toBe('ok');
    await expect(
      asyncUtils.withTimeout(new Promise((r) => setTimeout(() => r('late'), 100)), 10, 'Too slow')
    ).rejects.toThrow('Too slow');
  });

  test('poll resolves when predicate is satisfied', async () => {
    let count = 0;
    const val = await asyncUtils.poll(
      () => ++count,
      (v) => v >= 3,
      { intervalMs: 5, timeoutMs: 500 }
    );
    expect(val).toBe(3);
  });

  test('deferred resolves externally', async () => {
    const d = asyncUtils.deferred<string>();
    d.resolve('done');
    await expect(d.promise).resolves.toBe('done');
  });
});
