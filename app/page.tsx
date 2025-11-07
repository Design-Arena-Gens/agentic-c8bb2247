/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { Header } from "@/components/Header";
import { GradeDeck } from "@/components/GradeDeck";
import { GradeDetail } from "@/components/GradeDetail";
import { QuizArena } from "@/components/QuizArena";
import { BoardFeed } from "@/components/BoardFeed";
import { AIMentor } from "@/components/AIMentor";
import { useState } from "react";
import type { GradeKey } from "@/data/gradeContent";

export default function Home() {
  const [grade, setGrade] = useState<GradeKey>("12");

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pb-20 pt-16">
        <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 lg:flex-row lg:items-center">
          <div className="flex-1">
            <div className="inline-flex items-center gap-3 rounded-full border border-sky-500/40 bg-sky-500/10 px-4 py-2 text-xs uppercase tracking-widest text-sky-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Live Telegram FaceBond
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-slate-50 md:text-5xl">
              AI-native board for Grades 9-12 with quizzes, papers, and lightning
              broadcasts.
            </h1>
            <p className="mt-4 max-w-xl text-sm text-slate-300/90">
              Navigate the Telegram-inspired feed, attack timed sprints, and let
              the FaceBond mentor craft revision micro-plans for the board exams.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs">
              {["Timed Quizzes", "Question Papers", "AI Mentor", "Board Mirror"].map(
                (pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1 text-slate-300/80"
                  >
                    {pill}
                  </span>
                )
              )}
            </div>
          </div>
          <div className="glass-panel gradient-border flex-1 p-6">
            <p className="text-xs uppercase tracking-widest text-slate-400">
              Quick Launch
            </p>
            <div className="mt-4 grid gap-4 text-sm text-slate-200">
              <a
                href="#quizzes"
                className="rounded-xl border border-sky-500/40 bg-sky-500/10 p-4 transition hover:border-sky-400 hover:text-sky-50"
              >
                🔥 Start a timed duel in the Quiz Arena
              </a>
              <a
                href="#ai"
                className="rounded-xl border border-violet-500/40 bg-violet-500/10 p-4 transition hover:border-violet-400 hover:text-violet-50"
              >
                🤖 Ask the FaceBond mentor for a revision path
              </a>
              <a
                href="#board"
                className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 transition hover:border-emerald-400 hover:text-emerald-50"
              >
                📡 Check the mirrored Telegram broadcast feed
              </a>
            </div>
          </div>
        </section>
        <GradeDeck onSelect={setGrade} activeGrade={grade} />
        <GradeDetail grade={grade} />
        <QuizArena />
        <AIMentor />
        <BoardFeed />
      </main>
    </div>
  );
}
