import type { Metadata } from "next";
import Playground from "@/components/Playground";

export const metadata: Metadata = { title: "Python Playground — Seekho" };

export default function PythonPlayground() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-5 text-3xl font-black">Python Playground</h1>
      <Playground studyKey="python-playground" language="python" initialCode={'print("Hello, Python!")'} height={320} />
    </section>
  );
}
