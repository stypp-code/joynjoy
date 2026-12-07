import type { Metadata } from "next";
import { Settings } from "@/components/admin/Settings";

export const metadata: Metadata = { title: "Staff: Settings", description: "Joy n Joyy staff panel, Settings. Preview with sample data." };

export default function Page() {
  return <Settings />;
}
