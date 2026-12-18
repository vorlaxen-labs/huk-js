export type Deferred<T> = {
  promise: Promise<T>;
  resolve: (value: T | PromiseLike<T>) => void;
  reject: (reason?: unknown) => void;
};

export const asyncUtils = {
  pool: async <T, R>(
    items: T[],
    concurrency: number,
    worker: (item: T, index: number) => Promise<R>
  ): Promise<R[]> => {
    const limit = Math.max(1, Math.floor(concurrency));
    const results: R[] = new Array(items.length);
    let nextIndex = 0;

    const runWorker = async () => {
      while (nextIndex < items.length) {
        const current = nextIndex++;
        results[current] = await worker(items[current], current);
      }
    };

    const workers = Array.from({ length: Math.min(limit, items.length) }, () => runWorker());
    await Promise.all(workers);
    return results;
  },

  withTimeout: async <T>(
    promise: Promise<T>,
    ms: number,
    message: string = `Operation timed out after ${ms}ms`
  ): Promise<T> => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutId = setTimeout(() => reject(new Error(message)), ms);
    });
    try {
      return await Promise.race([promise, timeoutPromise]);
    } finally {
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    }
  },

  poll: async <T>(
    fn: () => Promise<T> | T,
    predicate: (value: T) => boolean,
    options: { intervalMs?: number; timeoutMs?: number } = {}
  ): Promise<T> => {
    const intervalMs = options.intervalMs ?? 100;
    const timeoutMs = options.timeoutMs ?? 5000;
    const start = Date.now();

    while (true) {
      const value = await fn();
      if (predicate(value)) return value;
      if (Date.now() - start >= timeoutMs) {
        throw new Error(`Polling timed out after ${timeoutMs}ms`);
      }
      await new Promise((r) => setTimeout(r, intervalMs));
    }
  },

  deferred: <T>(): Deferred<T> => {
    let resolve!: (value: T | PromiseLike<T>) => void;
    let reject!: (reason?: unknown) => void;
    const promise = new Promise<T>((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  },
};

export type AsyncModule = typeof asyncUtils;
