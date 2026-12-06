import type { Metadata } from "next";
import { Banners } from "@/components/admin/Banners";

export const metadata: Metadata = { title: "Staff: Banners", description: "Joy n Joyy staff panel, Banners. Preview with sample data." };

export default function Page() {
  return <Banners />;
}
