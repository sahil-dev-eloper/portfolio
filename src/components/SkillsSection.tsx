import { portfolioConfig } from '../config/portfolio.config';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-zinc-200/80 py-16 sm:py-20 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
            Technical Stack
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
            Skills &amp; Technologies
          </h2>
          <p className="mt-3 text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
            Curated core competencies across full-stack engineering, AI/LLM systems, and cloud tooling.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioConfig.skills.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-violet-500/40 dark:border-white/[0.08] dark:bg-[#111114]"
            >
              <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                {group.title}
              </h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                {group.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-zinc-200/90 bg-zinc-50 px-2.5 py-1 font-mono text-xs font-medium text-zinc-800 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-violet-500/40 dark:hover:text-violet-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

