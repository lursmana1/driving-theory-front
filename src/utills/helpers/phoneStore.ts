/**
 * Something small that the phone keeps (localStorage) and several screens show. `parse` gets what was stored, or null,
 * and must survive anything broken in it.
 */
export function createPhoneStore<T>(
  key: string,
  parse: (raw: string | null) => T,
) {
  /** In memory first: the screens keep working when the phone refuses to store anything. */
  let kept: { value: T } | null = null;
  const listeners = new Set<() => void>();

  const read = (): T => {
    if (kept) return kept.value;
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(key);
    } catch {
      // Storage is blocked: start from the beginning.
    }
    kept = { value: parse(raw) };
    return kept.value;
  };

  const save = (value: T) => {
    kept = { value };
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage is full or blocked: it lasts until the app is closed.
    }
    listeners.forEach((notify) => notify());
  };

  const subscribe = (onChange: () => void) => {
    listeners.add(onChange);
    return () => {
      listeners.delete(onChange);
    };
  };

  return { read, save, subscribe };
}
