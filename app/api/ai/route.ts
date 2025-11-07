import { NextResponse } from "next/server";
import { gradeContent, type GradeKey } from "@/data/gradeContent";
import { quizzes } from "@/data/quizzes";

const systemTips = [
  "Break problems into tiny checkpoints.",
  "Use active recall: close notes, explain aloud.",
  "Attempt a timed quiz to mimic exam pressure.",
  "Switch learning modes every 25 minutes to keep focus."
];

export async function POST(request: Request) {
  const body = await request.json();
  const { prompt, grade } = body as { prompt?: string; grade?: string };

  if (!prompt) {
    return NextResponse.json(
      { output: "I need a question or prompt to help you." },
      { status: 400 }
    );
  }

  const cleanedPrompt = String(prompt).toLowerCase();

  const allowedGrades = new Set<GradeKey>(["9", "10", "11", "12"]);
  const resolvedGrade: GradeKey | undefined = grade
    ? allowedGrades.has(grade as GradeKey)
      ? (grade as GradeKey)
      : undefined
    : undefined;

  const matches = quizzes.filter((quiz) => {
    if (resolvedGrade && quiz.grade !== resolvedGrade) return false;
    return cleanedPrompt.includes(quiz.subject.toLowerCase());
  });

  const gradeSnapshot = resolvedGrade
    ? gradeContent[resolvedGrade]
    : undefined;
  const focusPoints =
    gradeSnapshot?.focus.slice(0, 2).join("; ") ??
    "Focus on conceptual clarity + brisk practice";

  const tip =
    systemTips[Math.floor(Math.random() * systemTips.length)];

  const suggestions = matches.length
    ? matches
        .slice(0, 2)
        .map(
          (quiz) =>
            `Try the ${quiz.title} (${quiz.type === "timed" ? "Timed" : "Classic"}) in Quiz Arena.`
        )
        .join(" ")
    : "Jump into the Quiz Arena for a breakout drill aligned with your board.";

  const advisory =
    cleanedPrompt.includes("time") || cleanedPrompt.includes("timed")
      ? "Set a short timer (10-15 minutes) and track your response rhythm."
      : tip;

  const output = [
    `📌 Focus: ${focusPoints}.`,
    `🤖 Insight: ${advisory}`,
    `📚 Next Step: ${suggestions}`
  ].join("\n\n");

  return NextResponse.json({ output });
}
