"use client";

import { useStudyState } from "@/lib/studyState";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { highlightCpp } from "@/lib/highlight";
import { buildSteps, catT, splitComment } from "@/lib/explain";
import { proLine } from "@/lib/explainPro";
import { useExplainMode } from "@/lib/explainMode";
import { ui, useLang } from "@/lib/i18n";
import { runCode, type RunResponse } from "@/lib/runCode";
import { t, type T } from "@/content/types";
import Bittu from "./Bittu";
import TermChips from "./TermChips";
import { findTerms } from "@/content/glossary";
import Rich from "./Rich";

const Playground = dynamic(() => import("./Playground"), { ssr: false });

/**
 * Code example inside a lesson. Starts in "line by line" mode: one line lights
 * up at a time and Bittu explains it right below. At the end it runs the code.
 */
export default function CodeCard({ code, caption, studyKey, runnable = true }: { studyKey?: string; code: string; caption?: T; runnable?: boolean }) {
  const { tr } = useLang();
  const lines = code.split("\n");
  const steps = useMemo(
    () =>
      buildSteps(code).map((st) => ({
        ...st,
        // professional wording for the same lines
        pro: catT(...(st.lines.map((n) => proLine(splitComment(code.split("\n")[n])[0])).filter(Boolean) as T[])),
      })),
    [code],
  );
  const [explainMode, setExplainMode] = useExplainMode();
  const runs = runnable && code.includes("main(");
  const needsInput = /\bcin\b|getline/.test(code);

  const [mode, setMode] = useStudyState<"walk" | "full" | "edit">(studyKey && `${studyKey}/mode`, steps.length > 1 ? "walk" : "full");
  const [savedLine, setSi] = useStudyState(studyKey && `${studyKey}/line`, 0);
  const si = Math.min(savedLine, Math.max(0, steps.length - 1));
  const [stdin, setStdin] = useStudyState(studyKey && `${studyKey}/input`, "");
  const [result, setResult] = useState<RunResponse | null>(null);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  const step = steps[si];
  const stepLines = new Set(step?.lines ?? []);
  const stepStart = step ? Math.min(...step.lines) : 0;
  const stepEnd = step ? Math.max(...step.lines) : 0;

  // keep the explanation bubble in view as it moves down
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (mode === "walk") bubbleRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [si, mode]);

  const run = async () => {
    setRunning(true);
    setResult(await runCode(code, stdin));
    setRunning(false);
  };

  const finish = () => {
    setMode("full");
    if (runs && !needsInput) run();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {}
  };

  if (mode === "edit")
    return (
      <div className="my-6">
        <Playground studyKey={studyKey} initialCode={code} height={Math.min(Math.max(lines.length * 22 + 30, 170), 460)} />
        <button onClick={() => setMode("full")} className="btn mt-2">
          ✕ {tr(t("Close editor", "एडिटर बंद करो", "Editor band karo"))}
        </button>
      </div>
    );

  const lineClass = (i: number) => {
    if (mode !== "walk") return "";
    if (stepLines.has(i)) return "bg-accent-soft border-accent";
    if (i < stepStart) return "";
    return "opacity-25";
  };

  return (
    <div className="my-6">
      <div className="overflow-hidden rounded-2xl border-2 border-line bg-code">
        {/* header */}
        <div className="flex flex-wrap items-center gap-2 border-b-2 border-line px-3 py-2">
          <div className="flex rounded-xl border-2 border-line p-0.5 text-xs font-extrabold">
            <button
              onClick={() => {
                setSi(0);
                setMode("walk");
              }}
              className={`rounded-lg px-2.5 py-1 ${mode === "walk" ? "bg-accent text-white" : "text-muted hover:text-ink"}`}
            >
              👣 {tr(t("Line by line", "लाइन-दर-लाइन", "Line by line"))}
            </button>
            <button onClick={() => setMode("full")} className={`rounded-lg px-2.5 py-1 ${mode === "full" ? "bg-accent text-white" : "text-muted hover:text-ink"}`}>
              📄 {tr(t("Full code", "पूरा कोड", "Poora code"))}
            </button>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={copy} className="btn">
              {copied ? tr(ui.copied) : tr(ui.copy)}
            </button>
            {runs && mode === "full" && (
              <>
                <button onClick={() => setMode("edit")} className="btn">
                  ✏️ {tr(t("Edit", "बदलो", "Edit karo"))}
                </button>
                <button onClick={run} disabled={running} className="b3 b3-sm b3-green">
                  {running ? tr(ui.running) : `▶ ${tr(ui.run)}`}
                </button>
              </>
            )}
          </div>
        </div>

        {/* code, with the explanation bubble right under the current line */}
        <div className="overflow-x-auto py-3">
          <div className="min-w-fit">
            {lines.map((l, i) => (
              <Fragment key={i}>
                <div className={`flex border-l-4 border-transparent transition-all duration-300 ${lineClass(i)}`}>
                  <span className="w-10 shrink-0 select-none pr-3 text-right font-mono text-[0.8rem] leading-[1.75] text-faint">{i + 1}</span>
                  <pre className="code whitespace-pre pr-6 !leading-[1.75] text-code-fg">{l ? highlightCpp(l) : " "}</pre>
                </div>

                {mode === "walk" && step && i === stepEnd && (
                  <div ref={bubbleRef} className="rise mx-3 my-2.5 flex gap-3 rounded-2xl border-2 border-accent bg-bg p-3.5 font-sans sm:mx-10">
                    {explainMode === "pro" ? (
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl border-2 border-line bg-surface text-xl" aria-hidden>
                        🎓
                      </span>
                    ) : (
                      <Bittu size="sm" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[0.7rem] font-extrabold uppercase tracking-wide text-accent">
                          {tr(t("Line", "लाइन", "Line"))} {step.lines.map((n) => n + 1).join(", ")}
                        </span>
                        <div className="ml-auto flex rounded-lg border-2 border-line p-0.5 text-[0.7rem] font-extrabold">
                          <button
                            onClick={() => setExplainMode("simple")}
                            className={`rounded-md px-2 py-0.5 ${explainMode === "simple" ? "bg-accent text-white" : "text-muted hover:text-ink"}`}
                          >
                            🧒 {tr(t("Simple", "आसान", "Simple"))}
                          </button>
                          <button
                            onClick={() => setExplainMode("pro")}
                            className={`rounded-md px-2 py-0.5 ${explainMode === "pro" ? "bg-accent text-white" : "text-muted hover:text-ink"}`}
                          >
                            🎓 {tr(t("Professional", "प्रोफ़ेशनल", "Professional"))}
                          </button>
                        </div>
                      </div>
                      <p key={explainMode} className="rise rich mt-1 text-[1.04rem] leading-relaxed">
                        <Rich text={tr(explainMode === "pro" ? step.pro : step.text)} />
                      </p>
                      {step.note && <p className="mt-1 text-sm text-muted">📝 {step.note}</p>}
                      <TermChips className="mt-2" terms={findTerms(step.lines.map((n) => lines[n]).join("\n"), 6)} />
                      <div className="mt-3 flex items-center gap-2">
                        <button onClick={() => setSi(si - 1)} disabled={si === 0} className="b3 b3-sm b3-plain" aria-label="Previous line">
                          ◀
                        </button>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
                          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${((si + 1) / steps.length) * 100}%` }} />
                        </div>
                        {si + 1 < steps.length ? (
                          <button onClick={() => setSi(si + 1)} className="b3 b3-sm b3-blue">
                            {tr(t("Next line", "अगली लाइन", "Agli line"))} ▶
                          </button>
                        ) : (
                          <button onClick={finish} className="b3 b3-sm b3-green">
                            {runs ? tr(t("Done! Run it ▶", "हो गया! चलाओ ▶", "Ho gaya! Run karo ▶")) : tr(t("Done ✓", "हो गया ✓", "Ho gaya ✓"))}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </Fragment>
            ))}
          </div>
        </div>

        {runs && needsInput && mode === "full" && (
          <div className="flex items-center gap-3 border-t-2 border-line px-4 py-2">
            <span className="text-xs font-extrabold uppercase tracking-wide text-muted">⌨️ {tr(t("Input", "इनपुट", "Input"))}</span>
            <input
              value={stdin}
              onChange={(e) => setStdin(e.target.value)}
              placeholder={tr(t("type input here, then press Run", "यहाँ इनपुट लिखो, फिर Run दबाओ", "yahan input likho, phir Run dabao"))}
              className="flex-1 rounded-lg border-2 border-line bg-bg px-3 py-1.5 font-mono text-sm outline-none focus:border-accent"
            />
          </div>
        )}

        {(result || running) && mode === "full" && (
          <div className="rise border-t-2 border-line">
            <div className="flex items-center gap-2 px-4 pt-2 text-xs font-extrabold uppercase tracking-wide text-ok">
              <span className="h-2 w-2 rounded-full bg-ok" /> {tr(ui.output)}
            </div>
            <pre className="code whitespace-pre-wrap px-4 pb-3 pt-1 text-code-fg">
              {running ? (
                <span className="animate-pulse text-muted">⚙️ {tr(ui.running)}</span>
              ) : result?.error ? (
                <span className="text-warn">{result.error}</span>
              ) : result?.compileError ? (
                <span className="text-bad">{result.compileError}</span>
              ) : (
                <>
                  {result?.stdout || <span className="text-faint">(no output)</span>}
                  {result?.stderr && <span className="text-bad">{result.stderr}</span>}
                </>
              )}
            </pre>
          </div>
        )}
      </div>

      {caption && (
        <p className="rich mt-2.5 flex gap-2 text-[1rem] leading-relaxed text-muted">
          <span>👉</span>
          <span>
            <Rich text={tr(caption)} />
          </span>
        </p>
      )}
    </div>
  );
}
