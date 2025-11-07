/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useState } from "react";
import { gradeContent, type GradeKey } from "@/data/gradeContent";
import clsx from "classnames";

export function AIMentor() {
  const [grade, setGrade] = useState<GradeKey>("12");
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<
    Array<{ prompt: string; response: string; ts: number }>
  >([]);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ prompt, grade })
      });
      const data = (await res.json()) as { output?: string };
      const message =
        data.output ??
        "Unable to generate guidance right now. Try rephrasing your request.";
      setResponse(message);
      setHistory((prev) => [
        { prompt, response: message, ts: Date.now() },
        ...prev.slice(0, 6)
      ]);
    } catch (error) {
      setResponse(
        "Network hiccup. Please try again after checking your connection."
      );
    } finally {
      setLoading(false);
      setPrompt("");
    }
  };

  return (
    <section
      id="ai"
      className="mx-auto mt-20 flex w-full max-w-6xl flex-col gap-6 px-6 lg:flex-row"
    >
      <div className="glass-panel gradient-border flex-1 p-6">
        <p className="text-sm uppercase tracking-wide text-sky-300/80">
          AI Mentor
        </p>
        <h3 className="mt-2 text-2xl font-semibold text-slate-50">
          Get instant study nudges, revision tips, and quiz recommendations.
        </h3>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div className="flex flex-wrap gap-2 text-xs">
            {(Object.keys(gradeContent) as GradeKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setGrade(key)}
                className={clsx(
                  "rounded-full border px-3 py-1 uppercase tracking-widest transition",
                  grade === key
                    ? "border-sky-500/60 bg-sky-500/20 text-sky-100"
                    : "border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-600"
                )}
              >
                Grade {key}
              </button>
            ))}
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-slate-400">
              Ask FaceBond
            </label>
            <textarea
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="e.g. I need a quick plan to revise electrostatics in 2 days."
              className="mt-2 h-28 w-full rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-100 outline-none transition focus:border-sky-500/60"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-sky-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300"
          >
            {loading ? "Thinking..." : "Generate Guidance"}
          </button>
        </form>
        {response && (
          <div className="mt-6 rounded-2xl border border-slate-800/60 bg-slate-900/70 p-5 text-sm text-slate-200 whitespace-pre-line">
            {response}
          </div>
        )}
      </div>
      <aside className="glass-panel gradient-border w-full max-w-md flex-1 p-6">
        <p className="text-sm uppercase tracking-wide text-sky-300/80">
          Mentor History
        </p>
        <p className="mt-2 text-xs text-slate-300/80">
          Recent prompts are stored locally so you can replay tips during quick
          revision sprints.
        </p>
        <div className="mt-4 space-y-3 text-sm">
          {history.length === 0 && (
            <p className="rounded-xl border border-slate-800/60 bg-slate-900/70 p-4 text-slate-300/80">
              Ask the mentor to see suggestions logged here.
            </p>
          )}
          {history.map((item) => (
            <div
              key={item.ts}
              className="space-y-2 rounded-xl border border-slate-800/60 bg-slate-900/70 p-4"
            >
              <p className="text-xs uppercase tracking-widest text-slate-400">
                You asked
              </p>
              <p className="text-slate-100">{item.prompt}</p>
              <p className="text-xs uppercase tracking-widest text-slate-400">
                Mentor said
              </p>
              <p className="whitespace-pre-line text-slate-200">
                {item.response}
              </p>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}
