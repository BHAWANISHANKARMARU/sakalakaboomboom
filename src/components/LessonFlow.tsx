"use client";

import { useStudyState } from "@/lib/studyState";

import { useEffect, useMemo } from "react";
import type { Chapter, CodeLanguage, LearnBlock, T } from "@/content/types";
import { t } from "@/content/types";
import { useLang } from "@/lib/i18n";
import Bittu from "./Bittu";
import CodeCard from "./CodeCard";
import Playground from "./Playground";
import WriteIt from "./WriteIt";
import { makeBlank, type Blank } from "@/lib/blank";
import Rich from "./Rich";
import TermChips from "./TermChips";
import { termsInText } from "@/content/glossary";

/** One "message" in the lesson chat. A heading is shown on top of the message after it. */
type Beat = { title?: T; block?: LearnBlock; write?: { code: string; blank: Blank } };

function toBeats(blocks: LearnBlock[], language: CodeLanguage): Beat[] {
  const beats: Beat[] = [{}]; // first beat = Bittu's hello
  let title: T | undefined;
  for (const b of blocks) {
    if (b.type === "heading") title = b.body;
    else {
      beats.push({ title, block: b });
      title = undefined;
      // right after a runnable example, let the learner type a line or two of it
      if (language === "cpp" && b.type === "code" && b.runnable !== false) {
        const blank = makeBlank(b.code);
        if (blank) beats.push({ write: { code: b.code, blank } });
      }
    }
  }
  return beats;
}

function Bubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <Bittu />
      <div className="lesson min-w-0 rounded-2xl rounded-tl-md border-2 border-line bg-surface px-4 py-3 sm:px-5">{children}</div>
    </div>
  );
}

function Callout({ kind, body, language }: { language: CodeLanguage; kind: "tip" | "warn" | "example"; body: T }) {
  const { tr } = useLang();
  const s = {
    example: { icon: "🧸", label: t("Think of it like this", "ऐसे समझो", "Aise samjho"), cls: "border-ok bg-ok-soft", head: "text-ok" },
    tip: { icon: "💡", label: t("Tip", "टिप", "Tip"), cls: "border-accent bg-accent-soft", head: "text-accent" },
    warn: { icon: "⚠️", label: t("Careful!", "ध्यान दो!", "Dhyan do!"), cls: "border-warn bg-warn-soft", head: "text-warn" },
  }[kind];
  return (
    <div className={`flex gap-4 rounded-2xl border-2 p-4 sm:p-5 ${s.cls}`}>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-bg text-3xl">{s.icon}</span>
      <div className="min-w-0">
        <div className={`text-sm font-extrabold uppercase tracking-wide ${s.head}`}>{tr(s.label)}</div>
        <p className="lesson mt-1 !text-[1.06rem]">
          <Rich text={tr(body)} />
        </p>
        {language === "cpp" && <TermChips className="mt-2" terms={termsInText(body.en, 6)} />}
      </div>
    </div>
  );
}

function BeatView({ beat, ch, language, studyKey }: { studyKey: string; language: CodeLanguage; beat: Beat; ch: Chapter }) {
  const { tr } = useLang();
  const b = beat.block;
  return (
    <>
      {beat.title && (
        <div className="mb-5 mt-6 flex items-center gap-3">
          <span className="h-0.5 w-6 rounded bg-accent" />
          <h2 className="text-2xl font-black leading-tight sm:text-[1.7rem]">{tr(beat.title)}</h2>
        </div>
      )}
      {beat.write && <WriteIt studyKey={studyKey} code={beat.write.code} blank={beat.write.blank} />}
      {!b && !beat.write && (
        <div className="flex items-start gap-4">
          <Bittu size="lg" />
          <div className="lesson min-w-0 rounded-2xl rounded-tl-md border-2 border-accent/40 bg-accent-soft px-5 py-4">
            <div className="text-lg font-black">{tr(t("Hi! I'm Bittu 👋", "नमस्ते! मैं बिट्टू हूँ 👋", "Namaste! Main Bittu hoon 👋"))}</div>
            <div className="mt-1 text-[1.02rem]">
              {tr(t("Today we'll learn:", "आज हम सीखेंगे:", "Aaj hum seekhenge:"))} <b>{ch.emoji} {tr(ch.title)}</b>
            </div>
            <p className="mt-2">
              <Rich text={tr(ch.intro)} />
            </p>
          </div>
        </div>
      )}
      {b?.type === "text" && (
        <Bubble>
          <Rich text={tr(b.body)} />
          {language === "cpp" && <TermChips className="mt-2.5" terms={termsInText(b.body.en, 6)} />}
        </Bubble>
      )}
      {(b?.type === "example" || b?.type === "tip" || b?.type === "warn") && <Callout language={language} kind={b.type} body={b.body} />}
      {b?.type === "code" && (language === "python" ? (
        <div className="space-y-3">
          {b.caption && <p className="lesson"><Rich text={tr(b.caption)} /></p>}
          {b.runnable === false
            ? <pre className="code overflow-auto rounded-xl bg-code p-4 text-code-fg">{b.code}</pre>
            : <Playground studyKey={studyKey} language="python" initialCode={b.code} height={Math.min(360, Math.max(130, b.code.split("\n").length * 22 + 32))} />}
        </div>
      ) : <CodeCard studyKey={studyKey} code={b.code} caption={b.caption} runnable={b.runnable !== false} />)}
    </>
  );
}

export default function LessonFlow({ ch, onFinish, studyKey, language = "cpp" }: { studyKey: string; language?: CodeLanguage; ch: Chapter; onFinish: () => void }) {
  const { tr } = useLang();
  const beats = useMemo(() => toBeats(ch.learn, language), [ch, language]);
  const [savedBeat, setK] = useStudyState(`${studyKey}/lesson`, 0);
  const k = Math.min(savedBeat, beats.length - 1);
  const last = k === beats.length - 1;

  // bring the newest message into view
  useEffect(() => {
    if (k === 0) return;
    document.getElementById(`beat-${k}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [k]);

  const next = () => (last ? onFinish() : setK(k + 1));

  // Enter = continue (not while typing)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || (e.target as HTMLElement).closest("input, textarea, button, .monaco-editor")) return;
      e.preventDefault();
      next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="pb-40">
      <div className="mx-auto max-w-3xl space-y-5 px-4 pt-8">
        {beats.slice(0, k + 1).map((beat, i) => (
          <div key={i} id={`beat-${i}`} className="rise scroll-mt-36">
            <BeatView studyKey={`${studyKey}/beat/${i}`} language={language} beat={beat} ch={ch} />
          </div>
        ))}
      </div>

      {/* bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-line bg-bg">
        <div className="mx-auto flex max-w-3xl items-center gap-4 px-4 py-4">
          <div className="flex-1">
            <div className="mb-1.5 text-xs font-extrabold text-muted">
              {k + 1} / {beats.length}
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-surface-2">
              <div className="h-full rounded-full bg-ok transition-all duration-500" style={{ width: `${((k + 1) / beats.length) * 100}%` }} />
            </div>
          </div>
          <button onClick={next} className={`b3 shrink-0 sm:min-w-48 ${last ? "b3-green" : "b3-blue"}`}>
            {last ? tr(t("Start the quiz →", "क्विज़ शुरू करो →", "Quiz shuru karo →")) : tr(t("Continue ↓", "आगे बढ़ो ↓", "Aage badho ↓"))}
          </button>
        </div>
      </div>
    </div>
  );
}
