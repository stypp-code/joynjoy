import type { Metadata } from "next";
import { SiteChrome } from "@/components/SiteChrome";
import { NotFoundContent } from "@/components/SystemScreens";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist. Find rides, tickets and timings at Joy n Joyy Water Park.",
};

export default function NotFound() {
  return (
    <SiteChrome>
      <NotFoundContent />
    </SiteChrome>
  );
}
