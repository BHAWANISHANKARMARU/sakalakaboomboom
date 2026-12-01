import { t, type Course } from "./types";
import { cppPart1 } from "./cpp-1";
import { cppPart2 } from "./cpp-2";
import { cppPart3 } from "./cpp-3";
import { cppPart4 } from "./cpp-4";
import { dsaA } from "./dsa-a";
import { dsaB } from "./dsa-b";
import { dsaC } from "./dsa-c";

export const courses: Course[] = [
  {
    slug: "cpp",
    emoji: "📘",
    title: t("C++ A→Z", "C++ A→Z", "C++ A→Z"),
    tagline: t(
      "Start from zero — no coding knowledge needed. Go step by step from your first Hello World to OOP, templates and modern C++.",
      "बिल्कुल ज़ीरो से शुरू करो — कोडिंग आनी ज़रूरी नहीं। पहले Hello World से लेकर OOP, टेम्पलेट और मॉडर्न C++ तक, एक-एक कदम।",
      "Bilkul zero se shuru karo — coding aani zaroori nahi. Pehle Hello World se lekar OOP, templates aur modern C++ tak, step by step.",
    ),
    level: t("Beginner → Advanced", "शुरुआती → एडवांस", "Beginner → Advanced"),
    color: "violet",
    chapters: [...cppPart1, ...cppPart2, ...cppPart3, ...cppPart4],
  },
  {
    slug: "dsa",
    emoji: "🧠",
    title: t("C++ for DSA", "DSA के लिए C++", "C++ for DSA"),
    tagline: t(
      "Only the C++ you need for DSA — not DSA itself. Starts from zero and goes up to vector, stack, queue, set, map and more, explained like to a small child.",
      "DSA के लिए ज़रूरी C++ ही — DSA खुद नहीं। बिल्कुल ज़ीरो से शुरू होकर vector, stack, queue, set, map वगैरह तक, ऐसे समझाया जैसे छोटे बच्चे को।",
      "DSA ke liye zaroori C++ hi — DSA khud nahi. Bilkul zero se shuru hoke vector, stack, queue, set, map waghera tak, aise samjhaya jaise chhote bachche ko.",
    ),
    level: t("Zero → Ready for DSA", "ज़ीरो → DSA के लिए तैयार", "Zero → DSA ke liye ready"),
    color: "emerald",
    chapters: [...dsaA, ...dsaB, ...dsaC],
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
