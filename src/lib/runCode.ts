import type { CodeLanguage } from "@/content/types";

export type RunResponse = {
  ok?: boolean;
  stdout?: string;
  stderr?: string;
  compileError?: string;
  error?: string;
};

export async function runCode(code: string, stdin = "", language: CodeLanguage = "cpp"): Promise<RunResponse> {
  if (language === "python") return runPython(code, stdin);
  try {
    const res = await fetch("/api/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, stdin }),
    });
    return await res.json();
  } catch {
    return { error: "Network error. Check your internet connection and try again." };
  }
}

function runPython(code: string, stdin: string): Promise<RunResponse> {
  if (!code.trim()) return Promise.resolve({ error: "No code" });
  return new Promise((resolve) => {
    let worker: Worker;
    try {
      worker = new Worker("/python-worker.js");
    } catch {
      resolve({ error: "Python could not start in this browser." });
      return;
    }
    const finish = (result: RunResponse) => {
      clearTimeout(timer);
      worker.terminate();
      resolve(result);
    };
    const timer = setTimeout(() => finish({ error: "Python timed out while loading or running your code." }), 30000);
    worker.onmessage = (event: MessageEvent<RunResponse>) => finish(event.data);
    worker.onerror = () => finish({ error: "Python could not start. Try running the code again." });
    worker.postMessage({ code, stdin });
  });
}

/** Compare outputs ignoring trailing spaces on each line and blank lines at the end. */
export function sameOutput(a: string, b: string) {
  const norm = (s: string) =>
    s
      .replace(/\r/g, "")
      .split("\n")
      .map((l) => l.trimEnd())
      .join("\n")
      .trim();
  return norm(a) === norm(b);
}
