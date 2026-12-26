import { Head, Html, Main, NextScript } from "next/document";

/** Only for pages/500.tsx: it says that the page is in English. Every other page is in the app folder. */
export default function Document() {
  return (
    <Html lang="en-IN">
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
