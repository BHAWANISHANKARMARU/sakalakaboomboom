import type { Metadata } from "next";
import CompilerView from "@/components/CompilerView";

export const metadata: Metadata = {
  title: "Free Online C++ Compiler and Code Editor",
  description: "Write and run C++ code online. Practice in a browser editor with standard input and instant program output.",
  alternates: { canonical: "/compiler" },
};

export default function CompilerPage() {
  return <CompilerView />;
}
