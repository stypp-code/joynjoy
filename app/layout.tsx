import type { Metadata, Viewport } from "next";
import { Anton, Noto_Sans_Kannada, Nunito_Sans } from "next/font/google";
import { LangProvider } from "@/components/LangProvider";
import { ToastProvider } from "@/components/Toast";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const nunito = Nunito_Sans({
  weight: ["400", "700", "800"],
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
    "Slides, a wave pool and a lazy river on the Sharavati river, 2.5 km from Honnavar. Open all year. Adult Rs 789, child Rs 636.",
  // Preview with placeholders: keep it out of search until the park approves launch.
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  applicationName: "Joy n Joyy Water Park",
};

export const viewport: Viewport = {
  themeColor: "#0a2540",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${anton.variable} ${nunito.variable} ${kannada.variable} antialiased`}>
      <body className="min-h-dvh">
        <LangProvider>
          <ToastProvider>{children}</ToastProvider>
        </LangProvider>
      </body>
    </html>
  );
}
