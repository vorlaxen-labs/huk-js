export type Ok<T> = { ok: true; value: T };
export type Err<E> = { ok: false; error: E };
export type Result<T, E = Error> = Ok<T> | Err<E>;

export const result = {
  ok: <T>(value: T): Ok<T> => ({ ok: true, value }),

  err: <E = Error>(error: E): Err<E> => ({ ok: false, error }),

  isOk: <T, E>(res: Result<T, E>): res is Ok<T> => res.ok === true,

  isErr: <T, E>(res: Result<T, E>): res is Err<E> => res.ok === false,

  tryCatch: <T, E = Error>(fn: () => T): Result<T, E> => {
    try {
      return { ok: true, value: fn() };
    } catch (e) {
      return { ok: false, error: e as E };
    }
  },

  tryCatchAsync: async <T, E = Error>(fn: () => Promise<T>): Promise<Result<T, E>> => {
    try {
      return { ok: true, value: await fn() };
    } catch (e) {
      return { ok: false, error: e as E };
    }
  },

  unwrapOr: <T, E>(res: Result<T, E>, fallback: T): T =>
    res.ok ? res.value : fallback,

  map: <T, U, E>(res: Result<T, E>, fn: (value: T) => U): Result<U, E> =>
    res.ok ? { ok: true, value: fn(res.value) } : res,

  mapErr: <T, E, F>(res: Result<T, E>, fn: (error: E) => F): Result<T, F> =>
    res.ok ? res : { ok: false, error: fn(res.error) },
};

export type ResultModule = typeof result;
