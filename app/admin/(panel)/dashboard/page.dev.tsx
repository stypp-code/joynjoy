import type { Metadata } from "next";
import { Dashboard } from "@/components/admin/Dashboard";

export const metadata: Metadata = { title: "Staff: Dashboard", description: "Joy n Joyy staff panel, Dashboard. Preview with sample data." };

export default function Page() {
  return <Dashboard />;
}
