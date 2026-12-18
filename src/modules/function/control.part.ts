export type RetryOptions = {
  attempts?: number;
  delayMs?: number;
  backoff?: number;
  jitter?: boolean;
  signal?: AbortSignal;
};

export class Control {
  public static once<T extends (...args: any[]) => any>(fn: T) {
    let called = false;
    let result: ReturnType<T>;
    return (...args: Parameters<T>): ReturnType<T> => {
      if (!called) {
        called = true;
        result = fn(...args);
      }
      return result;
    };
  }

  public static memoize<T extends (...args: any[]) => any>(fn: T) {
    const cache = new Map<string, ReturnType<T>>();
    return (...args: Parameters<T>): ReturnType<T> => {
      const key = JSON.stringify(args);
      if (cache.has(key)) return cache.get(key)!;
      const result = fn(...args);
      cache.set(key, result);
      return result;
    };
  }

  public static async retry<T>(
    fn: () => Promise<T>,
    attemptsOrOptions: number | RetryOptions = 3,
    delayMs: number = 300
  ): Promise<T> {
    const opts: RetryOptions =
      typeof attemptsOrOptions === 'number'
        ? { attempts: attemptsOrOptions, delayMs }
        : attemptsOrOptions;

    const maxAttempts = opts.attempts ?? 3;
    const baseDelay = opts.delayMs ?? 300;
    const backoff = opts.backoff ?? 1;
    const jitter = opts.jitter ?? false;
    const signal = opts.signal;

    for (let i = 0; i < maxAttempts; i++) {
      if (signal?.aborted) {
        throw signal.reason ?? new Error('Aborted');
      }
      try {
        return await fn();
      } catch (e) {
        if (i === maxAttempts - 1) throw e;
        let wait = baseDelay * Math.pow(backoff, i);
        if (jitter) {
          wait = Math.round(wait * (0.5 + Math.random() * 0.5));
        }
        await new Promise((resolve, reject) => {
          const id = setTimeout(resolve, wait);
          signal?.addEventListener(
            'abort',
            () => {
              clearTimeout(id);
              reject(signal.reason ?? new Error('Aborted'));
            },
            { once: true }
          );
        });
      }
    }
    throw new Error('HuK fn.retry: unreachable');
  }
}
