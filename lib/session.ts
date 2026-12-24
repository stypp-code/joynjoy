import { useSyncExternalStore } from "react";

// The customer's login session: one token, kept for this browser tab only and gone when the tab closes.
// It is never put in an address, a message or a log. The backend ends it after a day, after a password reset,
// and when the customer logs in somewhere else.
const key = "joynjoyy-session";
const listeners = new Set<() => void>();
let memory = ""; // for browsers that block storage

function read() {
  try {
    return sessionStorage.getItem(key) ?? "";
  } catch {
    return memory;
  }
}

function write(token: string) {
  memory = token;
  try {
    if (token) sessionStorage.setItem(key, token);
    else sessionStorage.removeItem(key);
  } catch {}
  listeners.forEach((listener) => listener());
}

export const startSession = (token: string) => write(token);

/** Ends the given session, but never a newer one that has replaced it. */
export function endSession(token: string) {
  if (read() === token) write("");
}

function listen(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** The token, "" when logged out, or null while the page is still starting. */
export const useSession = () => useSyncExternalStore<string | null>(listen, read, () => null);
