import type { Metadata } from "next";
import { Bookings } from "@/components/admin/Bookings";

export const metadata: Metadata = { title: "Staff: Bookings", description: "Joy n Joyy staff panel, Bookings. Preview with sample data." };

export default function Page() {
  return <Bookings />;
}
