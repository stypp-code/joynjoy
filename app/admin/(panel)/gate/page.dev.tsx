import type { Metadata } from "next";
import { Gate } from "@/components/admin/Gate";

export const metadata: Metadata = { title: "Staff: Gate check-in", description: "Joy n Joyy staff panel, Gate check-in. Preview with sample data." };

export default function Page() {
  return <Gate />;
}
