import { boardFeed } from "@/data/boardFeed";
import clsx from "classnames";

const gradeColors: Record<string, string> = {
  "9": "bg-emerald-500/20 text-emerald-300",
  "10": "bg-sky-500/20 text-sky-300",
  "11": "bg-amber-500/20 text-amber-200",
  "12": "bg-violet-500/20 text-violet-200",
  all: "bg-slate-700/60 text-slate-200"
};

const categoryIcons: Record<string, string> = {
  update: "📡",
  quiz: "⚡️",
  resource: "📚",
  alert: "🚨"
};

export function BoardFeed() {
  return (
    <section
      id="board"
      className="mx-auto mt-16 w-full max-w-6xl px-6 lg:grid lg:grid-cols-[0.6fr_1.4fr] lg:items-start lg:gap-10"
    >
      <div className="glass-panel gradient-border p-6">
        <h3 className="text-xl font-semibold text-slate-50">
          Telegram Broadcast Mirror
        </h3>
        <p className="mt-2 text-sm text-slate-300/90">
          AI condenses each board pulse into actionable highlights. Swipe
          through or integrate directly into your class Telegram board.
        </p>
      </div>
      <div className="mt-8 space-y-4 lg:mt-0">
        {boardFeed.map((post) => (
          <article
            key={post.id}
            className="grid gap-3 rounded-2xl border border-slate-800/60 bg-slate-900/70 p-6 transition hover:border-sky-500/60 hover:bg-slate-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-sm">
                <span className="text-xl">{categoryIcons[post.category]}</span>
                <span className="text-slate-200/90">{post.author}</span>
                <span className="text-xs text-slate-400">{post.timestamp}</span>
              </div>
              <span
                className={clsx(
                  "rounded-full px-3 py-1 text-xs uppercase tracking-widest",
                  gradeColors[post.gradeTag]
                )}
              >
                {post.gradeTag === "all" ? "All Grades" : `Grade ${post.gradeTag}`}
              </span>
            </div>
            <h4 className="text-lg font-semibold text-slate-50">{post.title}</h4>
            <p className="text-sm text-slate-300/90">{post.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
