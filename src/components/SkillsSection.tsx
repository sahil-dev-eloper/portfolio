import { FlaskConical, Swords } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio.config';
import { BarracksSvg, LaboratorySvg } from './village/VillageBuildings';
import { VillageSectionHeader } from './village/VillageUI';

export function SkillsSection() {
  return (
    <section id="skills" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <VillageSectionHeader
          buildingName="Barracks & Laboratory"
          badge="Troops & Spells"
          title="Skills & Technologies"
          description="Curated core competencies trained in the Barracks (full-stack & systems) and brewed in the Arcane Laboratory (AI & LLM engineering)."
          icon={<Swords className="h-3.5 w-3.5 text-amber-300" />}
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioConfig.skills.map((group) => {
            const isAiLab =
              group.title.toLowerCase().includes('ai') ||
              group.title.toLowerCase().includes('llm');

            return (
              <div
                key={group.title}
                className={`relative overflow-hidden rounded-3xl p-6 transition duration-200 hover:-translate-y-1 ${
                  isAiLab
                    ? 'stone-panel border-purple-500/60 dark:border-purple-500/50'
                    : 'village-panel'
                }`}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 ${
                    isAiLab
                      ? 'bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500'
                      : 'bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600'
                  }`}
                />

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                        isAiLab
                          ? 'bg-purple-500/15 text-purple-800 dark:text-purple-300'
                          : 'bg-amber-500/20 text-[#78350f] dark:text-amber-300'
                      }`}
                    >
                      {isAiLab ? (
                        <>
                          <FlaskConical className="h-3 w-3" />
                          Laboratory
                        </>
                      ) : (
                        <>
                          <Swords className="h-3 w-3" />
                          Barracks
                        </>
                      )}
                    </span>

                    <h3 className="mt-2 font-display text-lg font-bold text-[#2a1a0d] dark:text-amber-50">
                      {group.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#6b4b2e] dark:text-[#bfa888]">
                      {group.description}
                    </p>
                  </div>

                  <div className="shrink-0">
                    {isAiLab ? (
                      <LaboratorySvg className="h-14 w-14" />
                    ) : (
                      <BarracksSvg className="h-14 w-14" />
                    )}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-xl border px-2.5 py-1 font-mono text-xs font-semibold shadow-xs transition ${
                        isAiLab
                          ? 'border-purple-500/35 bg-purple-50/90 text-purple-950 hover:border-purple-500 dark:border-purple-400/30 dark:bg-purple-950/40 dark:text-purple-100'
                          : 'border-[#8a572c]/35 bg-white/80 text-[#3b2311] hover:border-amber-500 hover:bg-amber-50 dark:border-amber-500/25 dark:bg-black/30 dark:text-amber-100 dark:hover:border-amber-400'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
