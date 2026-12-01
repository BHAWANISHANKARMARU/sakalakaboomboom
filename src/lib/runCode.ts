export type RunResponse = {
  ok?: boolean;
  stdout?: string;
  stderr?: string;
  compileError?: string;
  error?: string;
};

export async function runCode(code: string, stdin = ""): Promise<RunResponse> {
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
