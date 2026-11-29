import { useSyncExternalStore } from 'react';

/** Minimal external store, so frame code can read state without re-rendering React. */
export function createStore<T extends object>(initial: T) {
  let state = initial;
  const listeners = new Set<() => void>();

  const get = () => state;
  const set = (patch: Partial<T>) => {
    const changed = (Object.keys(patch) as (keyof T)[]).some((key) => patch[key] !== state[key]);
    if (!changed) return;
    state = { ...state, ...patch };
    listeners.forEach((listener) => listener());
  };
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };
  /** Select a primitive or a stable reference. */
  function use<S>(selector: (value: T) => S): S {
    return useSyncExternalStore(subscribe, () => selector(state));
  }

  return { get, set, subscribe, use };
}
