import { tabStore } from "./tab-store";

// The customer's login session: one token, kept for this browser tab only. It is never put in an address, a
// message or a log. The backend ends it after a day, after a password reset, and when the customer logs in
// somewhere else.
const store = tabStore("joynjoyy-session");

export const startSession = (token: string) => store.write(token);

/** Ends the given session, but never a newer one that has replaced it. */
export function endSession(token: string) {
  if (store.read() === token) store.write("");
}

/** The token, "" when logged out, or null while the page is still starting. */
export const useSession = store.useValue;
