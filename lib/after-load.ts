/**
 * Runs something once the page has loaded and the browser has nothing else to do, so that it never slows down the first
 * picture. Returns how to cancel it.
 */
export function afterLoad(run: () => void) {
  let cancelled = false;
  const go = () => {
    if (!cancelled) run();
  };
  const wait = () => {
    if ("requestIdleCallback" in window) window.requestIdleCallback(go, { timeout: 3000 });
    else setTimeout(go, 200); // Safari
  };
  if (document.readyState === "complete") wait();
  else window.addEventListener("load", wait, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener("load", wait);
  };
}
