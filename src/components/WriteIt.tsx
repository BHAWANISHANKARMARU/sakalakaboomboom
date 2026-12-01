"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Blank } from "@/lib/blank";
import { starterFor } from "@/lib/blank";
import { t } from "@/content/types";
import { ui, useLang } from "@/lib/i18n";
import { runCode, sameOutput, type RunResponse } from "@/lib/runCode";
import { awardXp } from "@/lib/xp";
import { highlightCpp } from "@/lib/highlight";
import Bittu from "./Bittu";
import CodeEditor from "./CodeEditor";
import Confetti from "./Confetti";
import Rich from "./Rich";
import { proLine } from "@/lib/explainPro";
import { useExplainMode } from "@/lib/explainMode";

// same input for the learner's program and the original, so outputs can be compared
const SAMPLE_INPUT = "5\n4 8 1 9 3\n7 2";

const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
};

/** "✍️ Now you write it" — type the missing line(s) of the program you just read. */
export default function WriteIt({ code, blank }: { code: string; blank: Blank }) {
  const { tr, lang } = useLang();
  const placeholder = tr(t("write here", "यहाँ लिखो", "yahan likho"));
  const starter = useMemo(() => starterFor(code, blank, placeholder), [code, blank, placeholder]);
  const [src, setSrc] = useState(starter);
  const [busy, setBusy] = useState(false);
  const [mine, setMine] = useState<RunResponse | null>(null);
  const [verdict, setVerdict] = useState<"pass" | "fail" | "empty" | null>(null);
  const [hint, setHint] = useState(0); // 0 none, 1 first words, 2 full answer
  const [gained, setGained] = useState(false);
  const [boom, setBoom] = useState(0);
  const target = useRef<string | null>(null);
  const two = blank.lines.length > 1;
  const [explainMode] = useExplainMode();
  const descriptions = explainMode === "pro" ? blank.answer.map((a, i) => proLine(a) ?? blank.explain[i]) : blank.explain;

  // switching language changes the placeholder; reset only if the learner hasn't typed yet
  useEffect(() => {
    setSrc((cur) => (cur.includes("✍️") && verdict === null ? starter : cur));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const check = async () => {
    // did the learner add any new line? (count lines, because the answer may also appear elsewhere)
    const left = new Map<string, number>();
    for (const l of starter.split("\n")) left.set(l, (left.get(l) ?? 0) + 1);
    const typed = src.split("\n").some((l) => {
      const n = left.get(l) ?? 0;
      if (n > 0) {
        left.set(l, n - 1);
        return false;
      }
      return l.trim() !== "" && !l.includes("✍️");
    });
    if (!typed) {
      setVerdict("empty");
      return;
    }
    setBusy(true);
    setVerdict(null);
    if (target.current === null) {
      const orig = await runCode(code, SAMPLE_INPUT);
      target.current = orig.stdout ?? "";
    }
    const r = await runCode(src, SAMPLE_INPUT);
    setMine(r);
    setBusy(false);
    if (r.error) return;
    const ok = !r.compileError && sameOutput(r.stdout || "", target.current);
    setVerdict(ok ? "pass" : "fail");
    if (ok) {
      setGained(awardXp(`write:${hash(code)}`, 5));
      setBoom(Date.now());
    }
  };

  const showAnswer = () => {
    setHint(2);
    const put = (x: string) => x.replace(/^\s*\/\/ ✍️.*$/m, blank.answer.map((a) => blank.indent + a).join("\n"));
    setSrc(src.includes("✍️") ? put(src) : put(starter));
  };

  const firstWords = blank.answer.map((a) => {
    const m = a.match(/^(\S+(\s*<<|\s*>>|\s*=)?)/);
    return (m ? m[1] : a.split(" ")[0]) + " …";
  });

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-warn bg-bg">
      <Confetti fire={boom} />
      <div className="flex items-start gap-3 border-b-2 border-warn/40 bg-warn-soft p-4 sm:p-5">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-bg text-2xl">✍️</span>
        <div className="min-w-0">
          <div className="text-sm font-extrabold uppercase tracking-wide text-warn">{tr(t("Now you write it!", "अब तुम लिखो!", "Ab tum likho!"))}</div>
          <p className="mt-1 text-[1.05rem] font-semibold leading-relaxed">
            {two
              ? tr(t("2 lines are missing from this program. Write them where it says ✍️:", "इस प्रोग्राम से 2 लाइनें गायब हैं। जहाँ ✍️ लिखा है, वहाँ उन्हें लिखो:", "Is program se 2 lines gayab hain. Jahan ✍️ likha hai, wahan unhe likho:"))
              : tr(t("1 line is missing from this program. Write it where it says ✍️:", "इस प्रोग्राम से 1 लाइन गायब है। जहाँ ✍️ लिखा है, वहाँ उसे लिखो:", "Is program se 1 line gayab hai. Jahan ✍️ likha hai, wahan use likho:"))}
          </p>
          <ol className="mt-2 space-y-1.5">
            {descriptions.map((e, i) => (
              <li key={i} className="rich flex gap-2 text-[1rem] leading-relaxed">
                <span className="font-black text-warn">{two ? `${i + 1}.` : "→"}</span>
                <span>
                  <Rich text={tr(e)} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <CodeEditor value={src} onChange={setSrc} height={Math.min(Math.max(starter.split("\n").length * 22 + 30, 160), 420)} />

      <div className="flex flex-wrap items-center gap-2 border-t-2 border-line bg-surface px-3 py-2.5">
        <button onClick={check} disabled={busy} className="b3 b3-sm b3-green">
          {busy ? tr(ui.checking) : `✓ ${tr(t("Check", "जाँचो", "Check karo"))}`}
        </button>
        {hint === 0 && (
          <button onClick={() => setHint(1)} className="btn">
            💡 {tr(t("Hint", "हिंट", "Hint"))}
          </button>
        )}
        {hint >= 1 && hint < 2 && (
          <button onClick={showAnswer} className="btn">
            🔑 {tr(t("Show the line", "लाइन दिखाओ", "Line dikhao"))}
          </button>
        )}
        <button
          onClick={() => {
            setSrc(starter);
            setVerdict(null);
            setMine(null);
          }}
          className="btn ml-auto"
        >
          {tr(ui.reset)}
        </button>
      </div>

      {hint === 1 && (
        <div className="rise flex flex-wrap items-center gap-2 border-t-2 border-line px-4 py-2.5 text-[0.98rem]">
          <span className="font-bold text-muted">{tr(t("It starts like this:", "ये ऐसे शुरू होती है:", "Ye aise shuru hoti hai:"))}</span>
          {firstWords.map((w, i) => (
            <code key={i} className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-sm">
              {w}
            </code>
          ))}
        </div>
      )}
      {hint === 2 && (
        <div className="rise border-t-2 border-line px-4 py-2.5">
          <div className="text-sm font-bold text-muted">{tr(t("The missing line:", "गायब लाइन:", "Gayab line:"))}</div>
          <pre className="code mt-1 text-code-fg">{highlightCpp(blank.answer.join("\n"))}</pre>
        </div>
      )}

      {verdict === "empty" && (
        <p className="rise border-t-2 border-line bg-warn-soft px-4 py-3 font-bold text-warn">
          {tr(t("First type your line where it says ✍️, then press Check.", "पहले ✍️ वाली जगह पर अपनी लाइन लिखो, फिर जाँचो दबाओ।", "Pehle ✍️ wali jagah pe apni line likho, phir Check karo dabao."))}
        </p>
      )}

      {busy && <p className="animate-pulse border-t-2 border-line px-4 py-3 text-muted">⚙️ {tr(ui.running)}</p>}

      {verdict === "pass" && mine && (
        <div className="slide-up flex gap-3 border-t-2 border-ok bg-ok-soft p-4">
          <Bittu />
          <div className="min-w-0 flex-1">
            <div className="text-lg font-black text-ok">
              🎉 {tr(t("Shabaash! You wrote real code!", "शाबाश! तुमने असली कोड लिखा!", "Shabaash! Tumne asli code likha!"))}
              {gained && <span className="ml-2 text-base text-warn">+5 XP</span>}
            </div>
            <div className="mt-1 text-[0.98rem]">{tr(t("See what your program printed:", "देखो तुम्हारे प्रोग्राम ने क्या छापा:", "Dekho tumhare program ne kya print kiya:"))}</div>
            <pre className="code mt-2 whitespace-pre-wrap rounded-xl border-2 border-ok/40 bg-code px-4 py-2.5 text-code-fg">{mine.stdout || "(no output)"}</pre>
          </div>
        </div>
      )}

      {verdict === "fail" && mine && (
        <div className="rise flex gap-3 border-t-2 border-bad bg-bad-soft p-4">
          <Bittu />
          <div className="min-w-0 flex-1">
            <div className="font-black text-bad">
              {mine.compileError
                ? tr(t("Oops, C++ didn't understand that line. Check the spelling and the ; at the end.", "अरे, C++ को वो लाइन समझ नहीं आई। स्पेलिंग और आखिर का ; देखो।", "Arre, C++ ko wo line samajh nahi aayi. Spelling aur end ka ; dekho."))
                : tr(t("Almost! The output is a little different. Try again 💪", "लगभग! आउटपुट थोड़ा अलग है। फिर कोशिश करो 💪", "Almost! Output thoda alag hai. Phir try karo 💪"))}
            </div>
            <pre className="code mt-2 max-h-40 overflow-auto whitespace-pre-wrap rounded-xl bg-code px-4 py-2.5 text-code-fg">
              {mine.compileError ? <span className="text-bad">{mine.compileError}</span> : mine.stdout || "(no output)"}
            </pre>
            {!mine.compileError && target.current !== null && (
              <>
                <div className="mt-2 text-sm font-bold text-muted">{tr(t("It should print:", "ये छपना चाहिए:", "Ye print hona chahiye:"))}</div>
                <pre className="code mt-1 whitespace-pre-wrap rounded-xl bg-code px-4 py-2.5 text-code-fg">{target.current}</pre>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
