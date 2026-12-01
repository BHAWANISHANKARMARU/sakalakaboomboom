"use client";

import { saveStudyState, useStudyState } from "@/lib/studyState";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import type { Course } from "@/content/types";
import { ui, useLang } from "@/lib/i18n";
import { useProgress, type Step } from "@/lib/progress";
import { awardXp } from "@/lib/xp";
import LessonFlow from "./LessonFlow";
import QuizFlow from "./QuizFlow";
import { DefModal } from "./TermChips";
import { findTerms } from "@/content/glossary";
import { t } from "@/content/types";

const TaskWorkspace = dynamic(() => import("./TaskWorkspace"), { ssr: false });

export default function ChapterView({ course, index }: { course: Course; index: number }) {
  const { tr } = useLang();
  const language = course.language ?? "cpp";
  const ch = course.chapters[index];
  const next = course.chapters[index + 1];
  const { stepsOf, markDone } = useProgress();
  const done = stepsOf(course.slug, ch.slug);
  const key = `${course.slug}/${ch.slug}`;
  const [savedStep, setStep] = useStudyState<Step | null>(`${key}/step`, null);
  const step = savedStep ?? (done.includes("practice") ? "task" : done.includes("learn") ? "practice" : "learn");
  const [defsOpen, setDefsOpen] = useState(false);
  const chapterTerms = useMemo(() => {
    if (language !== "cpp") return [];
    const code = ch.learn.map((b) => (b.type === "code" ? b.code : b.type === "heading" ? "" : [...b.body.en.matchAll(/`([^`]+)`/g)].map((m) => m[1]).join("\n"))).join("\n");
    return findTerms(code);
  }, [ch, language]);
  useEffect(() => {
    saveStudyState("recent", key);
    saveStudyState(`recent/${course.slug}`, ch.slug);
  }, [key, course.slug, ch.slug]);

  const go = (s: Step) => {
    setStep(s);
    window.scrollTo({ top: 0 });
  };

  const steps: { id: Step; label: string; icon: string }[] = [
    { id: "learn", label: tr(ui.learn), icon: "📖" },
    { id: "practice", label: tr(ui.practice), icon: "🎯" },
    { id: "task", label: tr(ui.task), icon: "💻" },
  ];

  return (
    <div>
      {/* chapter bar */}
      <div className="sticky top-14 z-30 border-b-2 border-line bg-bg">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-3 px-4">
          <Link href={`/courses/${course.slug}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-xl text-muted hover:bg-surface" title={tr(course.title)}>
            ✕
          </Link>
          <div className="min-w-0">
            <div className="text-xs font-extrabold uppercase tracking-wide text-faint">
              {tr(ui.chapter)} {index + 1}
            </div>
            <div className="truncate font-extrabold">{tr(ch.title)}</div>
          </div>
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            {chapterTerms.length > 0 && (
              <button
                onClick={() => setDefsOpen(true)}
                title={tr(t("Professional definitions of this chapter", "इस चैप्टर की प्रोफ़ेशनल परिभाषाएँ", "Is chapter ki professional definitions"))}
                className="mr-1 flex items-center gap-1.5 rounded-xl border-2 border-line px-2.5 py-1.5 text-sm font-extrabold text-muted hover:border-accent hover:text-accent sm:mr-3"
              >
                📘 <span className="hidden lg:inline">{tr(t("Definitions", "परिभाषाएँ", "Definitions"))}</span>
              </button>
            )}
            {steps.map((s, i) => {
              const isDone = done.includes(s.id);
              const active = step === s.id;
              return (
                <div key={s.id} className="flex items-center gap-1 sm:gap-2">
                  {i > 0 && <span className={`hidden h-0.5 w-5 rounded sm:block ${isDone || active ? "bg-ok" : "bg-line-strong"}`} />}
                  <button
                    onClick={() => go(s.id)}
                    className={`flex items-center gap-1.5 rounded-xl border-2 px-2.5 py-1.5 text-sm font-extrabold transition ${
                      active ? "border-accent bg-accent-soft text-accent" : isDone ? "border-ok/50 text-ok" : "border-line text-muted hover:bg-surface"
                    }`}
                  >
                    <span>{isDone && !active ? "✓" : s.icon}</span>
                    <span className="hidden md:inline">{s.label}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {defsOpen && <DefModal terms={chapterTerms} onClose={() => setDefsOpen(false)} />}
      {step === "learn" && (
        <LessonFlow
          studyKey={key}
          language={language}
          ch={ch}
          onFinish={() => {
            markDone(course.slug, ch.slug, "learn");
            awardXp(`${key}/lesson`, 10);
            go("practice");
          }}
        />
      )}
      {step === "practice" && (
        <QuizFlow language={language} ch={ch} xpKey={key} onFinish={() => markDone(course.slug, ch.slug, "practice")} onGoTask={() => go("task")} />
      )}
      {step === "task" && (
        <TaskWorkspace
          language={language}
          ch={ch}
          keyPrefix={`task:${key}`}
          onPass={() => markDone(course.slug, ch.slug, "task")}
          nextHref={next ? `/courses/${course.slug}/${next.slug}` : undefined}
        />
      )}
    </div>
  );
}
