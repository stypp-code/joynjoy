import type { Metadata } from "next";
import { Prices } from "@/components/admin/Prices";

export const metadata: Metadata = { title: "Staff: Ticket prices", description: "Joy n Joyy staff panel, Ticket prices. Preview with sample data." };

export default function Page() {
  return <Prices />;
}
