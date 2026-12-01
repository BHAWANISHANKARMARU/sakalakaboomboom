import { notFound } from "next/navigation";
import { courses, getCourse } from "@/content";
import { chapterTitles } from "@/lib/site";
import ChapterView from "@/components/ChapterView";

export function generateStaticParams() {
  return courses.flatMap((c) => c.chapters.map((ch) => ({ course: c.slug, chapter: ch.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ course: string; chapter: string }> }) {
  const { course, chapter } = await params;
  const track = getCourse(course);
  const ch = track?.chapters.find((x) => x.slug === chapter);
  return ch && track ? {
    title: chapterTitles[`${course}/${chapter}`] ?? `${ch.title.en} · ${track.title.en}`,
    description: ch.intro.en.replace(/[`*]/g, ""),
    alternates: { canonical: `/courses/${course}/${chapter}` },
  } : {};
}

export default async function ChapterPage({ params }: { params: Promise<{ course: string; chapter: string }> }) {
  const { course: courseSlug, chapter } = await params;
  const course = getCourse(courseSlug);
  const index = course?.chapters.findIndex((x) => x.slug === chapter) ?? -1;
  if (!course || index < 0) notFound();
  return <ChapterView key={`${courseSlug}/${chapter}`} course={course} index={index} />;
}
