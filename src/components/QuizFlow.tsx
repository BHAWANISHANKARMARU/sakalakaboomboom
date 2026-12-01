"use client";

import { useStudyState } from "@/lib/studyState";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { CodeLanguage, Chapter } from "@/content/types";
import { t } from "@/content/types";
import { ui, useLang } from "@/lib/i18n";
import { awardXp } from "@/lib/xp";
import Confetti from "./Confetti";
import Rich from "./Rich";
import TermChips from "./TermChips";
import { termsInText } from "@/content/glossary";

const Playground = dynamic(() => import("./Playground"), { ssr: false });

type Status = "idle" | "right" | "wrong";

export default function QuizFlow({ language = "cpp", ch, xpKey, onFinish, onGoTask }: { language?: CodeLanguage; ch: Chapter; xpKey: string; onFinish: () => void; onGoTask: () => void }) {
  const { tr } = useLang();
  const qs = ch.practice;
  const [savedQuestion, setI] = useStudyState(`${xpKey}/quiz/i`, 0);
  const [picked, setPicked] = useStudyState<number | null>(`${xpKey}/quiz/picked`, null);
  const [status, setStatus] = useStudyState<Status>(`${xpKey}/quiz/status`, "idle");
  const [missed, setMissed] = useStudyState(`${xpKey}/quiz/missed`, false); // wrong at least once on this question
  const [firstTry, setFirstTry] = useStudyState(`${xpKey}/quiz/firstTry`, 0);
  const [earned, setEarned] = useStudyState(`${xpKey}/quiz/earned`, 0);
  const [finished, setFinished] = useStudyState(`${xpKey}/quiz/finished`, false);
  const [shakeKey, setShakeKey] = useState(0);
  const [boom, setBoom] = useState(0);
  const i = Math.min(savedQuestion, Math.max(0, qs.length - 1));
  const q = qs[i];

  const restart = () => {
    setI(0);
    setPicked(null);
    setStatus("idle");
    setMissed(false);
    setFirstTry(0);
    setEarned(0);
    setFinished(false);
  };

  const check = () => {
    if (picked === null) return;
    if (picked === q.answer) {
      setStatus("right");
      if (!missed) {
        setFirstTry((n) => n + 1);
        if (awardXp(`${xpKey}/q${i}`, 5)) setEarned((n) => n + 5);
      }
    } else {
      setStatus("wrong");
      setMissed(true);
      setShakeKey((n) => n + 1);
    }
  };

  const next = () => {
    if (i + 1 < qs.length) {
      setI(i + 1);
      setPicked(null);
      setStatus("idle");
      setMissed(false);
    } else {
      setFinished(true);
      setBoom(Date.now());
      onFinish();
    }
  };

  const retry = () => {
    setPicked(null);
    setStatus("idle");
  };

  // keyboard: 1-4 to pick, Enter to check / continue
  useEffect(() => {
    if (finished) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, .monaco-editor")) return;
      const n = Number(e.key);
      if (status === "idle" && n >= 1 && n <= q.options.length) setPicked(n - 1);
      if (e.key === "Enter") {
        e.preventDefault();
        if (status === "idle") check();
        else if (status === "right") next();
        else retry();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (finished) {
    const ratio = firstTry / qs.length;
    const stars = ratio === 1 ? 3 : ratio >= 0.5 ? 2 : 1;
    return (
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-10">
        <Confetti fire={boom} />
        <div className="rise text-center">
          <div className="flex justify-center gap-3 text-6xl">
            {[0, 1, 2].map((k) => (
              <span key={k} className={`pop ${k < stars ? "" : "opacity-20 grayscale"}`} style={{ animationDelay: `${k * 0.15}s` }}>
                ⭐
              </span>
            ))}
          </div>
          <h2 className="mt-5 text-3xl font-black">
            {stars === 3
              ? tr(t("Perfect score!", "पूरे नंबर!", "Perfect score!"))
              : stars === 2
                ? tr(t("Great job!", "बहुत बढ़िया!", "Bahut badhiya!"))
                : tr(t("Good try! Keep going", "अच्छी कोशिश! लगे रहो", "Achhi koshish! Lage raho"))}
          </h2>
          <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-3">
            <div className="rounded-2xl border-2 border-ok p-4">
              <div className="text-xs font-extrabold uppercase text-ok">{tr(t("First try", "पहली बार में सही", "Pehli baar me sahi"))}</div>
              <div className="mt-1 text-3xl font-black">
                {firstTry}/{qs.length}
              </div>
            </div>
            <div className="rounded-2xl border-2 border-warn p-4">
              <div className="text-xs font-extrabold uppercase text-warn">XP</div>
              <div className="mt-1 text-3xl font-black">+{earned}</div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button onClick={restart} className="b3 b3-plain">
              ↺ {tr(t("Try again", "फिर से करो", "Phir se karo"))}
            </button>
            <button onClick={onGoTask} className="b3 b3-green">
              {tr(t("Now write code →", "अब कोड लिखो →", "Ab code likho →"))}
            </button>
          </div>
        </div>

        {ch.tryIt && (
          <div className="mt-14">
            <h3 className="text-2xl font-black">🧪 {tr(ui.tryYourself)}</h3>
            <p className="lesson mb-4 mt-2 text-muted">
              <Rich text={tr(ch.tryIt.prompt)} />
            </p>
            <Playground studyKey={`${xpKey}/practice`} language={language} key={ch.slug} initialCode={ch.tryIt.code} height={300} />
          </div>
        )}
      </div>
    );
  }

  const tileState = (k: number) => {
    if (status === "right" && k === q.answer) return "is-right";
    if (status === "wrong" && k === picked) return "is-wrong";
    if (picked === k) return "is-picked";
    return "";
  };

  return (
    <div className="pb-48">
      <div className="mx-auto max-w-3xl px-4 pt-6">
        <div className="flex items-center gap-3">
          <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${((i + (status === "right" ? 1 : 0)) / qs.length) * 100}%` }} />
          </div>
          <span className="text-sm font-extrabold text-muted">
            {i + 1}/{qs.length}
          </span>
        </div>
      </div>

      <div key={i} className="rise mx-auto max-w-3xl px-4 pt-10">
        <div className="text-sm font-extrabold uppercase tracking-wide text-accent">
          {tr(t("Question", "सवाल", "Sawal"))} {i + 1}
        </div>
        <h2 className="rich mt-2 text-2xl font-extrabold leading-snug sm:text-[1.7rem]">
          <Rich text={tr(q.q)} />
        </h2>
        {language === "cpp" && <TermChips className="mt-3" terms={termsInText(q.q.en, 4)} />}
        <div key={shakeKey} className={`mt-8 grid gap-3 sm:grid-cols-2 ${shakeKey ? "shake" : ""}`}>
          {q.options.map((o, k) => (
            <button key={k} disabled={status !== "idle"} onClick={() => setPicked(k)} className={`tile ${tileState(k)}`}>
              <span className="tile-key">{k + 1}</span>
              <span className="rich text-[1.08rem] font-bold">
                <Rich text={tr(o)} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* bottom feedback bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t-2 ${
          status === "right" ? "slide-up border-ok bg-ok-soft" : status === "wrong" ? "slide-up border-bad bg-bad-soft" : "border-line bg-bg"
        }`}
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          {status === "idle" && (
            <>
              <span className="hidden text-sm font-bold text-faint sm:block">{tr(t("Tip: press 1-4 and Enter", "टिप: 1-4 और Enter दबाओ", "Tip: 1-4 aur Enter dabao"))}</span>
              <button onClick={check} disabled={picked === null} className="b3 b3-green sm:min-w-44">
                {tr(t("Check", "जाँचो", "Check karo"))}
              </button>
            </>
          )}
          {status === "right" && (
            <>
              <div className="flex gap-3">
                <span className="pop grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ok text-2xl text-white">✓</span>
                <div>
                  <div className="text-xl font-black text-ok">
                    {tr(ui.correct)} {!missed && <span className="ml-1 text-base text-warn">+5 XP</span>}
                  </div>
                  <p className="rich mt-0.5 text-[1rem] leading-relaxed">
                    <Rich text={tr(q.why)} />
                  </p>
                </div>
              </div>
              <button onClick={next} className="b3 b3-green shrink-0 sm:min-w-44">
                {tr(t("Continue", "आगे बढ़ो", "Aage badho"))}
              </button>
            </>
          )}
          {status === "wrong" && (
            <>
              <div className="flex items-center gap-3">
                <span className="pop grid h-12 w-12 shrink-0 place-items-center rounded-full bg-bad text-2xl text-white">✕</span>
                <div>
                  <div className="text-xl font-black text-bad">{tr(t("Not this one", "ये नहीं", "Ye wala nahi"))}</div>
                  <p className="text-[1rem]">{tr(t("Read the question again and pick another answer.", "सवाल फिर से पढ़ो और दूसरा जवाब चुनो।", "Sawal phir se padho aur doosra jawab chuno."))}</p>
                </div>
              </div>
              <button onClick={retry} className="b3 b3-red shrink-0 sm:min-w-44">
                {tr(t("Try again", "फिर कोशिश करो", "Phir try karo"))}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
