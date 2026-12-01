import { notFound } from "next/navigation";
import { courses, getCourse } from "@/content";
import ChapterView from "@/components/ChapterView";

export function generateStaticParams() {
  return courses.flatMap((c) => c.chapters.map((ch) => ({ course: c.slug, chapter: ch.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ course: string; chapter: string }> }) {
  const { course, chapter } = await params;
  const ch = getCourse(course)?.chapters.find((x) => x.slug === chapter);
  return { title: ch ? `${ch.title.en} — Seekho` : "Seekho" };
}

export default async function ChapterPage({ params }: { params: Promise<{ course: string; chapter: string }> }) {
  const { course: courseSlug, chapter } = await params;
  const course = getCourse(courseSlug);
  const index = course?.chapters.findIndex((x) => x.slug === chapter) ?? -1;
  if (!course || index < 0) notFound();
  return <ChapterView key={`${courseSlug}/${chapter}`} course={course} index={index} />;
}
