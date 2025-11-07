import { gradeContent, type GradeKey } from "@/data/gradeContent";

const typeLabels: Record<
  (typeof gradeContent)["9"]["resources"][number]["type"],
  string
> = {
  notes: "AI Notes",
  "question-paper": "Question Papers",
  video: "Video Capsule",
  practice: "Practice Arena"
};

type GradeDetailProps = {
  grade: GradeKey;
};

export function GradeDetail({ grade }: GradeDetailProps) {
  const content = gradeContent[grade];

  return (
    <section className="mx-auto mt-12 w-full max-w-6xl px-6">
      <div className="glass-panel gradient-border relative overflow-hidden p-8">
        <div className="relative z-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-sm uppercase tracking-wide text-sky-300/80">
              Grade {grade} Deep Dive
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-50">
              {content.overview}
            </h3>
            <p className="mt-4 text-sm text-slate-300/90">
              Stay aligned with the Telegram face bond channel—auto-synced
              broadcasts ensure you never miss an update, while AI summarises
              each drop for quick reading.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800/70 bg-slate-900/80 p-6">
            <p className="text-xs uppercase tracking-widest text-slate-400">
              Weekly Spotlight
            </p>
            <ul className="mt-3 grid gap-3 text-sm text-slate-200">
              {content.focus.map((focusPoint) => (
                <li key={focusPoint} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                  <span>{focusPoint}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {content.resources.map((resource) => (
          <a
            key={resource.title}
            href={resource.link}
            className="group relative overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-900/70 p-6 transition hover:border-sky-500/60 hover:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-slate-400">
                {typeLabels[resource.type]}
              </span>
              <span className="text-xs text-sky-400 opacity-0 transition group-hover:opacity-100">
                Open →
              </span>
            </div>
            <h4 className="mt-3 text-lg font-semibold text-slate-50">
              {resource.title}
            </h4>
            <p className="mt-2 text-sm text-slate-300/90">
              {resource.description}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
