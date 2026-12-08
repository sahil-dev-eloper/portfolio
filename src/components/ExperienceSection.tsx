import { Briefcase, Castle, GraduationCap, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio.config';
import { ClanCastleSvg } from './village/VillageBuildings';
import { VillageSectionHeader } from './village/VillageUI';

export function ExperienceSection() {
  const hasExperience = portfolioConfig.experience.length > 0;
  const hasEducation = portfolioConfig.education.length > 0;

  return (
    <section id="experience" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <VillageSectionHeader
          buildingName="Clan Castle"
          badge="Background & Academy"
          title="Experience & Education"
          description="Clan milestones and academic training—grounded strictly in verified entries."
          icon={<Castle className="h-3.5 w-3.5 text-amber-300" />}
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Experience Column */}
          <div className="village-panel rounded-3xl p-6">
            <div className="flex items-center justify-between gap-3 border-b-2 border-[#8a572c]/20 pb-4 dark:border-amber-500/15">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#7a4620]/50 bg-gradient-to-b from-amber-300 to-amber-500 text-[#2a1a0d] shadow">
                  <Briefcase className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-[#2a1a0d] dark:text-amber-50">
                  Experience
                </h3>
              </div>
              <ClanCastleSvg className="h-12 w-12 shrink-0" />
            </div>

            {hasExperience ? (
              <div className="mt-6 space-y-6 border-l-2 border-[#8a572c]/40 pl-5 dark:border-amber-500/35">
                {portfolioConfig.experience.map((item, idx) => (
                  <div key={`${item.organization}-${idx}`} className="relative">
                    <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-[#78350f] bg-amber-400" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-bold text-[#2a1a0d] dark:text-amber-50">
                        {item.role}
                      </h4>
                      <span className="font-mono text-xs font-semibold text-[#8a4d09] dark:text-amber-300">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#92400e] dark:text-amber-400">
                      {item.organization}
                      {item.location ? ` · ${item.location}` : ''}
                    </p>
                    <p className="mt-2 text-sm text-[#4a2b13] dark:text-[#d6c5ad]">
                      {item.summary}
                    </p>
                    {item.highlights.length > 0 && (
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[#5c432c] dark:text-[#c8b69b]">
                        {item.highlights.map((hl, i) => (
                          <li key={i}>{hl}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border-2 border-dashed border-[#8a572c]/40 bg-white/65 p-5 dark:border-amber-500/30 dark:bg-black/25">
                <div className="flex items-center gap-2 text-sm font-bold text-[#2a1a0d] dark:text-amber-100">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  <span>{portfolioConfig.availability.statusText}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#5c432c] dark:text-[#d6c5ad]">
                  {portfolioConfig.availability.subtext}. Explore my public repositories above and below to inspect production full-stack apps, RAG workflows, and algorithmic problem-solving directly in code.
                </p>
              </div>
            )}
          </div>

          {/* Education Column */}
          <div className="stone-panel rounded-3xl p-6">
            <div className="flex items-center gap-3 border-b-2 border-slate-400/30 pb-4 dark:border-slate-600/40">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-slate-600/40 bg-gradient-to-b from-emerald-400 to-emerald-600 text-[#052e16] shadow">
                <GraduationCap className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-amber-50">
                Education &amp; Continuous Learning
              </h3>
            </div>

            {hasEducation ? (
              <div className="mt-6 space-y-6 border-l-2 border-slate-400/50 pl-5 dark:border-amber-500/35">
                {portfolioConfig.education.map((edu, idx) => (
                  <div key={`${edu.institution}-${idx}`} className="relative">
                    <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-slate-700 bg-emerald-400" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-bold text-slate-900 dark:text-amber-50">
                        {edu.degree}
                      </h4>
                      <span className="font-mono text-xs font-semibold text-slate-600 dark:text-amber-300">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                      {edu.institution}
                    </p>
                    {edu.details && (
                      <p className="mt-1.5 inline-block rounded-lg border border-slate-400/35 bg-white/75 px-2.5 py-0.5 font-mono text-xs font-bold text-slate-800 dark:border-slate-600 dark:bg-black/30 dark:text-amber-200">
                        {edu.details}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border-2 border-dashed border-slate-400/50 bg-white/65 p-5 dark:border-slate-600 dark:bg-black/25">
                <p className="text-sm font-bold text-slate-900 dark:text-amber-100">
                  Self-Directed Systems, Full Stack &amp; AI Engineering
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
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
