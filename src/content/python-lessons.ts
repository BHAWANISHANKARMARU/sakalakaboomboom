import { t, type Chapter, type T } from "./types";

type Lesson = {
  slug: string;
  emoji: string;
  title: T;
  intro: T;
  example: string;
  quiz: { question: T; correct: T; other: T; why: T };
  exercise: T;
  starter: string;
  solution: string;
  expected: string;
  input?: string;
  hint: T;
};

export function pythonLesson(lesson: Lesson, index: number): Chapter {
  const { slug, emoji, title, intro, example, quiz, exercise, starter, solution, expected, input, hint } = lesson;
  const answer = index % 2;
  return {
    slug, emoji, title, intro,
    learn: [{ type: "code", code: example }, { type: "tip", body: quiz.why }],
    practice: [{
      q: quiz.question,
      options: answer === 0 ? [quiz.correct, quiz.other] : [quiz.other, quiz.correct],
      answer,
      why: quiz.why,
    }],
    tryIt: {
      prompt: t("Change a value in the example and predict the output before you run it.", "उदाहरण में एक मान बदलो और चलाने से पहले आउटपुट का अंदाज़ा लगाओ।", "Example mein ek value badlo aur run karne se pehle output guess karo."),
      code: example,
    },
    tasks: [{
      title,
      desc: exercise,
      starter,
      solution,
      expected,
      input,
      hint,
    }],
  };
}
