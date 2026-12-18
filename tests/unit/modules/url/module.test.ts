import { url } from '../../../../src/modules/url';

describe('url module', () => {
  test('parseQuery & stringifyQuery', () => {
    expect(url.parseQuery('?a=1&b=hello&b=world')).toEqual({ a: '1', b: ['hello', 'world'] });
    expect(url.stringifyQuery({ a: 1, b: ['x', 'y'], c: null })).toBe('a=1&b=x&b=y');
  });

  test('joinUrl', () => {
    expect(url.joinUrl('https://api.example.com/', '/v1/', '/users/1')).toBe('https://api.example.com/v1/users/1');
  });

  test('addQueryParams & removeQueryParams preserve hash', () => {
    const added = url.addQueryParams('https://example.com/p?a=1#top', { b: 2, a: 9 });
    expect(added).toBe('https://example.com/p?b=2&a=9#top');
    expect(url.removeQueryParams(added, ['a'])).toBe('https://example.com/p?b=2#top');
  });

  test('isSafeRedirect prevents open redirects', () => {
    expect(url.isSafeRedirect('/dashboard')).toBe(true);
    expect(url.isSafeRedirect('//evil.com')).toBe(false);
    expect(url.isSafeRedirect('javascript:alert(1)')).toBe(false);
    expect(url.isSafeRedirect('https://evil.com', ['https://app.example.com'])).toBe(false);
    expect(url.isSafeRedirect('https://app.example.com/ok', ['https://app.example.com'])).toBe(true);
  });

  test('isSameOrigin', () => {
    expect(url.isSameOrigin('https://a.com/1', 'https://a.com/2')).toBe(true);
    expect(url.isSameOrigin('https://a.com/1', 'https://b.com/1')).toBe(false);
  });
});
