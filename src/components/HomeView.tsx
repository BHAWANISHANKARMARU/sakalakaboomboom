"use client";

import { useEffect, useState } from "react";
import { readStudyState } from "@/lib/studyState";

import Link from "next/link";
import { courses } from "@/content";
import { t } from "@/content/types";
import { ui, useLang } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { useXp } from "@/lib/xp";

export default function HomeView() {
  const { tr } = useLang();
  const { stepsOf, isComplete } = useProgress();
  const { xp, streak } = useXp();
  const chaptersDone = courses.reduce((n, c) => n + c.chapters.filter((ch) => isComplete(c.slug, ch.slug)).length, 0);

  // where to continue: first unfinished chapter that was started, else chapter 1
  let resume = { course: courses[0], i: 0 };
  outer: for (const c of courses)
    for (let i = 0; i < c.chapters.length; i++)
      if (stepsOf(c.slug, c.chapters[i].slug).length > 0 && !isComplete(c.slug, c.chapters[i].slug)) {
        resume = { course: c, i };
        break outer;
      }
  const [recent, setRecent] = useState("");
  useEffect(() => setRecent(readStudyState("recent", "")), []);
  const [recentCourse, recentChapter] = recent.split("/");
  const lastCourse = courses.find((course) => course.slug === recentCourse);
  const lastIndex = lastCourse?.chapters.findIndex((chapter) => chapter.slug === recentChapter) ?? -1;
  if (lastCourse && lastIndex >= 0) resume = { course: lastCourse, i: lastIndex };
  const started = chaptersDone > 0 || xp > 0 || lastIndex >= 0;
  const rc = resume.course.chapters[resume.i];

  return (
    <div className="mx-auto max-w-[1100px] px-4 pb-24 pt-10">
      {/* greeting + continue */}
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="rounded-2xl border-2 border-line p-6 sm:p-8">
          <div className="text-4xl">👋</div>
          <h1 className="mt-3 text-3xl font-black sm:text-4xl">
            {started ? tr(t("Welcome back!", "फिर से स्वागत है!", "Welcome back!")) : tr(t("Learn C++ and Python online", "C++ और Python ऑनलाइन सीखें", "C++ aur Python online seekho"))}
          </h1>
          <p className="lesson mt-2 max-w-xl text-muted">
            {tr(t(
              "Short lessons, quick quizzes and real coding — in English, हिंदी or Hinglish. So easy that even a kid can follow.",
              "छोटे पाठ, झटपट क्विज़ और असली कोडिंग — English, हिंदी या Hinglish में। इतना आसान कि बच्चा भी समझ जाए।",
              "Chhote lessons, jhatpat quiz aur asli coding — English, हिंदी ya Hinglish me. Itna easy ki bachcha bhi samajh jaye.",
            ))}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl bg-surface p-4">
            <span className="grid h-14 w-14 place-items-center rounded-2xl border-2 border-line bg-bg text-3xl">{rc.emoji}</span>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-extrabold uppercase tracking-wide text-faint">
                {started ? tr(ui.continue) : tr(t("Start here", "यहाँ से शुरू करो", "Yahan se shuru karo"))} · {tr(resume.course.title)} · {tr(ui.chapter)} {resume.i + 1}
              </div>
              <div className="truncate text-lg font-extrabold">{tr(rc.title)}</div>
            </div>
            <Link href={`/courses/${resume.course.slug}/${rc.slug}`} className="b3 b3-green">
              {started ? tr(ui.continue) : tr(t("Start learning", "सीखना शुरू करो", "Seekhna shuru karo"))} →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
          {[
            { icon: "🔥", value: streak, label: t("day streak", "दिन लगातार", "din ki streak"), cls: "text-warn" },
            { icon: "⭐", value: xp, label: t("XP earned", "XP कमाए", "XP kamaye"), cls: "text-accent" },
            { icon: "✅", value: chaptersDone, label: t("chapters done", "चैप्टर पूरे", "chapters done"), cls: "text-ok" },
          ].map((s) => (
            <div key={s.label.en} className="flex flex-col items-center gap-1 rounded-2xl border-2 border-line p-4 text-center lg:flex-row lg:gap-4 lg:text-left">
              <span className="text-3xl">{s.icon}</span>
              <div>
                <div className={`text-2xl font-black ${s.cls}`}>{s.value}</div>
                <div className="text-xs font-bold text-muted sm:text-sm">{tr(s.label)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* courses */}
      <h2 className="mt-14 text-2xl font-black">{tr(t("Pick a course", "कोर्स चुनो", "Course chuno"))}</h2>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {courses.map((c) => {
          const done = c.chapters.filter((ch) => isComplete(c.slug, ch.slug)).length;
          const pct = Math.round((done / c.chapters.length) * 100);
          const main = c.color === "violet" ? "bg-accent" : "bg-ok";
          return (
            <Link key={c.slug} href={`/courses/${c.slug}`} className="group overflow-hidden rounded-2xl border-2 border-line border-b-[5px] transition hover:-translate-y-0.5">
              <div className={`${main} px-6 py-5 text-white`}>
                <div className="text-xs font-extrabold uppercase tracking-wide text-white/80">{tr(c.level)}</div>
                <div className="mt-1 text-2xl font-black">{tr(c.title)}</div>
              </div>
              <div className="p-6">
                <p className="leading-relaxed text-muted">{tr(c.tagline)}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {c.chapters.map((ch) => (
                    <span
                      key={ch.slug}
                      title={tr(ch.title)}
                      className={`grid h-8 w-8 place-items-center rounded-lg text-sm ${isComplete(c.slug, ch.slug) ? `${main} text-white` : "bg-surface-2"}`}
                    >
                      {isComplete(c.slug, ch.slug) ? "✓" : ch.emoji}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-3">
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-surface-2">
                    <div className={`h-full rounded-full ${main}`} style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-sm font-extrabold text-muted">
                    {done}/{c.chapters.length}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* how it works */}
      <h2 className="mt-14 text-2xl font-black">{tr(t("Every chapter in 3 steps", "हर चैप्टर 3 स्टेप में", "Har chapter 3 steps me"))}</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {[
          { icon: "📖", title: ui.learn, body: t("Read one small idea at a time and run the example code with one tap.", "एक बार में एक छोटा आइडिया पढ़ो और एक क्लिक में उदाहरण कोड चलाओ।", "Ek baar me ek chhota idea padho aur ek click me example code chalao.") },
          { icon: "🎯", title: ui.practice, body: t("Answer quick questions. Get stars and XP for every right answer.", "झटपट सवालों के जवाब दो। हर सही जवाब पर स्टार और XP पाओ।", "Jhatpat sawalon ke jawab do. Har sahi jawab pe stars aur XP pao.") },
          { icon: "💻", title: ui.task, body: t("Write real code in the editor. Submit and see instantly if it's correct.", "एडिटर में असली कोड लिखो। सबमिट करो और तुरंत देखो सही है या नहीं।", "Editor me asli code likho. Submit karo aur turant dekho sahi hai ya nahi.") },
        ].map((s, i) => (
          <div key={i} className="flex gap-4 rounded-2xl border-2 border-line p-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-surface text-2xl">{s.icon}</span>
            <div>
              <div className="font-black">
                {i + 1}. {tr(s.title)}
              </div>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{tr(s.body)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-surface px-6 py-5">
        <div>
          <div className="text-lg font-black">⚡ {tr(t("Free online C++ compiler", "मुफ़्त ऑनलाइन C++ कंपाइलर", "Free online C++ compiler"))}</div>
          <div className="text-sm font-semibold text-muted">{tr(t("Try any code you like — nothing to install.", "कोई भी कोड चलाकर देखो — कुछ इंस्टॉल नहीं करना।", "Koi bhi code chala ke dekho — kuch install nahi karna."))}</div>
        </div>
        <Link href="/compiler" className="b3 b3-blue">
          {tr(t("Open compiler", "कंपाइलर खोलो", "Compiler kholo"))}
        </Link>
      </div>
    </div>
  );
}
