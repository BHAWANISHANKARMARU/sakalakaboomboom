import { notFound } from "next/navigation";
import { courses, getCourse } from "@/content";
import { courseTitles } from "@/lib/site";
import CourseView from "@/components/CourseView";

export function generateStaticParams() {
  return courses.map((c) => ({ course: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ course: string }> }) {
  const { course } = await params;
  const c = getCourse(course);
  return c ? { title: courseTitles[course] ?? c.title.en, description: c.tagline.en, alternates: { canonical: `/courses/${course}` } } : {};
}

export default async function CoursePage({ params }: { params: Promise<{ course: string }> }) {
  const { course } = await params;
  if (!getCourse(course)) notFound();
  return <CourseView slug={course} />;
}
