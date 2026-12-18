export type CancellableFn<T extends (...args: any[]) => any> = ((
  ...args: Parameters<T>
) => void) & {
  cancel: () => void;
  flush: () => void;
};

export class Timing {
  public static debounce<T extends (...args: any[]) => any>(
    fn: T,
    delay: number
  ): CancellableFn<T> {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let lastArgs: Parameters<T> | undefined;

    const debounced = (...args: Parameters<T>) => {
      lastArgs = args;
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        timeoutId = undefined;
        const argsToCall = lastArgs;
        lastArgs = undefined;
        if (argsToCall) fn(...argsToCall);
      }, delay);
    };

    debounced.cancel = () => {
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
        timeoutId = undefined;
      }
      lastArgs = undefined;
    };

    debounced.flush = () => {
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
        timeoutId = undefined;
        const argsToCall = lastArgs;
        lastArgs = undefined;
        if (argsToCall) fn(...argsToCall);
      }
    };

    return debounced;
  }

  public static throttle<T extends (...args: any[]) => any>(
    fn: T,
    limit: number
  ): CancellableFn<T> {
    let inThrottle = false;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let lastArgs: Parameters<T> | undefined;

    const throttled = (...args: Parameters<T>) => {
      if (!inThrottle) {
        fn(...args);
        inThrottle = true;
        timeoutId = setTimeout(() => {
          inThrottle = false;
          timeoutId = undefined;
        }, limit);
      } else {
        lastArgs = args;
      }
    };

    throttled.cancel = () => {
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
        timeoutId = undefined;
      }
      inThrottle = false;
      lastArgs = undefined;
    };

    throttled.flush = () => {
      if (lastArgs !== undefined) {
        const argsToCall = lastArgs;
        lastArgs = undefined;
        fn(...argsToCall);
      }
    };

    return throttled;
  }

  public static sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
