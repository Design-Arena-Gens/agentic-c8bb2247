/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { quizzes, type QuizBlueprint } from "@/data/quizzes";
import clsx from "classnames";

type SessionState = {
  quiz: QuizBlueprint;
  questionIndex: number;
  selections: Record<string, number>;
  startedAt: number;
  timeLeft?: number;
  completed: boolean;
};

const gradeFilters: Array<QuizBlueprint["grade"] | "all"> = [
  "all",
  "9",
  "10",
  "11",
  "12"
];

export function QuizArena() {
  const [filter, setFilter] =
    useState<(typeof gradeFilters)[number]>("all");
  const [session, setSession] = useState<SessionState | null>(null);
  const [tick, setTick] = useState(0);

  const filteredQuizzes = useMemo(() => {
    if (filter === "all") return quizzes;
    return quizzes.filter((item) => item.grade === filter);
  }, [filter]);

  useEffect(() => {
    if (!session?.quiz) return;
    if (session.completed) return;
    if (session.quiz.type !== "timed") return;

    const id = window.setInterval(() => setTick((v) => v + 1), 1000);
    return () => window.clearInterval(id);
  }, [session]);

  useEffect(() => {
    if (!session?.quiz || session.completed) return;
    if (session.quiz.type !== "timed") return;

    const elapsed = Math.floor((Date.now() - session.startedAt) / 1000);
    const limit = session.quiz.durationSeconds ?? 0;
    const remaining = limit - elapsed;

    if (remaining <= 0) {
      setSession((prev) =>
        prev
          ? {
              ...prev,
              timeLeft: 0,
              completed: true
            }
          : prev
      );
      return;
    }

    setSession((prev) =>
      prev
        ? {
            ...prev,
            timeLeft: remaining
          }
        : prev
    );
  }, [tick, session?.quiz, session?.questionIndex]);

  const startQuiz = useCallback((quiz: QuizBlueprint) => {
    setSession({
      quiz,
      questionIndex: 0,
      selections: {},
      startedAt: Date.now(),
      timeLeft: quiz.type === "timed" ? quiz.durationSeconds : undefined,
      completed: false
    });
  }, []);

  const selectChoice = useCallback(
    (questionId: string, choiceIndex: number) => {
      setSession((prev) =>
        prev
          ? {
              ...prev,
              selections: {
                ...prev.selections,
                [questionId]: choiceIndex
              }
            }
          : prev
      );
    },
    []
  );

  const goNext = useCallback(() => {
    setSession((prev) => {
      if (!prev) return prev;
      if (prev.questionIndex + 1 >= prev.quiz.questions.length) {
        return {
          ...prev,
          completed: true
        };
      }
      return {
        ...prev,
        questionIndex: prev.questionIndex + 1
      };
    });
  }, []);

  const goPrev = useCallback(() => {
    setSession((prev) => {
      if (!prev) return prev;
      if (prev.questionIndex === 0) return prev;
      return {
        ...prev,
        questionIndex: prev.questionIndex - 1
      };
    });
  }, []);

  const resetSession = useCallback(() => setSession(null), []);

  const renderSession = () => {
    if (!session) return null;
    const { quiz, questionIndex, selections, completed, timeLeft } = session;
    const question = quiz.questions[questionIndex];
    const selected = selections[question.id];
    const isTimed = quiz.type === "timed";

    const score = Object.entries(selections).reduce((acc, [id, choice]) => {
      const q = quiz.questions.find((ques) => ques.id === id);
      if (q && q.answer === choice) {
        return acc + 1;
      }
      return acc;
    }, 0);

    const total = quiz.questions.length;

    return (
      <div className="glass-panel gradient-border mt-8 p-6 lg:mt-0">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-400">
              {quiz.type === "timed" ? "Timed Quiz" : "Classic Quiz"}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-slate-50">
              {quiz.title}
            </h3>
            <p className="text-sm text-slate-300/90">
              Grade {quiz.grade} • {quiz.subject}
            </p>
          </div>
          {isTimed && (
            <div
              className={clsx(
                "rounded-full px-5 py-2 text-sm font-medium",
                timeLeft !== undefined && timeLeft <= 20
                  ? "bg-rose-500/20 text-rose-200"
                  : "bg-sky-500/20 text-sky-200"
              )}
            >
              {timeLeft ?? quiz.durationSeconds}s left
            </div>
          )}
        </div>

        {!completed ? (
          <>
            <div className="mt-6 rounded-2xl border border-slate-800/60 bg-slate-900/70 p-6">
              <div className="flex justify-between text-xs uppercase tracking-widest text-slate-400">
                <span>
                  Question {questionIndex + 1} of {total}
                </span>
              </div>
              <p className="mt-3 text-lg font-semibold text-slate-50">
                {question.question}
              </p>
              <div className="mt-4 grid gap-3">
                {question.choices.map((choice, index) => (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => selectChoice(question.id, index)}
                    className={clsx(
                      "rounded-xl border px-4 py-3 text-left text-sm transition",
                      selected === index
                        ? "border-sky-500/80 bg-sky-500/10 text-sky-100"
                        : "border-slate-700 bg-slate-800/60 text-slate-200 hover:border-slate-600"
                    )}
                  >
                    <span className="font-semibold">{String.fromCharCode(65 + index)}.</span>{" "}
                    {choice}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-400">
                Save your choice before proceeding.
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-500"
                  disabled={questionIndex === 0}
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="rounded-full bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-sky-400"
                >
                  {questionIndex + 1 === total ? "Finish" : "Next"}
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="mt-6 rounded-2xl border border-slate-800/60 bg-slate-900/70 p-6">
            <p className="text-sm uppercase tracking-widest text-sky-300">
              Quiz Completed
            </p>
            <h4 className="mt-3 text-3xl font-semibold text-slate-50">
              Score: {score} / {total}
            </h4>
            <p className="mt-2 text-sm text-slate-300/90">
              Review the breakdown below. Chat with the AI Mentor to convert
              mistakes into revision bites.
            </p>
            <div className="mt-5 space-y-4">
              {quiz.questions.map((item, idx) => {
                const picked = selections[item.id];
                const correct = item.answer === picked;

                return (
                  <div
                    key={item.id}
                    className={clsx(
                      "rounded-xl border p-4 text-sm",
                      correct
                        ? "border-emerald-600/50 bg-emerald-500/10"
                        : "border-rose-600/50 bg-rose-500/10"
                    )}
                  >
                    <p className="font-medium text-slate-50">
                      Q{idx + 1}. {item.question}
                    </p>
                    <p className="mt-2 text-slate-200">
                      Your answer:{" "}
                      {picked !== undefined
                        ? `${String.fromCharCode(65 + picked)}. ${
                            item.choices[picked]
                          }`
                        : "Not answered"}
                    </p>
                    {!correct && (
                      <p className="mt-1 text-slate-200">
                        Correct answer:{" "}
                        {`${String.fromCharCode(65 + item.answer)}. ${
                          item.choices[item.answer]
                        }`}
                      </p>
                    )}
                    <p className="mt-2 text-xs text-slate-100/80">
                      {item.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              onClick={resetSession}
              className="mt-6 rounded-full border border-sky-500/60 px-4 py-2 text-sm text-sky-200 transition hover:border-sky-400 hover:text-sky-100"
            >
              Back to Quiz List
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <section id="quizzes" className="mx-auto mt-20 w-full max-w-6xl px-6">
      <div className="glass-panel gradient-border p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-wide text-sky-300/80">
              Quiz Arena
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-50">
              Timed sprints and classic drills synced with your grade.
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {gradeFilters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={clsx(
                  "rounded-full border px-3 py-1 text-xs uppercase tracking-widest transition",
                  filter === item
                    ? "border-sky-500/60 bg-sky-500/20 text-sky-100"
                    : "border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-600"
                )}
              >
                {item === "all" ? "All" : `Grade ${item}`}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          {filteredQuizzes.map((quiz) => (
            <button
              key={quiz.id}
              type="button"
              onClick={() => startQuiz(quiz)}
              className={clsx(
                "w-full rounded-2xl border border-slate-800/60 bg-slate-900/70 p-6 text-left transition hover:border-sky-500/60 hover:bg-slate-900",
                session?.quiz.id === quiz.id && !session.completed
                  ? "ring-2 ring-sky-500"
                  : ""
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm text-slate-300/80">
                  Grade {quiz.grade} • {quiz.subject}
                </span>
                <span
                  className={clsx(
                    "rounded-full px-3 py-1 text-xs uppercase tracking-widest",
                    quiz.type === "timed"
                      ? "bg-rose-500/20 text-rose-200"
                      : "bg-emerald-500/20 text-emerald-200"
                  )}
                >
                  {quiz.type === "timed" ? "Timed" : "Classic"}
                </span>
              </div>
              <h4 className="mt-3 text-lg font-semibold text-slate-50">
                {quiz.title}
              </h4>
              <p className="mt-2 text-sm text-slate-300/90">
                {quiz.questions.length} questions
                {quiz.type === "timed" && quiz.durationSeconds
                  ? ` • ${quiz.durationSeconds}s`
                  : ""}
              </p>
            </button>
          ))}
        </div>
        {renderSession()}
      </div>
    </section>
  );
}
