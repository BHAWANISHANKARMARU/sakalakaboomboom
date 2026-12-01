"use client";

import { useEffect, useState } from "react";

type Stats = { xp: number; streak: number; lastDay: string; awarded: string[] };

const KEY = "cpp-xp";
const EVENT = "cpp-xp-change";
const empty: Stats = { xp: 0, streak: 0, lastDay: "", awarded: [] };

const dayString = (offsetDays = 0) => {
  const d = new Date(Date.now() - offsetDays * 864e5);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

function read(): Stats {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return { ...empty };
  }
}

/** Give XP once per id (so repeating a quiz doesn't farm points). Returns true if awarded. */
export function awardXp(id: string, amount: number): boolean {
  const s = read();
  if (s.awarded.includes(id)) return false;
  s.awarded.push(id);
  s.xp += amount;
  const today = dayString();
  if (s.lastDay !== today) {
    s.streak = s.lastDay === dayString(1) ? s.streak + 1 : 1;
    s.lastDay = today;
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
  window.dispatchEvent(new Event(EVENT));
  return true;
}

export function useXp() {
  const [s, setS] = useState<Stats>(empty);
  useEffect(() => {
    const sync = () => setS(read());
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const alive = s.lastDay === dayString() || s.lastDay === dayString(1);
  return { xp: s.xp, streak: alive ? s.streak : 0 };
}
