import type { Metadata, Viewport } from "next";
import { Lilita_One, Noto_Sans_Kannada, Nunito_Sans } from "next/font/google";
import { LangProvider } from "@/components/LangProvider";
import { ToastProvider } from "@/components/Toast";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const lilita = Lilita_One({ weight: "400", subsets: ["latin"], variable: "--font-lilita", display: "swap" });
// Variable font: one file covers every weight from 400 to 900.
const nunito = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});
const kannada = Noto_Sans_Kannada({
  weight: "700",
  subsets: ["kannada"],
  variable: "--font-kannada-src",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Joy n Joyy Water Park, Honnavar | North Kanara's first water park",
    template: "%s | Joy n Joyy Water Park",
  },
  description:
    "Slides, a wave pool and a lazy river on the Sharavati river, 2.5 km from Honnavar. Open all year. Adult ₹789, child ₹636.",
  // Not indexed yet: search engines are let in once the park approves the launch.
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  applicationName: "Joy n Joyy Water Park",
};

export const viewport: Viewport = {
  themeColor: "#0b1f4d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${lilita.variable} ${nunito.variable} ${kannada.variable} antialiased`}>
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
