"use client";

import { useLang } from "@/lib/i18n";
import type { Lang } from "@/content/types";

const options: { id: Lang; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "hi", label: "हिंदी" },
  { id: "hg", label: "Hinglish" },
];

export default function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="inline-flex rounded-xl border-2 border-line p-0.5 text-xs font-extrabold">
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => setLang(o.id)}
          className={`rounded-lg px-2.5 py-1 ${lang === o.id ? "bg-accent text-white" : "text-muted hover:text-ink"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
