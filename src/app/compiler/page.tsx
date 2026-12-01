import type { Metadata } from "next";
import CompilerView from "@/components/CompilerView";

export const metadata: Metadata = { title: "Online C++ Compiler — C++ Seekho" };

export default function CompilerPage() {
  return <CompilerView />;
}
