import type { Metadata } from "next";
import { ParkCalendar } from "@/components/admin/ParkCalendar";

export const metadata: Metadata = { title: "Staff: Park calendar", description: "Joy n Joyy staff panel, Park calendar. Preview with sample data." };

export default function Page() {
  return <ParkCalendar />;
}
