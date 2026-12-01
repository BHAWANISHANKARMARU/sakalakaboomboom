"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ui, useLang } from "@/lib/i18n";
import { useXp } from "@/lib/xp";
import LangSwitch from "./LangSwitch";
import { siteName } from "@/lib/site";
import { courses } from "@/content";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { tr } = useLang();
  const path = usePathname();
  const { xp, streak } = useXp();

  const links = [
    ...courses.map((course) => ({ href: `/courses/${course.slug}`, label: tr(course.title) })),
    { href: "/compiler", label: tr(ui.compiler) },
    { href: "/python-playground", label: "Python Playground" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-bg">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-5 px-4">
        <Link href="/" aria-label={siteName} className="flex shrink-0 items-center gap-2 font-black">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent font-mono text-xs text-white shadow-[0_3px_0_var(--accent-dark)]">
            SB
          </span>
          <span className="hidden text-lg sm:inline">{siteName}</span>
        </Link>
        <nav className="flex min-w-0 items-center gap-1 overflow-x-auto text-sm font-bold">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`whitespace-nowrap rounded-lg px-3 py-1.5 ${(path === l.href || path.startsWith(l.href + "/")) ? "bg-accent-soft text-accent" : "text-muted hover:bg-surface hover:text-ink"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="flex items-center gap-1 text-sm font-extrabold text-warn" title="Day streak">
            🔥 {streak}
          </span>
          <span className="flex items-center gap-1 text-sm font-extrabold text-accent" title="XP">
            ⭐ {xp}
          </span>
          <div className="hidden md:block">
            <LangSwitch />
          </div>
          <ThemeToggle />
        </div>
      </div>
      <div className="flex justify-end border-t border-line px-4 py-1.5 md:hidden">
        <LangSwitch />
      </div>
    </header>
  );
}
