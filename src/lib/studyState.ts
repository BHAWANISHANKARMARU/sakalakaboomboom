"use client";

import { useEffect, useState, type SetStateAction } from "react";

export function readStudyState<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(`seekho-study:${key}`);
    return saved === null ? fallback : JSON.parse(saved);
  } catch {
    return fallback;
  }
}

export function saveStudyState<T>(key: string, value: T) {
  try {
    localStorage.setItem(`seekho-study:${key}`, JSON.stringify(value));
  } catch {}
}

// Callers key the owning component by chapter or exercise.
export function useStudyState<T>(key: string | undefined, fallback: T) {
  const [saved, setSaved] = useState<{ value: T; changed?: boolean }>();
  useEffect(() => {
    if (key) {
      const value = readStudyState(key, fallback);
      setSaved((current) => current ?? { value });
    }
    // The fallback is for the initial load only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (key && saved?.changed) saveStudyState(key, saved.value);
  }, [key, saved]);

  const setValue = (action: SetStateAction<T>) => {
    setSaved((current) => ({
      changed: true,
      value: typeof action === "function"
        ? (action as (value: T) => T)(current ? current.value : fallback)
        : action,
    }));
  };
  return [saved ? saved.value : fallback, setValue] as const;
}
