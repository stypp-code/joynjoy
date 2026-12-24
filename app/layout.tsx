import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { LangProvider } from "@/components/LangProvider";
import { ToastProvider } from "@/components/Toast";
import { SiteHeader } from "@/components/SiteHeader";
import { online } from "@/lib/online";
import { privateRobots } from "@/lib/public-metadata";
import { openToSearch } from "@/lib/search";
import "./globals.css";
import "./park.css";

const montserrat = localFont({ src: "./fonts/montserrat-latin-var.woff2", weight: "100 900", variable: "--font-montserrat", display: "swap" });
const dmSans = localFont({ src: [
  { path: "./fonts/DMSans-Regular.woff2", weight: "400", style: "normal" },
  { path: "./fonts/DMSans-Bold.woff2", weight: "700", style: "normal" },
], variable: "--font-dm", display: "swap", preload: false });
const lilita = localFont({ src: "./fonts/lilita-one-latin.woff2", weight: "400", variable: "--font-lilita", display: "swap" });
const nunito = localFont({ src: "./fonts/nunito-sans-latin.woff2", weight: "200 1000", variable: "--font-nunito", display: "swap", preload: false });
const kannada = localFont({ src: "./fonts/noto-sans-kannada.woff2", weight: "700", variable: "--font-kannada-src", display: "swap", preload: false });

export const metadata: Metadata = {
  title: {
    default: "Joy n Joyy Water Park, Honnavar | North Kanara's first water park",
    template: "%s | Joy n Joyy Water Park",
  },
  description:
    "Slides, a wave pool and a lazy river on the Sharavati river, 2.5 km from Honnavar. Open all year." + (online ? "" : " Adult ₹789, child ₹636."),
  // Not indexed until the launch: see lib/search.ts.
  robots: openToSearch ? undefined : privateRobots,
  applicationName: "Joy n Joyy Water Park",
};

export const viewport: Viewport = {
  themeColor: "#092E4F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${montserrat.variable} ${dmSans.variable} ${lilita.variable} ${nunito.variable} ${kannada.variable} antialiased`}>
      <body className="min-h-dvh">
        <LangProvider>
          <ToastProvider>
            <SiteHeader />
            {children}
          </ToastProvider>
        </LangProvider>
      </body>
    </html>
  );
}
