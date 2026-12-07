import { redirect } from "next/navigation";

/** Old address: bookings are managed on /account/ now. */
export default function BookingsPage() {
  redirect("/account/");
}
