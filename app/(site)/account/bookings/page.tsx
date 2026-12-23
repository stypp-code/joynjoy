import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { privateRobots } from "@/lib/public-metadata";

export const metadata: Metadata = { robots: privateRobots };

/** Old address: bookings are managed on /account/ now. */
export default function BookingsPage() {
  redirect("/account/");
}
