"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { refUrl, type Term } from "@/content/glossary";
import { t } from "@/content/types";
import { useLang } from "@/lib/i18n";
import { highlightCpp } from "@/lib/highlight";
import Rich from "./Rich";

/** Popup with the professional definition of one or more C++ terms. */
export function DefModal({ terms, start = 0, onClose }: { terms: Term[]; start?: number; onClose: () => void }) {
  const { tr } = useLang();
  const [i, setI] = useState(start);
  const g = terms[i];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  if (!g) return null;
  const url = refUrl(g);

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/55 sm:items-center sm:p-4" onClick={onClose} role="dialog" aria-modal="true">
      <div onClick={(e) => e.stopPropagation()} className="slide-up max-h-[88vh] w-full overflow-y-auto rounded-t-3xl border-2 border-line bg-bg sm:max-w-xl sm:rounded-3xl">
        <div className="sticky top-0 flex items-center gap-3 border-b-2 border-line bg-bg px-5 py-3.5">
          <span className="text-2xl">📘</span>
          <div className="flex-1 text-sm font-extrabold uppercase tracking-wide text-accent">{tr(t("Professional definition", "प्रोफ़ेशनल परिभाषा", "Professional definition"))}</div>
          <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-xl text-xl text-muted hover:bg-surface" aria-label="Close">
            ✕
          </button>
        </div>

        {terms.length > 1 && (
          <div className="flex flex-wrap gap-1.5 border-b-2 border-line px-5 py-3">
            {terms.map((x, k) => (
              <button
                key={x.id}
                onClick={() => setI(k)}
                className={`rounded-lg border-2 px-2.5 py-1 font-mono text-xs font-bold ${k === i ? "border-accent bg-accent text-white" : "border-line hover:border-accent"}`}
              >
                {x.name}
              </button>
            ))}
          </div>
        )}

        <div className="px-5 pb-6 pt-5">
          <h3 className="font-mono text-2xl font-bold">{g.name}</h3>
          <p className="lesson rich mt-3 !text-[1.05rem]">
            <Rich text={tr(g.def)} />
          </p>

          {g.syntax && (
            <div className="mt-5">
              <div className="mb-1.5 text-xs font-extrabold uppercase tracking-wide text-muted">{tr(t("Syntax", "सिंटैक्स", "Syntax"))}</div>
              <pre className="code overflow-x-auto rounded-xl border-2 border-line bg-code px-4 py-3 text-code-fg">{highlightCpp(g.syntax)}</pre>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-semibold text-muted">🤖 {tr(t("Simple words? Read Bittu's explanation.", "आसान शब्दों में? बिट्टू का समझाना पढ़ो।", "Aasaan shabdon me? Bittu ka explanation padho."))}</span>
            {url && (
              <a href={url} target="_blank" rel="noopener noreferrer" className="btn">
                cppreference.com ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** "📘 Proper definition: [cout] [<<]" — small buttons that open the popup. */
export default function TermChips({ terms, className = "" }: { terms: Term[]; className?: string }) {
  const { tr } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  if (!terms.length) return null;
  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      <span className="text-xs font-extrabold text-muted">📘 {tr(t("Proper definition:", "प्रोफ़ेशनल परिभाषा:", "Proper definition:"))}</span>
      {terms.map((g, i) => (
        <button
          key={g.id}
          onClick={() => setOpen(i)}
          className="rounded-lg border-2 border-line bg-bg px-2 py-0.5 font-mono text-xs font-bold text-ink transition hover:border-accent hover:text-accent"
        >
          {g.name}
        </button>
      ))}
      {open !== null && <DefModal terms={terms} start={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
