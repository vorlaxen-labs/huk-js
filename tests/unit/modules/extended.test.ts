import { is } from '../../../src/modules/is';
import { object } from '../../../src/modules/object';
import { array } from '../../../src/modules/array';
import { string } from '../../../src/modules/string';
import { date } from '../../../src/modules/date';
import { fn } from '../../../src/modules/function';
import { crypto } from '../../../src/modules/crypto';
import { storage } from '../../../src/modules/storage';

describe('extended core modules', () => {
  test('is extensions', () => {
    expect(is.plainObject({ a: 1 })).toBe(true);
    expect(is.plainObject(new Date())).toBe(false);
    expect(is.date(new Date())).toBe(true);
    expect(is.date(new Date('invalid'))).toBe(false);
    expect(is.promise(Promise.resolve(1))).toBe(true);
    expect(is.fn(() => {})).toBe(true);
    expect(is.nullish(null)).toBe(true);
    expect(is.nullish(0)).toBe(false);
    expect(is.url('https://vorlaxen.com')).toBe(true);
    expect(is.url('not a url')).toBe(false);
    expect(is.json('{"ok":true}')).toBe(true);
    expect(is.json('{bad}')).toBe(false);
    expect(is.server()).toBe(typeof window === 'undefined');
  });

  test('object extensions & prototype pollution protection', () => {
    const target: Record<string, any> = { a: 1 };
    const malicious = JSON.parse('{"__proto__":{"polluted":true}}');
    object.merge(target, malicious);
    expect(({} as any).polluted).toBeUndefined();

    const obj = { a: { b: 1 }, c: undefined, d: 2 };
    object.set(obj, 'a.x', 42);
    expect(object.get(obj, 'a.x')).toBe(42);
    expect(object.has(obj, 'a.x')).toBe(true);
    expect(object.omit(obj, ['c', 'd'])).toEqual({ a: { b: 1, x: 42 } });
    expect(object.stripUndefined({ a: 1, b: undefined })).toEqual({ a: 1 });
    expect(object.flatten({ a: { b: 1 } })).toEqual({ 'a.b': 1 });
    expect(object.unflatten({ 'a.b': 1 })).toEqual({ a: { b: 1 } });
    expect(object.deepEqual({ a: [1, 2] }, { a: [1, 2] })).toBe(true);
    expect(object.deepEqual({ a: [1, 2] }, { a: [1, 3] })).toBe(false);
  });

  test('array extensions', () => {
    expect(array.chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(array.uniqueBy([{ id: 1 }, { id: 1 }, { id: 2 }], (x) => x.id)).toEqual([{ id: 1 }, { id: 2 }]);
    expect(array.sortBy([{ n: 3 }, { n: 1 }], (x) => x.n)).toEqual([{ n: 1 }, { n: 3 }]);
    expect(array.partition([1, 2, 3, 4], (n) => n % 2 === 0)).toEqual([[2, 4], [1, 3]]);
    expect(array.keyBy([{ id: 'a' }, { id: 'b' }], (x) => x.id)).toEqual({ a: { id: 'a' }, b: { id: 'b' } });
    expect(array.difference([1, 2, 3], [2])).toEqual([1, 3]);
    expect(array.intersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
    expect(array.paginate([1, 2, 3, 4, 5], 2, 2)).toEqual({
      items: [3, 4],
      page: 2,
      pageSize: 2,
      total: 5,
      totalPages: 3,
      hasNext: true,
      hasPrev: true,
    });
  });

  test('string extensions', () => {
    expect(string.toKebabCase('helloWorldTest')).toBe('hello-world-test');
    expect(string.toSnakeCase('helloWorldTest')).toBe('hello_world_test');
    expect(string.initials('Hakan Kaya')).toBe('HK');
    expect(string.levenshtein('kitten', 'sitting')).toBe(3);
    expect(string.unescapeHtml('&lt;b&gt;Hi&lt;/b&gt;')).toBe('<b>Hi</b>');
    expect(string.stripHtml('<p>Hello <b>World</b></p>')).toBe('Hello World');
  });

  test('date extensions', () => {
    const d1 = new Date('2026-01-01T10:00:00Z');
    const d2 = new Date('2026-01-03T10:00:00Z');
    expect(date.diff(d2, d1, 'days')).toBe(2);
    expect(date.formatDuration(90061000)).toBe('1d 1h 1m 1s');
    expect(date.isBetween(new Date('2026-01-02T00:00:00Z'), d1, d2)).toBe(true);
    const end = date.endOf(d1, 'day');
    expect(end.getHours()).toBe(23);
    expect(date.addBusinessDays(new Date('2026-01-02T12:00:00Z'), 1).getDay()).toBe(1); // Fri -> Mon
  });

  test('fn debounce cancel/flush & retry options', async () => {
    let count = 0;
    const debounced = fn.debounce(() => { count++; }, 50);
    debounced();
    debounced.cancel();
    await fn.sleep(70);
    expect(count).toBe(0);

    debounced();
    debounced.flush();
    expect(count).toBe(1);

    let tries = 0;
    const res = await fn.retry(
      async () => {
        tries++;
        if (tries < 2) throw new Error('retry');
        return 'ok';
      },
      { attempts: 3, delayMs: 5, backoff: 2, jitter: true }
    );
    expect(res).toBe('ok');
  });

  test('crypto extensions', async () => {
    const v7 = crypto.uuidV7();
    expect(v7).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(crypto.generateId(12)).toHaveLength(12);

    const b64u = crypto.toBase64Url('hello+world/=');
    expect(b64u).not.toMatch(/[+/=]/);
    expect(crypto.fromBase64Url(b64u)).toBe('hello+world/=');

    const mac = await crypto.hmac('payload', 'secret');
    expect(mac).toMatch(/^[0-9a-f]{64}$/);
    expect(crypto.constantTimeEqual('abc', 'abc')).toBe(true);
    expect(crypto.constantTimeEqual('abc', 'abd')).toBe(false);
    expect(crypto.constantTimeEqual('abc', 'ab')).toBe(false);
  });

  test('storage cookie parse & serialize (SSR-safe)', () => {
    const serialized = storage.cookie.serialize('token', 'a b', {
      maxAge: 3600,
      path: '/',
      httpOnly: undefined,
      secure: true,
      sameSite: 'Lax',
    } as any);
    expect(serialized).toContain('token=a%20b');
    expect(serialized).toContain('Max-Age=3600');
    expect(serialized).toContain('Secure');
    expect(storage.cookie.parse('token=a%20b; theme=dark')).toEqual({
      token: 'a b',
      theme: 'dark',
    });
  });
});
