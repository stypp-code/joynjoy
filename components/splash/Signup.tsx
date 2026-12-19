"use client";

import { useId, useState } from "react";
import { signupPic } from "@/content/home";
import Image from "next/image";
import { whatsappLink } from "@/lib/whatsapp";
import styles from "../Footer.module.css";

export function Signup() {
  const id = useId();
  const [error, setError] = useState("");
  const [requestUrl, setRequestUrl] = useState("");

  return (
    <section aria-labelledby={`${id}-heading`} className={styles.signup}>
      <div className={styles.signupPhoto}><Image src={signupPic.src} alt="" fill sizes="(min-width: 1140px) 430px, (min-width: 640px) 40vw, 100vw" /></div>
      <div className={styles.signupCopy}>
        <h2 id={`${id}-heading`}>Don’t miss a splash!</h2>
        <p>Get park news, offers and special events. Send your newsletter request through WhatsApp.</p>
        {requestUrl ? (
          <div>
            <p role="status">Send the message in WhatsApp to request your subscription.</p>
            <a className={styles.retry} href={requestUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a>
          </div>
        ) : (
          <form noValidate onSubmit={(event) => {
            event.preventDefault();
            const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
            if (!/^\S+@\S+\.\S+$/.test(email)) {
              setError("Enter an email address, like name@example.com.");
              event.currentTarget.querySelector("input")?.focus();
              return;
            }
            const url = whatsappLink("Newsletter sign-up", { Email: email });
            window.open(url, "_blank", "noopener");
            setRequestUrl(url);
          }}>
            <label className="sr-only" htmlFor={`${id}-email`}>Email address</label>
            <div className={styles.formRow}>
              <input id={`${id}-email`} name="email" type="email" autoComplete="email" inputMode="email"
                placeholder="Your email address" required aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined} onChange={() => setError("")} />
              <button type="submit" className="park-button park-button-primary">Subscribe</button>
            </div>
            {error && <p id={`${id}-error`} role="alert" className={styles.error}>{error}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
