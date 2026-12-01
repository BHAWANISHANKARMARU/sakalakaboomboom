"use client";

import { useEffect, useState } from "react";
import { readStudyState } from "@/lib/studyState";
import Link from "next/link";
import { courses, getCourse } from "@/content";
import { t } from "@/content/types";
import { ui, useLang } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";

// zig-zag offsets (px) so the path winds like a game map
const WAVE = [0, 70, 110, 70, 0, -70, -110, -70];

export default function CourseView({ slug }: { slug: string }) {
  const course = getCourse(slug)!;
  const { tr } = useLang();
  const { stepsOf, isComplete } = useProgress();
  const completed = course.chapters.filter((c) => isComplete(slug, c.slug)).length;
  const pct = Math.round((completed / course.chapters.length) * 100);
  const [recent, setRecent] = useState("");
  useEffect(() => setRecent(readStudyState(`recent/${slug}`, "")), [slug]);
  const recentIdx = course.chapters.findIndex((c) => c.slug === recent && !isComplete(slug, c.slug));
  const currentIdx = recentIdx >= 0 ? recentIdx : Math.max(0, course.chapters.findIndex((c) => !isComplete(slug, c.slug)));
  const current = course.chapters[currentIdx];

  return (
    <div className="mx-auto max-w-[1100px] overflow-x-hidden px-4 pb-24 pt-8 lg:grid lg:grid-cols-[1fr_320px] lg:gap-10">
      {/* path */}
      <div>
        <div className={`rounded-2xl px-6 py-5 text-white ${course.color === "violet" ? "bg-accent" : "bg-ok"}`}>
          <div className="text-sm font-extrabold uppercase tracking-wide text-white/80">{tr(course.level)}</div>
          <h1 className="mt-1 text-3xl font-black">{tr(course.title)}</h1>
          <p className="mt-1 max-w-2xl font-semibold text-white/90">{tr(course.tagline)}</p>
        </div>

        <ol className="relative mt-10 flex flex-col items-center">
          {course.chapters.map((c, i) => {
            const steps = stepsOf(slug, c.slug);
            const doneAll = steps.length === 3;
            const isCurrent = i === currentIdx && !doneAll;
            const x = WAVE[i % WAVE.length];
            const node = doneAll
              ? "bg-ok text-white [--b3-dark:var(--ok-dark)]"
              : isCurrent
                ? "bg-accent text-white [--b3-dark:var(--accent-dark)] pulse-ring"
                : steps.length
                  ? "bg-warn text-white [--b3-dark:var(--warn-dark)]"
                  : "bg-surface-2 text-muted [--b3-dark:var(--line-strong)]";
            return (
              <li key={c.slug} className="path-node relative flex flex-col items-center pb-8" style={{ ["--x" as string]: x }}>
                {isCurrent && (
                  <span className="pop mb-2 rounded-xl border-2 border-line bg-bg px-3 py-1 text-sm font-extrabold text-accent shadow-sm">
                    {steps.length ? tr(ui.continue) : tr(t("Start here", "यहाँ से शुरू करो", "Yahan se shuru karo"))}
                  </span>
                )}
                <Link
                  href={`/courses/${slug}/${c.slug}`}
                  className={`b3 grid !h-[72px] !w-[72px] place-items-center !rounded-full !p-0 !text-3xl ${node}`}
                  style={{ ["--lift" as string]: "6px" }}
                  title={tr(c.title)}
                >
                  {doneAll ? "✓" : c.emoji}
                </Link>
                <Link href={`/courses/${slug}/${c.slug}`} className="mt-3 max-w-[220px] text-center leading-tight hover:text-accent">
                  <span className="block text-xs font-extrabold text-faint">
                    {tr(ui.chapter)} {i + 1}
                  </span>
                  <span className="font-extrabold">{tr(c.title)}</span>
                </Link>
                <span className="mt-1.5 flex gap-1">
                  {(["learn", "practice", "task"] as const).map((s) => (
                    <span key={s} className={`h-1.5 w-4 rounded-full ${steps.includes(s) ? "bg-ok" : "bg-line-strong"}`} />
                  ))}
                </span>
              </li>
            );
          })}
          <li className="flex flex-col items-center pt-2 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full border-4 border-dashed border-line-strong text-4xl">🏆</span>
            <span className="mt-2 font-extrabold text-muted">{tr(t("Course complete!", "कोर्स पूरा!", "Course complete!"))}</span>
          </li>
        </ol>
      </div>

      {/* side panel */}
      <aside className="mt-10 lg:mt-0">
        <div className="space-y-4 lg:sticky lg:top-20">
          <div className="rounded-2xl border-2 border-line p-5">
            <div className="text-sm font-extrabold uppercase tracking-wide text-muted">{tr(t("Your progress", "तुम्हारी प्रगति", "Tumhari progress"))}</div>
            <div className="mt-2 text-4xl font-black">{pct}%</div>
            <div className="mt-3 h-3.5 overflow-hidden rounded-full bg-surface-2">
              <div className="h-full rounded-full bg-ok transition-all" style={{ width: `${pct}%` }} />
            </div>
            <div className="mt-2 text-sm font-bold text-muted">
              {completed} {tr(ui.ofLabel)} {course.chapters.length} {tr(ui.chapters)} {tr(ui.completed)}
            </div>
          </div>

          <div className="rounded-2xl border-2 border-line p-5">
            <div className="text-sm font-extrabold uppercase tracking-wide text-muted">{tr(t("Up next", "अगला", "Agla"))}</div>
            <div className="mt-2 flex items-center gap-3">
              <span className="text-3xl">{current.emoji}</span>
              <span className="font-extrabold leading-tight">{tr(current.title)}</span>
            </div>
            <Link href={`/courses/${slug}/${current.slug}`} className="b3 b3-green mt-4 w-full">
              {completed > 0 ? tr(ui.continue) : tr(ui.startCourse)}
            </Link>
          </div>

          <div className="rounded-2xl border-2 border-line p-5">
            <div className="text-sm font-extrabold uppercase tracking-wide text-muted">{tr(t("Other course", "दूसरा कोर्स", "Doosra course"))}</div>
            {courses
              .filter((c) => c.slug !== slug)
              .map((c) => (
                <Link key={c.slug} href={`/courses/${c.slug}`} className="mt-2 flex items-center justify-between font-extrabold hover:text-accent">
                  {tr(c.title)} <span>→</span>
                </Link>
              ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
