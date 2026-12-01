"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { t } from "@/content/types";
import { ui, useLang } from "@/lib/i18n";
import { runCode, type RunResponse } from "@/lib/runCode";
import { Label, OutputBox, RunButton } from "./Playground";

const CodeEditor = dynamic(() => import("./CodeEditor"), { ssr: false });

const EXAMPLES: { name: string; code: string; stdin?: string }[] = [
  {
    name: "Hello World",
    code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    cout << "Welcome to Sakalakaboomboom" << endl;
    return 0;
}`,
  },
  {
    name: "Add two numbers (input)",
    stdin: "12 30",
    code: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << "Sum = " << a + b << endl;
    return 0;
}`,
  },
  {
    name: "Multiplication table",
    stdin: "7",
    code: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= 10; i++) {
        cout << n << " x " << i << " = " << n * i << endl;
    }
    return 0;
}`,
  },
  {
    name: "Vector + sort (DSA)",
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v = {5, 2, 9, 1, 7};
    sort(v.begin(), v.end());
    for (int x : v) cout << x << " ";
    cout << endl;
    return 0;
}`,
  },
  {
    name: "Class & object (OOP)",
    code: `#include <iostream>
using namespace std;

class Dog {
public:
    string name;
    void bark() { cout << name << " says: Woof!" << endl; }
};

int main() {
    Dog d;
    d.name = "Tommy";
    d.bark();
    return 0;
}`,
  },
];

const STORE = "compiler-code";

export default function CompilerView() {
  const { tr } = useLang();
  const [code, setCode] = useState(EXAMPLES[0].code);
  const [stdin, setStdin] = useState("");
  const [result, setResult] = useState<RunResponse | null>(null);
  const [running, setRunning] = useState(false);
  const [time, setTime] = useState<number | null>(null);
  const codeRef = useRef(code);
  codeRef.current = code;

  useEffect(() => {
    try {
      const s = localStorage.getItem(STORE);
      if (s) setCode(s);
    } catch {}
  }, []);

  const update = (v: string) => {
    setCode(v);
    try {
      localStorage.setItem(STORE, v);
    } catch {}
  };

  const run = async () => {
    setRunning(true);
    const start = performance.now();
    setResult(await runCode(codeRef.current, stdin));
    setTime(Math.round(performance.now() - start));
    setRunning(false);
  };

  // Ctrl/Cmd + Enter runs the code
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        run();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="flex h-[calc(100vh-3.5rem)] min-h-[560px] flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-2">
        <h1 className="mr-3 text-[15px] font-semibold">{tr(t("Online C++ Compiler", "ऑनलाइन C++ कंपाइलर", "Online C++ Compiler"))}</h1>
        <RunButton onClick={run} running={running} />
        <button onClick={() => update(EXAMPLES[0].code)} className="btn">
          {tr(ui.reset)}
        </button>
        <select
          onChange={(e) => {
            const ex = EXAMPLES[Number(e.target.value)];
            if (!ex) return;
            update(ex.code);
            setStdin(ex.stdin || "");
            setResult(null);
            e.target.value = "";
          }}
          defaultValue=""
          className="rounded-md border border-line bg-bg px-2 py-1 text-sm outline-none"
        >
          <option value="" disabled>{tr(ui.examples)}…</option>
          {EXAMPLES.map((ex, i) => (
            <option key={ex.name} value={i}>{ex.name}</option>
          ))}
        </select>
        <span className="ml-auto hidden text-xs text-muted md:block">
          C++17 · GCC · {tr(t("Ctrl/⌘ + Enter to run · code is saved automatically", "Ctrl/⌘ + Enter से चलाओ · कोड अपने-आप सेव होता है", "Ctrl/⌘ + Enter se run · code apne aap save hota hai"))}
        </span>
      </div>

      <div className="grid min-h-0 flex-1 lg:grid-cols-[1.6fr_1fr]">
        <div className="min-h-[360px] border-b border-line lg:border-b-0 lg:border-r">
          <CodeEditor value={code} onChange={update} height="100%" />
        </div>
        <div className="flex min-h-0 flex-col">
          <Label>{tr(ui.input)}</Label>
          <textarea
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            placeholder={tr(ui.inputHint)}
            className="h-36 w-full resize-none border-b border-line bg-bg px-3 py-2 font-mono text-sm outline-none placeholder:text-faint"
          />
          <div className="flex items-center justify-between border-b border-line bg-surface px-3 py-1.5 text-xs font-semibold text-muted">
            <span>{tr(ui.output)}</span>
            {time !== null && !running && <span className="font-normal">{time} ms</span>}
          </div>
          <div className="min-h-0 flex-1 overflow-auto">
            <OutputBox result={result} running={running} minH={160} />
          </div>
        </div>
      </div>
    </div>
  );
}
