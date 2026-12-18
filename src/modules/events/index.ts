export type EventMap = Record<string, any>;
export type EventHandler<T = any> = (payload: T) => void;

export const createEmitter = <Events extends EventMap = Record<string, any>>() => {
  const listeners = new Map<keyof Events, Set<EventHandler<any>>>();

  const on = <K extends keyof Events>(event: K, handler: EventHandler<Events[K]>): (() => void) => {
    let set = listeners.get(event);
    if (!set) {
      set = new Set();
      listeners.set(event, set);
    }
    set.add(handler);
    return () => off(event, handler);
  };

  const off = <K extends keyof Events>(event: K, handler: EventHandler<Events[K]>): void => {
    const set = listeners.get(event);
    if (!set) return;
    set.delete(handler);
    if (set.size === 0) listeners.delete(event);
  };

  const once = <K extends keyof Events>(event: K, handler: EventHandler<Events[K]>): (() => void) => {
    const wrapper: EventHandler<Events[K]> = (payload) => {
      off(event, wrapper);
      handler(payload);
    };
    return on(event, wrapper);
  };

  const emit = <K extends keyof Events>(
    event: K,
    ...args: Events[K] extends void ? [] : [payload: Events[K]]
  ): void => {
    const set = listeners.get(event);
    if (!set) return;
    for (const handler of Array.from(set)) {
      handler(args[0] as Events[K]);
    }
  };

  const clear = (event?: keyof Events): void => {
    if (event !== undefined) listeners.delete(event);
    else listeners.clear();
  };

  return { on, off, once, emit, clear };
};

export const events = {
  create: createEmitter,
};

export type EventsModule = typeof events;
