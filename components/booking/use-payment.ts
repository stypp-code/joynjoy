"use client";

import { useEffect, useState } from "react";
import { BackendError, canAskLinkAgain, explain, getPaymentPage, getPaymentStatus, isPaymentPage, linkRefusal, type PaymentStatus } from "@/lib/backend";
import { tabStore } from "@/lib/tab-store";

/**
 * What this tab knows about the payment page of each booking, by the booking's long ID. `page` is its address, or ""
 * when no usable answer came. The server is then not asked again for this booking, because a second link could take a
 * second payment. `refusal` is the server's own reason for giving no page. After some of them it may be asked again.
 * The booking page and My bookings share this, so neither offers to pay what the other has already opened.
 */
type Asked = { page: string; refusal?: string };
const store = tabStore("joynjoyy-payments");
const read = (all: string | null) => JSON.parse(all || "{}") as Record<string, Asked | undefined>;
const remember = (id: string, asked?: Asked) => store.write(JSON.stringify({ ...read(store.read()), [id]: asked }));

/** One payment page is opened at a time, whichever button was pressed. */
let opening = false;

/**
 * Paying a saved booking on PayU's page. One link for each booking, however often the buttons are pressed.
 * `check` first asks for the stored status, for a booking that may have been paid since it was read.
 */
export function usePayment(id: string, check = false) {
  const asked = read(store.useValue())[id];
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const [found, setFound] = useState<PaymentStatus | null>(null);
  const settle = () => {
    opening = false;
    setBusy(false);
  };
  // The Back button can bring this page back as it was left.
  useEffect(() => {
    window.addEventListener("pageshow", settle);
    return () => window.removeEventListener("pageshow", settle);
  }, []);
  const leave = (page: string) => {
    if (isPaymentPage(page)) window.location.assign(page);
    else settle();
  };
  return {
    busy,
    problem,
    /** The stored status, when the check found that there is nothing left to pay. */
    found,
    asked: !!asked && !(busy && !asked.page && !asked.refusal),
    refusal: asked?.refusal,
    again: canAskLinkAgain(asked?.refusal),
    canReopen: !!asked && isPaymentPage(asked.page),
    open: async () => {
      if (opening) return;
      opening = true;
      setBusy(true);
      setProblem("");
      const before = read(store.read())[id];
      if (before && !canAskLinkAgain(before.refusal)) return leave(before.page);
      try {
        if (check) {
          const now = await getPaymentStatus(id);
          if (now.status !== "pending") {
            setFound(now);
            return settle();
          }
        }
      } catch (e) {
        setProblem(explain(e));
        return settle();
      }
      remember(id, { ...before, page: "" });
      try {
        const page = await getPaymentPage(id);
        remember(id, { page });
        leave(page);
      } catch (e) {
        if (e instanceof BackendError && e.trouble === "offline") {
          remember(id, before);
          setProblem(explain(e));
        } else remember(id, { page: "", refusal: linkRefusal(e) });
        settle();
      }
    },
  };
}
