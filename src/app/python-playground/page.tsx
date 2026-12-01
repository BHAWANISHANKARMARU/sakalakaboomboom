import type { Metadata } from "next";
import Playground from "@/components/Playground";

export const metadata: Metadata = {
  title: "Online Python Interpreter and Playground",
  description: "Run Python code online in your browser. Practice Python with an editable example, standard input and instant output.",
  alternates: { canonical: "/python-playground" },
};

export default function PythonPlayground() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-5 text-3xl font-black">Python Playground</h1>
      <Playground studyKey="python-playground" language="python" initialCode={'print("Hello, Python!")'} height={320} />
    </section>
  );
}
