import { Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio.config';

export function ExperienceSection() {
  const hasExperience = portfolioConfig.experience.length > 0;
  const hasEducation = portfolioConfig.education.length > 0;

  return (
    <section
      id="experience"
      className="border-b border-zinc-200/80 py-16 sm:py-20 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
            Background
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
            Experience &amp; Education
          </h2>
          <p className="mt-3 text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
            Configurable career milestones and academic background—grounded strictly in verified entries.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Experience Column */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#111114]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400">
                <Briefcase className="h-4 w-4" />
              </span>
              <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                Experience
              </h3>
            </div>

            {hasExperience ? (
              <div className="mt-6 space-y-6 border-l border-zinc-200 pl-5 dark:border-white/[0.1]">
                {portfolioConfig.experience.map((item, idx) => (
                  <div key={`${item.organization}-${idx}`} className="relative">
                    <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-violet-500 bg-white dark:bg-[#111114]" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold text-zinc-950 dark:text-zinc-50">
                        {item.role}
                      </h4>
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-violet-600 dark:text-violet-400">
                      {item.organization}
                      {item.location ? ` · ${item.location}` : ''}
                    </p>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                      {item.summary}
                    </p>
                    {item.highlights.length > 0 && (
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-zinc-600 dark:text-zinc-400">
                        {item.highlights.map((hl, i) => (
                          <li key={i}>{hl}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-dashed border-zinc-300 bg-zinc-50/70 p-5 dark:border-white/[0.12] dark:bg-white/[0.02]">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  <Sparkles className="h-4 w-4 text-violet-500" />
                  <span>{portfolioConfig.availability.statusText}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {portfolioConfig.availability.subtext}. Explore my public repositories above and below to inspect production full-stack apps, RAG workflows, and algorithmic problem-solving directly in code.
                </p>
              </div>
            )}
          </div>

          {/* Education Column */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#111114]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400">
                <GraduationCap className="h-4 w-4" />
              </span>
              <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                Education &amp; Continuous Learning
              </h3>
            </div>

            {hasEducation ? (
              <div className="mt-6 space-y-6 border-l border-zinc-200 pl-5 dark:border-white/[0.1]">
                {portfolioConfig.education.map((edu, idx) => (
                  <div key={`${edu.institution}-${idx}`} className="relative">
                    <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-violet-500 bg-white dark:bg-[#111114]" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold text-zinc-950 dark:text-zinc-50">
                        {edu.degree}
                      </h4>
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-violet-600 dark:text-violet-400">
                      {edu.institution}
                    </p>
                    {edu.details && (
                      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                        {edu.details}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-dashed border-zinc-300 bg-zinc-50/70 p-5 dark:border-white/[0.12] dark:bg-white/[0.02]">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Self-Directed Systems, Full Stack &amp; AI Engineering
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Focused on data structures &amp; algorithms in Java/C++, distributed web architectures in TypeScript/Node.js, and modern agentic AI patterns with LangChain, LangGraph, RAG, and MCP.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

