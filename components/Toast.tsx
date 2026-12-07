"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { CheckGlyph } from "./glyphs";

const ToastContext = createContext<(msg: string) => void>(() => undefined);

/** Small "Changes saved" style toast. Messages are announced to screen readers. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const show = useCallback((m: string) => {
    setMsg(m);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMsg(null), 3200);
  }, []);
  return (
    <ToastContext.Provider value={show}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-28 z-50 flex justify-center px-4 lg:bottom-8">
        {msg ? (
          <p className="pointer-events-auto flex items-center gap-2 rounded-full border-2 border-navy/15 bg-lime px-5 py-3 text-[16px] font-extrabold text-navy shadow-hard">
            <CheckGlyph /> {msg}
          </p>
        ) : null}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
