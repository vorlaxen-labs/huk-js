import { cache } from '../../../../src/modules/cache';

describe('cache module', () => {
  test('LRU evicts oldest entry when maxSize exceeded', () => {
    const lru = cache.createLRU<string, number>({ maxSize: 2 });
    lru.set('a', 1);
    lru.set('b', 2);
    expect(lru.get('a')).toBe(1); // 'a' is now most recent
    lru.set('c', 3); // 'b' should be evicted
    expect(lru.get('b')).toBeUndefined();
    expect(lru.get('a')).toBe(1);
    expect(lru.get('c')).toBe(3);
  });

  test('TTL expires entries', async () => {
    const ttl = cache.createTTL<string, string>(20);
    ttl.set('k', 'v');
    expect(ttl.get('k')).toBe('v');
    await new Promise((r) => setTimeout(r, 30));
    expect(ttl.get('k')).toBeUndefined();
  });

  test('getOrSet computes once', async () => {
    const lru = cache.createLRU<string, number>();
    let calls = 0;
    const v1 = await lru.getOrSet('x', () => ++calls);
    const v2 = await lru.getOrSet('x', () => ++calls);
    expect(v1).toBe(1);
    expect(v2).toBe(1);
    expect(calls).toBe(1);
  });
});
