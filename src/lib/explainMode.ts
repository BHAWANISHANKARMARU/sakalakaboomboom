"use client";

import { useEffect, useState } from "react";

/** "simple" = Bittu's kid-friendly words, "pro" = professional C++ wording. Remembered across pages. */
export type ExplainMode = "simple" | "pro";

const KEY = "cpp-explain-mode";
const EVENT = "cpp-explain-mode-change";

export function useExplainMode(): [ExplainMode, (m: ExplainMode) => void] {
  const [mode, setModeState] = useState<ExplainMode>("simple");

  useEffect(() => {
    const sync = () => {
      try {
        setModeState(localStorage.getItem(KEY) === "pro" ? "pro" : "simple");
      } catch {}
    };
    sync();
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  const setMode = (m: ExplainMode) => {
    try {
      localStorage.setItem(KEY, m);
    } catch {}
    setModeState(m);
    window.dispatchEvent(new Event(EVENT)); // update every open code card
  };

  return [mode, setMode];
}
