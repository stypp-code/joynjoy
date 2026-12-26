import Head from "next/head";

/**
 * Shown when the server itself fails. It replaces the page that Next.js would show, and looks like app/global-error.tsx.
 * It uses no other part of the site, because that may be what failed. The button works without JavaScript too.
 */
export default function ServerError() {
  return (
    <div style={{ background: "#f0faff", color: "#092e4f", fontFamily: "system-ui, sans-serif", minHeight: "100vh", overflow: "hidden" }}>
      <Head>
        <title>Page unavailable | Joy n Joyy Water Park</title>
        <meta name="robots" content="noindex, nofollow" />
        <style>{"body{margin:0}"}</style>
      </Head>
      <main style={{ maxWidth: "36rem", margin: "12vh auto", padding: "1.5rem" }}>
        <h1>Page unavailable</h1>
        <p>Reload this page to try again.</p>
        <form onSubmit={(event) => { event.preventDefault(); window.location.reload(); }}>
          <button type="submit" style={{ minHeight: 48, padding: ".6rem 1.5rem", border: 0, borderRadius: 32, background: "#092e4f", color: "white", font: "inherit" }}>
            Reload page
          </button>
        </form>
      </main>
    </div>
  );
}
