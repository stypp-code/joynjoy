"use client";

export default function GlobalError() {
  return (
    <html lang="en-IN">
      <head>
        <title>Page unavailable | Joy n Joyy Water Park</title>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body style={{ margin: 0, background: "#f0faff", color: "#092e4f", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ maxWidth: "36rem", margin: "12vh auto", padding: "1.5rem" }}>
          <h1>Page unavailable</h1>
          <p>Reload this page to try again.</p>
          <button type="button" onClick={() => window.location.reload()}
            style={{ minHeight: 48, padding: ".6rem 1.5rem", border: 0, borderRadius: 32, background: "#092e4f", color: "white", font: "inherit" }}>
            Reload page
          </button>
        </main>
      </body>
    </html>
  );
}
