import type { MetadataRoute } from "next";
import { courses } from "@/content";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/compiler",
    "/python-playground",
    ...courses.flatMap((course) => [
      `/courses/${course.slug}`,
      ...course.chapters.map((chapter) => `/courses/${course.slug}/${chapter.slug}`),
    ]),
  ].map((path) => ({ url: new URL(path, siteUrl).href }));
}
