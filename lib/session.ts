import { tabStore } from "./tab-store";

// The customer's login session: one token, kept for this browser tab only. It is never put in an address, a
// message or a log. The backend ends it after a day, after a password reset, and when the customer logs in
// somewhere else.
const store = tabStore("joynjoyy-session");
const google = tabStore("joynjoyy-google");

/** `withGoogle`: Google has proven the email address, so the backend lists every booking made with it. */
export function startSession(token: string, withGoogle = false) {
  google.write(withGoogle ? "yes" : "");
  store.write(token);
}

/** Ends the given session, but never a newer one that has replaced it. */
export function endSession(token: string) {
  if (store.read() === token) store.write("");
}

/** The token, "" when logged out, or null while the page is still starting. */
export const useSession = store.useValue;
export const useIsGoogleSession = () => google.useValue() === "yes";
