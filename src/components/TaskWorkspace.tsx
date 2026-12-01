"use client";

import { useStudyState } from "@/lib/studyState";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Chapter, Task } from "@/content/types";
import { t } from "@/content/types";
import { ui, useLang } from "@/lib/i18n";
import { runCode, sameOutput, type RunResponse } from "@/lib/runCode";
import { awardXp } from "@/lib/xp";
import type { CodeLanguage } from "@/content/types";
import { highlightCpp } from "@/lib/highlight";
import CodeEditor from "./CodeEditor";
import Confetti from "./Confetti";
import { OutputBox } from "./Playground";
import Rich from "./Rich";

type Verdict = "pass" | "fail" | null;

function useTaskPassed(keys: string[]) {
  const [passed, setPassed] = useState<boolean[]>(keys.map(() => false));
  useEffect(() => {
    try {
      setPassed(keys.map((k) => !!localStorage.getItem(k + ":pass")));
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keys.join("|")]);
  const mark = (i: number) => {
    try {
      localStorage.setItem(keys[i] + ":pass", "1");
    } catch {}
    setPassed((p) => p.map((v, k) => (k === i ? true : v)));
  };
  return { passed, mark };
}

function Problem({ task, i, language }: { task: Task; i: number; language: CodeLanguage }) {
  const { tr } = useLang();
  const [showHint, setShowHint] = useState(false);
  const [showSol, setShowSol] = useState(false);
  useEffect(() => {
    setShowHint(false);
    setShowSol(false);
  }, [i]);

  return (
    <div className="p-5 sm:p-6">
      <h2 className="text-2xl font-black">{tr(task.title)}</h2>
      <p className="lesson mt-3 !text-[1.05rem]">
        <Rich text={tr(task.desc)} />
      </p>

      <div className="mt-5 space-y-3">
        {task.input && (
          <div>
            <div className="mb-1 text-xs font-extrabold uppercase tracking-wide text-muted">{tr(ui.givenInput)}</div>
            <pre className="code rounded-xl border-2 border-line bg-code px-4 py-2.5 text-code-fg">{task.input}</pre>
          </div>
        )}
        <div>
          <div className="mb-1 text-xs font-extrabold uppercase tracking-wide text-muted">{tr(ui.expected)}</div>
          <pre className="code whitespace-pre-wrap rounded-xl border-2 border-line bg-code px-4 py-2.5 text-code-fg">{task.expected}</pre>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <button onClick={() => setShowHint(!showHint)} className="flex w-full items-center justify-between rounded-xl border-2 border-warn/60 bg-warn-soft px-4 py-3 text-left font-extrabold">
          <span>💡 {tr(t("Need a hint?", "हिंट चाहिए?", "Hint chahiye?"))}</span>
          <span className="text-muted">{showHint ? "▲" : "▼"}</span>
        </button>
        {showHint && (
          <p className="rise lesson rounded-xl border-2 border-line px-4 py-3 !text-[1rem]">
            <Rich text={tr(task.hint)} />
          </p>
        )}
        <button onClick={() => setShowSol(!showSol)} className="flex w-full items-center justify-between rounded-xl border-2 border-line px-4 py-3 text-left font-extrabold">
          <span>🔑 {tr(t("See the solution", "हल देखो", "Solution dekho"))}</span>
          <span className="text-muted">{showSol ? "▲" : "▼"}</span>
        </button>
        {showSol && (
          <div className="rise">
            <p className="mb-2 text-sm font-bold text-warn">{tr(t("Try on your own first — that's how you really learn!", "पहले खुद कोशिश करो — असली सीख वहीं है!", "Pehle khud try karo — asli seekh wahi hai!"))}</p>
            <pre className="code overflow-x-auto rounded-xl border-2 border-line bg-code p-4 text-code-fg">{language === "python" ? task.solution : highlightCpp(task.solution)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TaskWorkspace({ ch, keyPrefix, onPass, nextHref, language = "cpp" }: { ch: Chapter; keyPrefix: string; onPass: () => void; nextHref?: string; language?: CodeLanguage }) {
  const { tr } = useLang();
  const keys = ch.tasks.map((_, i) => `${keyPrefix}/${i}`);
  const { passed, mark } = useTaskPassed(keys);
  const [savedTask, setTi] = useStudyState(`${keyPrefix}/selected`, 0);
  const ti = Math.min(savedTask, ch.tasks.length - 1);
  const task = ch.tasks[ti];
  const storageKey = keys[ti];

  const [code, setCode] = useState(task.starter);
  const [result, setResult] = useState<RunResponse | null>(null);
  const [mode, setMode] = useState<"run" | "submit" | null>(null);
  const [verdict, setVerdict] = useState<Verdict>(null);
  const [gained, setGained] = useState(false);
  const [boom, setBoom] = useState(0);


  // load this task's saved draft
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(storageKey);
    } catch {}
    setCode(saved || task.starter);
    setResult(null);
    setVerdict(null);
    setGained(false);
  }, [storageKey, task.starter]);

  const update = (v: string) => {
    setCode(v);
    try {
      localStorage.setItem(storageKey, v);
    } catch {}
  };

  const execute = async (m: "run" | "submit") => {
    setMode(m);
    setVerdict(null);
    const r = await runCode(code, task.input || "", language);
    setResult(r);
    setMode(null);
    if (m === "run" || r.error) return;
    const ok = (language === "cpp" || r.ok === true) && !r.compileError && sameOutput(r.stdout || "", task.expected);
    setVerdict(ok ? "pass" : "fail");
    if (ok) {
      mark(ti);
      onPass();
      setGained(awardXp(storageKey, 20));
      setBoom(Date.now());
    }
  };

  const busy = mode !== null;
  const nextTask = ti + 1 < ch.tasks.length ? ti + 1 : null;

  return (
    <div className="grid border-line lg:h-[calc(100vh-7.75rem)] lg:grid-cols-[minmax(340px,2fr)_3fr]">
      <Confetti fire={boom} />

      {/* left: problem */}
      <div className="flex min-h-0 flex-col border-b-2 border-line lg:border-b-0 lg:border-r-2">
        {ch.tasks.length > 1 && (
          <div className="flex gap-2 border-b-2 border-line px-4 py-2.5">
            {ch.tasks.map((_, k) => (
              <button
                key={k}
                onClick={() => setTi(k)}
                className={`rounded-xl px-3 py-1.5 text-sm font-extrabold ${k === ti ? "bg-accent text-white" : "text-muted hover:bg-surface"}`}
              >
                {tr(ui.task)} {k + 1} {passed[k] && "✓"}
              </button>
            ))}
          </div>
        )}
        <div className="min-h-0 flex-1 overflow-y-auto">
          <Problem language={language} task={task} i={ti} />
        </div>
      </div>

      {/* right: editor + console */}
      <div className="flex min-h-0 flex-col">
        <div className="flex items-center gap-2 border-b-2 border-line bg-surface px-3 py-2">
          <span className="font-mono text-xs font-bold text-muted">{language === "python" ? "main.py" : "main.cpp"}</span>
          {passed[ti] && <span className="rounded-lg bg-ok-soft px-2 py-0.5 text-xs font-extrabold text-ok">✓ {tr(ui.done)}</span>}
          <button onClick={() => { update(task.starter); setResult(null); setVerdict(null); }} className="btn ml-auto">
            {tr(ui.reset)}
          </button>
          <button onClick={() => execute("run")} disabled={busy} className="b3 b3-sm b3-plain">
            {mode === "run" ? tr(ui.running) : `▶ ${tr(ui.run)}`}
          </button>
          <button onClick={() => execute("submit")} disabled={busy} className="b3 b3-sm b3-green">
            {mode === "submit" ? tr(ui.checking) : tr(t("Submit", "जमा करो", "Submit karo"))}
          </button>
        </div>
        <div className="h-[380px] min-h-0 lg:h-auto lg:flex-1">
          <CodeEditor language={language} value={code} onChange={update} height="100%" />
        </div>

        <div className="flex max-h-[45%] min-h-[150px] flex-col border-t-2 border-line">
          {verdict === "pass" && (
            <div className="slide-up flex flex-wrap items-center gap-3 border-b-2 border-ok bg-ok-soft px-4 py-3">
              <span className="pop text-2xl">🎉</span>
              <div className="flex-1">
                <div className="font-black text-ok">
                  {tr(t("Accepted! Your output is correct", "सही! तुम्हारा आउटपुट बिल्कुल सही है", "Accepted! Tumhara output bilkul sahi hai"))}
                  {gained && <span className="ml-2 text-warn">+20 XP</span>}
                </div>
              </div>
              {nextTask !== null ? (
                <button onClick={() => setTi(nextTask)} className="b3 b3-sm b3-green">
                  {tr(ui.task)} {nextTask + 1} →
                </button>
              ) : nextHref ? (
                <Link href={nextHref} className="b3 b3-sm b3-green">
                  {tr(ui.nextChapter)} →
                </Link>
              ) : null}
            </div>
          )}
          {verdict === "fail" && (
            <div className="slide-up border-b-2 border-bad bg-bad-soft px-4 py-3 text-sm font-bold text-bad">
              {result?.compileError
                ? tr(t("Your code has an error. Read the message below — it tells the line number.", "कोड में गलती है। नीचे का मैसेज पढ़ो — उसमें लाइन नंबर लिखा है।", "Code me galti hai. Neeche ka message padho — usme line number likha hai."))
                : tr(ui.taskFailed)}
            </div>
          )}
          <div className="flex items-center justify-between bg-surface px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-muted">
            <span>🖥️ {tr(t("Console", "कंसोल", "Console"))}</span>
            {task.input && <span className="normal-case">{tr(t("runs with the given input", "दिए गए इनपुट से चलता है", "diye gaye input se chalta hai"))}</span>}
          </div>
          <div className="min-h-0 flex-1 overflow-auto">
            <OutputBox result={result} running={busy} minH={90} />
          </div>
        </div>
      </div>
    </div>
  );
}
