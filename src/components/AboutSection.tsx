import { Code2, Cpu, Layers } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio.config';

const PILLARS = [
  {
    icon: Layers,
    title: 'Full-Stack Architecture',
    detail:
      'End-to-end web products with React, TypeScript, Next.js, Node.js, and modern relational/NoSQL databases.',
  },
  {
    icon: Cpu,
    title: 'Applied AI & LLM Systems',
    detail:
      'Practical RAG pipelines, LangChain/LangGraph agents, and Model Context Protocol (MCP) integrations.',
  },
  {
    icon: Code2,
    title: 'Problem Solving & Systems',
    detail:
      'Strong algorithmic foundations in Java, C++, and Python paired with clean, maintainable engineering.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-zinc-200/80 py-16 sm:py-20 dark:border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
              About Me
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
              Engineering in the open, from algorithms to AI agents.
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {portfolioConfig.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-violet-500/40 dark:border-white/[0.08] dark:bg-[#111114]"
                >
                  <div>
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

