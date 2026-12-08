import { Code2, Cpu, Crown, Layers } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio.config';
import { TownHallSvg } from './village/VillageBuildings';
import { VillageSectionHeader } from './village/VillageUI';

const PILLARS = [
  {
    icon: Layers,
    wing: 'West Wing',
    title: 'Full-Stack Architecture',
    detail:
      'End-to-end web products with React, TypeScript, Next.js, Node.js, and modern relational/NoSQL databases.',
  },
  {
    icon: Cpu,
    wing: 'Arcane Spire',
    title: 'Applied AI & LLM Systems',
    detail:
      'Practical RAG pipelines, LangChain/LangGraph agents, and Model Context Protocol (MCP) integrations.',
  },
  {
    icon: Code2,
    wing: 'Forge Core',
    title: 'Problem Solving & Systems',
    detail:
      'Strong algorithmic foundations in Java, C++, and Python paired with clean, maintainable engineering.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <VillageSectionHeader
          buildingName="Town Hall"
          badge="About Me"
          title="Engineering in the open, from algorithms to AI agents."
          icon={<Crown className="h-3.5 w-3.5 text-amber-300" />}
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="village-panel flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="mb-5 flex items-center gap-4 border-b-2 border-[#8a572c]/20 pb-4 dark:border-amber-500/15">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-[#7a4620] bg-emerald-600/15 p-1 shadow-inner dark:border-amber-500/35">
                  <TownHallSvg className="h-14 w-14" />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#92400e] dark:text-amber-300">
                    Village Command Keep
                  </p>
                  <h3 className="font-clash text-xl text-[#2a1a0d] dark:text-amber-50">
                    Chief {portfolioConfig.name}
                  </h3>
                  <p className="text-xs font-medium text-[#6b4b2e] dark:text-[#c8b69b]">
                    {portfolioConfig.location} · Open-Source Builder
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-[#4a2b13] sm:text-base dark:text-[#e5d5bc]">
                {portfolioConfig.aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="stone-panel flex flex-col justify-between rounded-3xl p-5 transition duration-200 hover:-translate-y-1 hover:border-amber-500"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#7a4620]/50 bg-gradient-to-b from-amber-300 to-amber-500 text-[#2a1a0d] shadow">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-slate-400/40 bg-white/60 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:border-slate-600 dark:bg-black/30 dark:text-amber-300">
                        {pillar.wing}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-amber-50">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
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
