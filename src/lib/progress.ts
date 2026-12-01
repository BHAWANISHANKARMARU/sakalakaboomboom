"use client";

import { useCallback, useEffect, useState } from "react";

export type Step = "learn" | "practice" | "task";
type Progress = Record<string, Step[]>; // key: course/chapter

const KEY = "cpp-progress";
const EVENT = "cpp-progress-change";

function read(): Progress {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>({});

  useEffect(() => {
    setProgress(read());
    const sync = () => setProgress(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const markDone = useCallback((course: string, chapter: string, step: Step) => {
    const p = read();
    const k = `${course}/${chapter}`;
    const steps = new Set(p[k] || []);
    if (steps.has(step)) return;
    steps.add(step);
    p[k] = [...steps];
    try {
      localStorage.setItem(KEY, JSON.stringify(p));
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  }, []);

  const stepsOf = (course: string, chapter: string) => progress[`${course}/${chapter}`] || [];
  const isComplete = (course: string, chapter: string) => stepsOf(course, chapter).length === 3;

  return { progress, markDone, stepsOf, isComplete };
}
