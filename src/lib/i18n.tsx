"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang, T } from "@/content/types";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; tr: (x: T) => string };

const LangContext = createContext<Ctx>({ lang: "hg", setLang: () => {}, tr: (x) => x.hg });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("hg");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("cpp-lang") as Lang | null;
      if (saved === "en" || saved === "hi" || saved === "hg") setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("cpp-lang", l);
    } catch {}
  };

  return <LangContext.Provider value={{ lang, setLang, tr: (x) => x[lang] }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** UI strings used across the site. */
export const ui = {
  learn: { en: "Learn", hi: "पढ़ो", hg: "Padho" },
  practice: { en: "Practice", hi: "अभ्यास", hg: "Practice" },
  task: { en: "Task", hi: "टास्क", hg: "Task" },
  courses: { en: "Courses", hi: "कोर्स", hg: "Courses" },
  compiler: { en: "Compiler", hi: "कंपाइलर", hg: "Compiler" },
  home: { en: "Home", hi: "होम", hg: "Home" },
  run: { en: "Run", hi: "चलाओ", hg: "Run karo" },
  running: { en: "Running…", hi: "चल रहा है…", hg: "Chal raha hai…" },
  reset: { en: "Reset", hi: "रीसेट", hg: "Reset" },
  output: { en: "Output", hi: "आउटपुट", hg: "Output" },
  input: { en: "Input (stdin)", hi: "इनपुट (stdin)", hg: "Input (stdin)" },
  inputHint: {
    en: "Type input here if your program uses cin",
    hi: "अगर प्रोग्राम में cin है तो इनपुट यहाँ लिखो",
    hg: "Agar program me cin hai to input yahan likho",
  },
  outputEmpty: {
    en: "Press Run to see the output here",
    hi: "आउटपुट देखने के लिए 'चलाओ' दबाओ",
    hg: "Output dekhne ke liye 'Run karo' dabao",
  },
  tryThis: { en: "Try this code", hi: "यह कोड चलाकर देखो", hg: "Ye code chala ke dekho" },
  copy: { en: "Copy", hi: "कॉपी", hg: "Copy" },
  copied: { en: "Copied!", hi: "कॉपी हो गया!", hg: "Copy ho gaya!" },
  next: { en: "Next", hi: "आगे", hg: "Aage" },
  prev: { en: "Previous", hi: "पीछे", hg: "Peeche" },
  startPractice: { en: "Done reading → Start Practice", hi: "पढ़ लिया → अभ्यास शुरू करो", hg: "Padh liya → Practice shuru karo" },
  startTask: { en: "Practice done → Start Task", hi: "अभ्यास हो गया → टास्क शुरू करो", hg: "Practice ho gayi → Task shuru karo" },
  nextChapter: { en: "Next Chapter", hi: "अगला चैप्टर", hg: "Agla Chapter" },
  prevChapter: { en: "Previous Chapter", hi: "पिछला चैप्टर", hg: "Pichla Chapter" },
  correct: { en: "Correct! 🎉", hi: "सही जवाब! 🎉", hg: "Sahi jawab! 🎉" },
  wrong: { en: "Not quite — try again!", hi: "थोड़ा गलत — फिर कोशिश करो!", hg: "Thoda galat — phir try karo!" },
  quizScore: { en: "Your score", hi: "तुम्हारा स्कोर", hg: "Tumhara score" },
  tryYourself: { en: "Try it yourself", hi: "खुद करके देखो", hg: "Khud karke dekho" },
  checkAnswer: { en: "Check Answer", hi: "जवाब चेक करो", hg: "Answer check karo" },
  checking: { en: "Checking…", hi: "चेक हो रहा है…", hg: "Check ho raha hai…" },
  hint: { en: "Show Hint", hi: "हिंट देखो", hg: "Hint dekho" },
  solution: { en: "Show Solution", hi: "हल देखो", hg: "Solution dekho" },
  hideSolution: { en: "Hide Solution", hi: "हल छुपाओ", hg: "Solution chhupao" },
  expected: { en: "Expected output", hi: "आना चाहिए", hg: "Expected output" },
  yourOutput: { en: "Your output", hi: "तुम्हारा आउटपुट", hg: "Tumhara output" },
  taskPassed: { en: "Task passed! You are awesome 🏆", hi: "टास्क पास! तुम कमाल हो 🏆", hg: "Task pass! Tum kamaal ho 🏆" },
  taskFailed: {
    en: "Output doesn't match yet. Compare it with the expected output and try again 💪",
    hi: "आउटपुट अभी मैच नहीं हुआ। ऊपर वाले से मिलाओ और फिर कोशिश करो 💪",
    hg: "Output abhi match nahi hua. Expected se milao aur phir try karo 💪",
  },
  givenInput: { en: "Input given to your program", hi: "प्रोग्राम को दिया गया इनपुट", hg: "Program ko diya gaya input" },
  chapter: { en: "Chapter", hi: "चैप्टर", hg: "Chapter" },
  chapters: { en: "chapters", hi: "चैप्टर", hg: "chapters" },
  completed: { en: "completed", hi: "पूरे हुए", hg: "complete" },
  startCourse: { en: "Start Course", hi: "कोर्स शुरू करो", hg: "Course shuru karo" },
  continue: { en: "Continue", hi: "जारी रखो", hg: "Continue karo" },
  open: { en: "Open", hi: "खोलो", hg: "Kholo" },
  done: { en: "Done", hi: "पूरा", hg: "Done" },
  allCourses: { en: "All courses", hi: "सारे कोर्स", hg: "Saare courses" },
  editorLoading: { en: "Loading editor…", hi: "एडिटर लोड हो रहा है…", hg: "Editor load ho raha hai…" },
  examples: { en: "Examples", hi: "उदाहरण", hg: "Examples" },
  ofLabel: { en: "of", hi: "में से", hg: "me se" },
  markRead: { en: "Mark as read", hi: "पढ़ लिया", hg: "Padh liya" },
} satisfies Record<string, T>;
