import type { Metadata } from "next";
import { Coupons } from "@/components/admin/Coupons";

export const metadata: Metadata = { title: "Staff: Coupons", description: "Joy n Joyy staff panel, Coupons. Preview with sample data." };

export default function Page() {
  return <Coupons />;
}
