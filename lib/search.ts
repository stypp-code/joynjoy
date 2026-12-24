/**
 * Search engines are kept out of every page until SEARCH_ENGINES is exactly "on" when the site is built. That one
 * setting opens both the pages (app/layout.tsx) and robots.txt (app/robots.ts). A Vercel preview build stays closed
 * even with the setting on. Account, login and payment pages stay out of search either way (privateRobots).
 */
export const openToSearch = process.env.SEARCH_ENGINES === "on" && process.env.VERCEL_ENV !== "preview";
