/** Reports which Book links in the page and footer are on screen, below the floating header. Returns a stop function. */
export function watchBookLinks(onChange: (onScreen: Element[]) => void) {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('main a[href^="/book"], footer a[href^="/book"]')]
    .filter((a) => /book/i.test(a.textContent ?? ""));
  const headerBottom = Math.ceil(document.querySelector(".park-header")?.getBoundingClientRect().bottom ?? 0);
  const onScreen = new Set<Element>();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
    onChange([...onScreen]);
  }, { rootMargin: `${-headerBottom}px 0px 0px 0px` });
  links.forEach((a) => observer.observe(a));
  return () => observer.disconnect();
}
