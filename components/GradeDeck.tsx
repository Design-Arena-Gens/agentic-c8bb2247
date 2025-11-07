import { gradeContent, type GradeKey } from "@/data/gradeContent";
import { useState } from "react";
import clsx from "classnames";

const gradeOrder: GradeKey[] = ["9", "10", "11", "12"];

type GradeDeckProps = {
  onSelect: (grade: GradeKey) => void;
  activeGrade: GradeKey;
};

export function GradeDeck({ onSelect, activeGrade }: GradeDeckProps) {
  return (
    <section
      id="grades"
      className="mx-auto mt-16 w-full max-w-6xl gap-10 px-6 lg:grid lg:grid-cols-[1.1fr_0.9fr]"
    >
      <div className="glass-panel gradient-border relative overflow-hidden p-8">
        <div className="relative z-10">
          <p className="text-sm uppercase tracking-wide text-sky-300/80">
            FaceBond Grades
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-50">
            Pick your board stream and unlock curated blueprints.
          </h2>
          <p className="mt-4 text-sm text-slate-300/90">
            Each grade hub syncs with the Telegram-style broadcast, delivering
            AI-personalised resources, question papers, and revision journeys.
          </p>
        </div>
        <div className="pointer-events-none absolute -bottom-16 right-0 hidden h-48 w-48 rounded-full bg-sky-500/30 blur-3xl md:block" />
      </div>
      <div className="grid gap-4">
        {gradeOrder.map((grade) => {
          const content = gradeContent[grade];
          const isActive = grade === activeGrade;

          return (
            <button
              key={grade}
              type="button"
              onClick={() => onSelect(grade)}
              className={clsx(
                "rounded-2xl border border-slate-800/70 bg-slate-900/80 p-5 text-left transition-all",
                isActive
                  ? "ring-2 ring-sky-400 shadow-lg shadow-sky-500/20"
                  : "hover:border-sky-600/40 hover:bg-slate-900"
              )}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-400">
                    Grade {grade}
                  </p>
                  <p className="mt-1 text-lg font-semibold text-slate-50">
                    {content.overview.split(" ").slice(0, 6).join(" ")}…
                  </p>
                </div>
                <span
                  className={clsx(
                    "flex h-12 w-12 items-center justify-center rounded-full border text-lg font-semibold transition-colors",
                    isActive
                      ? "border-sky-400/60 bg-sky-500/10 text-sky-300"
                      : "border-slate-700 bg-slate-800 text-slate-300"
                  )}
                >
                  {grade}
                </span>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300/90">
                {content.focus.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-slate-800/80 px-3 py-1 text-[11px]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>
    </section>
  );
}
