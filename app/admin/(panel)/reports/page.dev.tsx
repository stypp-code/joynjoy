import type { Metadata } from "next";
import { Reports } from "@/components/admin/Reports";

export const metadata: Metadata = { title: "Staff: Reports", description: "Joy n Joyy staff panel, Reports. Preview with sample data." };

export default function Page() {
  return <Reports />;
}
