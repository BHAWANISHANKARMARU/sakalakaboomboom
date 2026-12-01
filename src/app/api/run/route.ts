import { NextResponse } from "next/server";

export const runtime = "nodejs";

type RunResult = { ok: boolean; stdout: string; stderr: string; compileError: string; engine: string };

const stripAnsi = (s: string) => s.replace(/\x1b\[[0-9;]*[A-Za-z]/g, "");

async function runWandbox(code: string, stdin: string): Promise<RunResult> {
  const res = await fetch("https://wandbox.org/api/compile.json", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ compiler: "gcc-13.2.0", code, stdin, options: "warning", "compiler-option-raw": "-std=c++17\n-O2" }),
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`wandbox ${res.status}`);
  const d = await res.json();
  // sandbox capacity errors are the server's fault, not the learner's code
  if (/OCI runtime error|Resource temporarily unavailable/.test(d.program_error + d.compiler_error)) throw new Error("wandbox busy");
  return {
    ok: d.status === "0" && !d.compiler_error?.includes("error"),
    stdout: d.program_output || "",
    stderr: d.program_error || (d.signal ? `Program stopped: ${d.signal}` : ""),
    compileError: d.status !== "0" || d.compiler_error?.includes("error") ? d.compiler_error || "" : "",
    engine: "wandbox",
  };
}

async function runGodbolt(code: string, stdin: string): Promise<RunResult> {
  const res = await fetch("https://godbolt.org/api/compiler/g132/compile", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      source: code,
      options: {
        userArguments: "-std=c++17 -O2 -fdiagnostics-color=never",
        executeParameters: { args: [], stdin },
        compilerOptions: { executorRequest: true },
        filters: { execute: true },
      },
    }),
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`godbolt ${res.status}`);
  const d = await res.json();
  const join = (arr?: { text: string }[]) => stripAnsi((arr || []).map((x) => x.text).join("\n"));
  const buildFailed = d.buildResult && d.buildResult.code !== 0;
  if (!buildFailed && d.didExecute === false && !d.stdout?.length) throw new Error("godbolt did not execute");
  return {
    ok: !buildFailed && d.code === 0,
    stdout: join(d.stdout) + (d.stdout?.length ? "\n" : ""),
    stderr: buildFailed ? "" : join(d.stderr),
    compileError: buildFailed ? join(d.buildResult.stderr) : "",
    engine: "godbolt",
  };
}

export async function POST(req: Request) {
  const { code, stdin = "" } = await req.json().catch(() => ({}));
  if (typeof code !== "string" || !code.trim()) {
    return NextResponse.json({ error: "No code" }, { status: 400 });
  }
  if (code.length > 50000) {
    return NextResponse.json({ error: "Code too long" }, { status: 400 });
  }
  for (const run of [runGodbolt, runWandbox]) {
    try {
      return NextResponse.json(await run(code, String(stdin)));
    } catch {
      // try the next engine
    }
  }
  return NextResponse.json(
    { error: "Compiler servers are busy right now. Please try again in a moment." },
    { status: 503 },
  );
}
