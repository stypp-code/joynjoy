"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { googleClientId } from "@/lib/online";

type Google = {
  initialize: (settings: { client_id: string; callback: (answer: { credential?: string }) => void; ux_mode: "popup"; auto_select: false }) => void;
  renderButton: (place: HTMLElement, look: Record<string, string | number>) => void;
};
declare global {
  interface Window { google?: { accounts?: { id?: Google } } }
}

/** Google may be set up only once for each page load, so its answer goes to the button that is on the page now. */
let onAnswer: (credential?: string) => void = () => {};
let loading: Promise<Google> | null = null;

/** Google's own script. It is loaded only here, so no other page of the website contacts Google for a login. */
function loadGoogle() {
  loading ??= new Promise<Google>((ready, failed) => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.onerror = failed;
    script.onload = () => {
      const google = window.google?.accounts?.id;
      if (!google) return failed();
      google.initialize({ client_id: googleClientId, callback: ({ credential }) => onAnswer(credential), ux_mode: "popup", auto_select: false });
      ready(google);
    };
    document.head.append(script);
  }).catch((e) => {
    loading = null; // the next visit to this step tries again
    throw e;
  });
  return loading;
}

/** "Sign in with Google", drawn by Google. `onCredential` gets the signed proof that only the backend can check. */
export function GoogleButton({ signUp, onCredential }: { signUp: boolean; onCredential: (credential: string) => void }) {
  const place = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const answer = useEffectEvent((credential?: string) => {
    if (credential) onCredential(credential);
  });

  useEffect(() => {
    let here = true;
    let drawn = 0;
    let timer = 0;
    onAnswer = (credential) => here && answer(credential);
    const draw = (google: Google, element: HTMLElement) => {
      const width = Math.min(400, Math.max(200, element.clientWidth));
      if (width === drawn) return;
      drawn = width;
      element.replaceChildren();
      google.renderButton(element, { type: "standard", theme: "outline", size: "large", shape: "pill", text: signUp ? "signup_with" : "signin_with", width });
    };
    // Google's button has a fixed width, so it is drawn again when a phone is turned.
    const resize = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => void loadGoogle().then((google) => here && place.current && draw(google, place.current), () => {}), 150);
    });
    loadGoogle().then(
      (google) => {
        if (!here || !place.current) return;
        draw(google, place.current);
        resize.observe(place.current);
      },
      () => here && setFailed(true),
    );
    return () => {
      here = false;
      window.clearTimeout(timer);
      resize.disconnect();
    };
  }, [signUp]);

  return (
    <div className="mt-6 border-t border-navy/10 pt-5">
      <p className="mb-3 text-[16px] font-bold">Or use your Google account</p>
      {failed ? <p role="status" className="text-[16px]">The Google button could not load. Please use your email and password.</p> : <div ref={place} className="min-h-11 overflow-x-clip" />}
    </div>
  );
}
