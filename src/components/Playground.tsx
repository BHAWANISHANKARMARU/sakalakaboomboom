"use client";

import { useStudyState } from "@/lib/studyState";

import type { CodeLanguage } from "@/content/types";
import { useState } from "react";
import CodeEditor from "./CodeEditor";
import { runCode, type RunResponse } from "@/lib/runCode";
import { ui, useLang } from "@/lib/i18n";

export function OutputBox({ result, running, minH = 120 }: { result: RunResponse | null; running: boolean; minH?: number }) {
  const { tr } = useLang();
  let body: React.ReactNode = <span className="text-faint">{tr(ui.outputEmpty)}</span>;
  if (running) body = <span className="animate-pulse text-muted">⚙️ {tr(ui.running)}</span>;
  else if (result?.error) body = <span className="text-warn">{result.error}</span>;
  else if (result?.compileError) body = <span className="text-bad">{result.compileError}</span>;
  else if (result)
    body = (
      <>
        <span>{result.stdout || ""}</span>
        {result.stderr && <span className="text-bad">{result.stderr}</span>}
        {!result.stdout && !result.stderr && <span className="text-faint">(no output)</span>}
      </>
    );
  return (
    <pre className="code overflow-auto whitespace-pre-wrap break-words bg-code px-4 py-3 text-code-fg" style={{ minHeight: minH }}>
      {body}
    </pre>
  );
}

export function RunButton({ onClick, running, label, color = "green" }: { onClick: () => void; running: boolean; label?: string; color?: "green" | "plain" }) {
  const { tr } = useLang();
  return (
    <button onClick={onClick} disabled={running} className={`b3 b3-sm b3-${color}`}>
      {running ? tr(ui.running) : `▶ ${label || tr(ui.run)}`}
    </button>
  );
}

export function Label({ children }: { children: React.ReactNode }) {
  return <div className="border-b-2 border-line bg-surface px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-muted">{children}</div>;
}

/** Editor + optional stdin + output. */
export default function Playground({ initialCode, height = 280, showInput = true, studyKey, language = "cpp" }: { initialCode: string; height?: number; showInput?: boolean; studyKey?: string; language?: CodeLanguage }) {
  const { tr } = useLang();
  const [code, setCode] = useStudyState(studyKey && `${studyKey}/code`, initialCode);
  const [stdin, setStdin] = useStudyState(studyKey && `${studyKey}/stdin`, "");
  const [result, setResult] = useState<RunResponse | null>(null);
  const [running, setRunning] = useState(false);

  const run = async () => {
    setRunning(true);
    setResult(await runCode(code, stdin, language));
    setRunning(false);
  };

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-line">
      <div className="flex items-center gap-2 border-b-2 border-line bg-surface px-3 py-2">
        <span className="font-mono text-xs font-bold text-muted">{language === "python" ? "main.py" : "main.cpp"}</span>
        <button onClick={() => { setCode(initialCode); setResult(null); }} className="btn ml-auto">
          {tr(ui.reset)}
        </button>
        <RunButton onClick={run} running={running} />
      </div>
      <CodeEditor language={language} value={code} onChange={setCode} height={height} />
      <div className={`grid border-t-2 border-line ${showInput ? "md:grid-cols-[1fr_2fr]" : ""}`}>
        {showInput && (
          <div className="border-b-2 border-line md:border-b-0 md:border-r-2">
            <Label>{tr(ui.input)}</Label>
            <textarea
              value={stdin}
              onChange={(e) => setStdin(e.target.value)}
              placeholder={tr(ui.inputHint)}
              className="h-24 w-full resize-none bg-bg px-4 py-2 font-mono text-sm outline-none placeholder:text-faint"
            />
          </div>
        )}
        <div>
          <Label>{tr(ui.output)}</Label>
          <OutputBox result={result} running={running} minH={96} />
        </div>
      </div>
    </div>
  );
}
