"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Lang = "en" | "kn";
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => undefined,
});

/** Holds the EN | ಕನ್ನಡ switch in memory only. Pages are not machine-translated. */
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

export function LangSwitch({ className, dark }: { className?: string; dark?: boolean }) {
  const { lang, setLang } = useLang();
  const item = (active: boolean) =>
    cn(
      "min-h-11 min-w-12 rounded-full px-3 text-[14px] font-extrabold transition",
      active
        ? "bg-navy text-white"
        : dark
          ? "text-white hover:bg-white/15"
          : "text-navy hover:bg-white/60",
    );
  return (
    <div
      role="group"
      aria-label="Language"
      className={cn("inline-flex items-center gap-1 rounded-full border-2 border-navy/15 p-0.5", dark && "border-white", className)}
    >
      <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={item(lang === "en")}>
        EN
      </button>
      <button
        type="button"
        lang="kn"
        aria-pressed={lang === "kn"}
        onClick={() => setLang("kn")}
        className={cn(item(lang === "kn"), "kn")}
      >
        ಕನ್ನಡ
      </button>
    </div>
  );
}

/** Kannada line under key headings. Shown only while ಕನ್ನಡ is selected. */
export function KnLine({ className }: { className?: string }) {
  const { lang } = useLang();
  if (lang !== "kn") return null;
  return (
    <p className={cn("kn mt-2 text-[15px] leading-snug", className)}>
      [KANNADA: native speaker to supply]
    </p>
  );
}
