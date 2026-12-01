import { notFound } from "next/navigation";
import { courses, getCourse } from "@/content";
import CourseView from "@/components/CourseView";

export function generateStaticParams() {
  return courses.map((c) => ({ course: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ course: string }> }) {
  const { course } = await params;
  const c = getCourse(course);
  return { title: c ? `${c.title.en} — C++ Seekho` : "C++ Seekho" };
}

export default async function CoursePage({ params }: { params: Promise<{ course: string }> }) {
  const { course } = await params;
  if (!getCourse(course)) notFound();
  return <CourseView slug={course} />;
}
