/**
 * Keeps a flag on <html> in step with what is on screen, and returns a stop function. It reads again on every scroll,
 * before the page is drawn, so a sudden jump never shows the old state. The observer covers moves without a scroll,
 * such as a photo that loads or an answer that opens.
 */
export function keepFlag(name: string, read: () => string, watched: Element[], rootMargin: string) {
  const flags = document.documentElement.dataset;
  const update = () => {
    const now = read();
    if (flags[name] !== now) flags[name] = now;
  };
  update();
  const observer = new IntersectionObserver(update, { rootMargin });
  watched.forEach((element) => observer.observe(element));
  window.addEventListener("scroll", update, { passive: true });
  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", update);
  };
}

/** The Book links in the page and footer, and which of them are on screen now, below the floating header. */
export function findBookLinks() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('main a[href^="/book"], footer a[href^="/book"]')]
    .filter((a) => /book/i.test(a.textContent ?? ""));
  const headerBottom = Math.ceil(document.querySelector(".park-header")?.getBoundingClientRect().bottom ?? 0);
  const onScreen = () => links.filter((a) => {
    const { top, right, bottom, left, width } = a.getBoundingClientRect();
    return width > 0 && bottom >= headerBottom && top <= window.innerHeight && right >= 0 && left <= window.innerWidth;
  });
  return { links, onScreen, rootMargin: `${-headerBottom}px 0px 0px 0px` };
}

/**
 * Keeps data-page-book on <html> right until the returned function is called. It gets the two functions above as
 * arguments, because the page's first script receives all three as text (components/OneBookButton.tsx). So none of them
 * may use anything else from this file.
 */
export function watchPage(find: typeof findBookLinks, keep: typeof keepFlag) {
  let stop = () => {};
  const start = () => {
    stop();
    const book = find();
    stop = keep("pageBook", () => {
      const onScreen = book.onScreen();
      return onScreen.some((a) => a.closest("main")) ? "page" : onScreen.length ? "footer" : "none";
    }, book.links, book.rootMargin);
  };
  start();
  window.addEventListener("resize", start);
  return () => {
    window.removeEventListener("resize", start);
    stop();
  };
}
