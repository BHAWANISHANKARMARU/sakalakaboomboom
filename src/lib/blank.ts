import type { T } from "@/content/types";
import { buildSteps } from "./explain";

/**
 * Makes a small "write it yourself" exercise from a lesson program: one (or two)
 * interesting lines inside main() are taken out, and the learner types them back.
 * Correctness is checked by comparing the output with the original program.
 */
export type Blank = {
  lines: number[]; // 0-based indexes of the removed lines
  answer: string[]; // the removed lines, trimmed
  indent: string;
  explain: T[]; // what each removed line does
};

function score(s: string): number {
  if (!s.endsWith(";") || /[{}]/.test(s) || /^return\b/.test(s) || /\bcin\b|getline/.test(s)) return 0;
  if (/^(std::)?cout\s*<<\s*("\\n"|endl)\s*;$/.test(s)) return 0; // only a new line: invisible at the end
  if (/^(std::)?cout\s*<</.test(s)) return /<<\s*[A-Za-z_(]/.test(s) ? 4 : 3; // printing a value beats printing text
  if (/\.(push_back|push|insert|push_front)\(/.test(s)) return 3;
  if (/^(sort|reverse|swap)\(/.test(s)) return 3;
  if (/^(int|long long|double|char|string|bool|auto)\s+\w+\s*=/.test(s)) return 2;
  if (/^[\w.\[\]>-]+\s*([+\-*/]?=|\+\+|--)/.test(s)) return 1;
  return 0;
}

export function makeBlank(code: string): Blank | null {
  if (!code.includes("main(")) return null;
  const lines = code.split("\n");
  const mainAt = lines.findIndex((l) => /\bint main\s*\(/.test(l));
  if (mainAt < 0) return null;

  // which lines sit inside an if / else / switch block? (they may not run, so skip them)
  const inBranch: boolean[] = [];
  const stack: boolean[] = [];
  for (let i = mainAt + 1; i < lines.length; i++) {
    const s = lines[i].replace(/\/\/.*$/, "").trim();
    inBranch[i] = stack.some(Boolean) || /^(case\b|default\s*:)/.test(s);
    for (const c of s) {
      if (c === "}") stack.pop();
      if (c === "{") stack.push(/^(\}\s*)?(if|else|switch)\b/.test(s));
    }
  }

  let best = -1;
  let bestScore = 0;
  for (let i = mainAt + 1; i < lines.length; i++) {
    const s = lines[i].replace(/\/\/.*$/, "").trim();
    let sc = inBranch[i] ? 0 : score(s);
    // a new box only matters if it is used later
    const decl = s.match(/^(?:int|long long|double|char|string|bool|auto)\s+(\w+)\s*=/);
    if (decl && !new RegExp(`\\b${decl[1]}\\b`).test(lines.slice(i + 1).join("\n"))) sc = 0;
    if (sc > bestScore) {
      best = i;
      bestScore = sc;
    }
  }
  if (best < 0) return null;

  const pick = [best];
  // bigger programs: also take the next line if it is another simple statement ("do line")
  const next = best + 1;
  if (lines.length >= 10 && next < lines.length && score(lines[next].replace(/\/\/.*$/, "").trim()) >= 2) pick.push(next);

  const steps = buildSteps(code);
  const explain = pick.map((i) => steps.find((s) => s.lines.includes(i))?.text).filter(Boolean) as T[];
  if (explain.length !== pick.length) return null;

  return {
    lines: pick,
    answer: pick.map((i) => lines[i].replace(/\s*\/\/.*$/, "").trim()),
    indent: lines[best].match(/^\s*/)?.[0] ?? "    ",
    explain,
  };
}

/** The program with the chosen lines replaced by one "write here" comment. */
export function starterFor(code: string, b: Blank, placeholder: string): string {
  const lines = code.split("\n");
  const out: string[] = [];
  lines.forEach((l, i) => {
    if (i === b.lines[0]) out.push(`${b.indent}// ✍️ ${placeholder}`);
    else if (!b.lines.includes(i)) out.push(l);
  });
  return out.join("\n");
}
