export type Lang = "en" | "hi" | "hg";

/** Same text in English, Hindi (Devanagari) and Hinglish (Roman Hindi). */
export type T = { en: string; hi: string; hg: string };

export type LearnBlock =
  | { type: "text"; body: T }
  | { type: "heading"; body: T }
  | { type: "code"; code: string; caption?: T; runnable?: boolean }
  | { type: "tip"; body: T }
  | { type: "warn"; body: T }
  | { type: "example"; body: T }; // real-life example (story style)

export type Quiz = {
  q: T;
  options: T[];
  answer: number; // index of correct option
  why: T;
};

export type Task = {
  title: T;
  desc: T;
  starter: string;
  input?: string; // stdin fed to the program when checking
  expected: string; // expected stdout (compared after trimming)
  hint: T;
  solution: string;
};

export type Chapter = {
  slug: string;
  emoji: string;
  title: T;
  intro: T;
  learn: LearnBlock[];
  practice: Quiz[];
  tryIt?: { prompt: T; code: string }; // playground inside the practice step
  tasks: Task[];
};

export type CodeLanguage = "cpp" | "python";

export type Course = {
  language?: CodeLanguage;
  slug: string;
  emoji: string;
  title: T;
  tagline: T;
  level: T;
  color: "violet" | "emerald";
  chapters: Chapter[];
};

/** Helper so content files stay short. */
export const t = (en: string, hi: string, hg: string): T => ({ en, hi, hg });
