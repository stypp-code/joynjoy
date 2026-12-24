import { useSyncExternalStore } from "react";

/** One text value that is kept for this browser tab only and is gone when the tab closes. */
export function tabStore(key: string) {
  const listeners = new Set<() => void>();
  let memory = ""; // for browsers that block storage
  const read = () => {
    try {
      return sessionStorage.getItem(key) ?? "";
    } catch {
      return memory;
    }
  };
  const listen = (listener: () => void) => {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  };
  return {
    read,
    write(value: string) {
      memory = value;
      try {
        if (value) sessionStorage.setItem(key, value);
        else sessionStorage.removeItem(key);
      } catch {}
      listeners.forEach((listener) => listener());
    },
    /** The value, "" when there is none, or null while the page is still starting. */
    useValue: () => useSyncExternalStore<string | null>(listen, read, () => null),
  };
}
