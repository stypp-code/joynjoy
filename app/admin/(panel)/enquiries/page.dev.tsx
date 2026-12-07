import type { Metadata } from "next";
import { Enquiries } from "@/components/admin/Enquiries";

export const metadata: Metadata = { title: "Staff: Enquiries", description: "Joy n Joyy staff panel, Enquiries. Preview with sample data." };

export default function Page() {
  return <Enquiries />;
}
