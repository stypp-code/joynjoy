import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";

// The staff panel is a design mock-up with sample data, for local preview only (`next dev`).
// Its files end in .dev.tsx, so production builds leave /admin out (see next.config.ts);
// the notFound() below is a second lock in case that setting is ever removed.
export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === "production") notFound();
  return children;
}
