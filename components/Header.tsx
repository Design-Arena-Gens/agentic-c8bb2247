import Link from "next/link";

const navItems = [
  { href: "#grades", label: "Grades" },
  { href: "#quizzes", label: "Quizzes" },
  { href: "#ai", label: "AI Mentor" },
  { href: "#board", label: "Board Feed" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/60 bg-slate-900/75 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-sky-400"
        >
          FaceBond Board
        </Link>
        <nav className="flex items-center gap-6 text-sm text-slate-200">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-sky-300"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
