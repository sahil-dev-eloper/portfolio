import { motion } from 'framer-motion';
import {
  BarracksSvg,
  BuilderCharacterSvg,
  BuildersHutSvg,
  ClanCastleSvg,
  GuildHallSvg,
  LaboratorySvg,
  TownHallSvg,
  TrophyHallSvg,
} from './VillageBuildings';
import { useSound } from '../../context/SoundContext';

interface BuildingNode {
  id: string;
  name: string;
  sectionLabel: string;
  targetHash: string;
  level: string;
  positionClass: string;
  renderSvg: (cls: string) => React.ReactNode;
}

const VILLAGE_NODES: BuildingNode[] = [
  {
    id: 'town-hall',
    name: 'Town Hall',
    sectionLabel: 'About Me',
    targetHash: 'about',
    level: 'TH 16',
    positionClass: 'left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 z-20',
    renderSvg: (cls) => <TownHallSvg className={cls} />,
  },
  {
    id: 'builders-hut',
    name: "Builder's Hut",
    sectionLabel: 'Projects',
    targetHash: 'projects',
    level: 'Workshop',
    positionClass: 'left-[16%] top-[27%] -translate-x-1/2 -translate-y-1/2 z-10',
    renderSvg: (cls) => <BuildersHutSvg className={cls} />,
  },
  {
    id: 'trophy-hall',
    name: 'Trophy Hall',
    sectionLabel: 'GitHub Stats',
    targetHash: 'overview',
    level: 'Telemetry',
    positionClass: 'left-[50%] top-[15%] -translate-x-1/2 -translate-y-1/2 z-10',
    renderSvg: (cls) => <TrophyHallSvg className={cls} />,
  },
  {
    id: 'laboratory',
    name: 'Laboratory',
    sectionLabel: 'AI / ML Lab',
    targetHash: 'skills',
    level: 'AI & LLM',
    positionClass: 'left-[83%] top-[27%] -translate-x-1/2 -translate-y-1/2 z-10',
    renderSvg: (cls) => <LaboratorySvg className={cls} />,
  },
  {
    id: 'barracks',
    name: 'Barracks',
    sectionLabel: 'Tech Skills',
    targetHash: 'skills',
    level: 'Stack',
    positionClass: 'left-[18%] top-[71%] -translate-x-1/2 -translate-y-1/2 z-20',
    renderSvg: (cls) => <BarracksSvg className={cls} />,
  },
  {
    id: 'clan-castle',
    name: 'Clan Castle',
    sectionLabel: 'Experience',
    targetHash: 'experience',
    level: 'Academy',
    positionClass: 'left-[52%] top-[81%] -translate-x-1/2 -translate-y-1/2 z-20',
    renderSvg: (cls) => <ClanCastleSvg className={cls} />,
  },
  {
    id: 'guild-hall',
    name: 'Guild Hall',
    sectionLabel: 'Contact',
    targetHash: 'contact',
    level: 'Dispatch',
    positionClass: 'left-[83%] top-[70%] -translate-x-1/2 -translate-y-1/2 z-20',
    renderSvg: (cls) => <GuildHallSvg className={cls} />,
  },
];

function PineTreeSvg({ className = 'w-10 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 60" fill="none" className={className} aria-hidden="true">
      <ellipse cx="24" cy="54" rx="12" ry="4" fill="rgba(0,0,0,0.22)" />
      <rect x="20" y="42" width="8" height="12" rx="2" fill="#6b3e1b" />
      <polygon points="24,4 7,30 41,30" fill="#2f855a" stroke="#1c4532" strokeWidth="1.5" />
      <polygon points="24,15 5,43 43,43" fill="#38a169" stroke="#1c4532" strokeWidth="1.5" />
    </svg>
  );
}

function BushSvg({ className = 'w-8 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 28" fill="none" className={className} aria-hidden="true">
      <ellipse cx="20" cy="24" rx="14" ry="3" fill="rgba(0,0,0,0.18)" />
      <circle cx="13" cy="16" r="8" fill="#48bb78" stroke="#22543d" strokeWidth="1.3" />
      <circle cx="27" cy="16" r="8" fill="#38a169" stroke="#22543d" strokeWidth="1.3" />
      <circle cx="20" cy="11" r="9" fill="#68d391" stroke="#22543d" strokeWidth="1.3" />
      <circle cx="16" cy="10" r="1.5" fill="#fef08a" />
      <circle cx="25" cy="14" r="1.5" fill="#f472b6" />
    </svg>
  );
}

export function VillageHeroMap() {
  const { playSound } = useSound();

  const navigateToSection = (hash: string) => {
    playSound('build');
    document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full">
      {/* Interactive Village Board */}
      <div className="relative overflow-hidden rounded-3xl border-[3px] border-[#6b3e1b] bg-gradient-to-b from-[#74c64a] via-[#5da938] to-[#4a8e2a] p-3 shadow-[inset_0_3px_0_rgba(255,255,255,0.35),0_18px_40px_rgba(0,0,0,0.35)] sm:p-5 dark:border-[#6e4526] dark:from-[#193b27] dark:via-[#143020] dark:to-[#0d2015] dark:shadow-[inset_0_2px_0_rgba(52,211,153,0.18),0_20px_45px_rgba(0,0,0,0.7)]">
        {/* Top Wooden Map Header Strip */}
        <div className="relative z-30 mb-3 flex items-center justify-between gap-2 rounded-2xl border-2 border-[#5c3314] bg-[#f8eed7]/95 px-3 py-2 shadow-md dark:border-amber-600/40 dark:bg-[#1f1914]/95">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
            <span className="font-display text-xs font-bold tracking-wide text-[#2a1a0d] sm:text-sm dark:text-amber-100">
              Interactive Portfolio Village
            </span>
          </div>
          <span className="rounded-full border border-amber-500/40 bg-amber-400/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#78350f] dark:text-amber-300">
            Click a building to enter
          </span>
        </div>

        {/* Isometric Meadow Canvas (Desktop/Tablet Interactive Map) */}
        <div className="relative hidden h-[430px] w-full overflow-hidden rounded-2xl border-2 border-[#3b7325]/60 bg-[#62ae3e]/60 md:block dark:border-emerald-900/60 dark:bg-[#11291c]/70">
          {/* Grass tile highlights & cobblestone paths */}
          <svg
            viewBox="0 0 600 430"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Meadow Clearing */}
            <ellipse cx="300" cy="215" rx="245" ry="165" fill="rgba(255,255,255,0.06)" />
            {/* Cobblestone Roads connecting Town Hall to surrounding structures */}
            <g stroke="#d6c59d" strokeWidth="14" strokeLinecap="round" strokeDasharray="10 10" opacity="0.72">
              <line x1="300" y1="190" x2="100" y2="115" />
              <line x1="300" y1="190" x2="300" y2="70" />
              <line x1="300" y1="190" x2="495" y2="115" />
              <line x1="300" y1="190" x2="110" y2="305" />
              <line x1="300" y1="190" x2="310" y2="345" />
              <line x1="300" y1="190" x2="495" y2="300" />
            </g>
            {/* Wooden Fences */}
            <g stroke="#78350f" strokeWidth="3" strokeLinecap="round" opacity="0.7">
              <line x1="25" y1="36" x2="90" y2="36" />
              <line x1="25" y1="45" x2="90" y2="45" />
              <line x1="510" y1="388" x2="575" y2="388" />
              <line x1="510" y1="397" x2="575" y2="397" />
            </g>
          </svg>

          {/* Environmental Trees, Bushes & Night Fireflies */}
          <PineTreeSvg className="pointer-events-none absolute left-3 top-3 h-12 w-10 opacity-95" />
          <PineTreeSvg className="pointer-events-none absolute right-3 top-4 h-12 w-10 opacity-95" />
          <PineTreeSvg className="pointer-events-none absolute bottom-3 left-3 h-12 w-10 opacity-95" />
          <PineTreeSvg className="pointer-events-none absolute bottom-3 right-3 h-12 w-10 opacity-95" />
          <BushSvg className="pointer-events-none absolute left-[34%] top-[24%] h-6 w-8" />
          <BushSvg className="pointer-events-none absolute right-[33%] top-[24%] h-6 w-8" />
          <BushSvg className="pointer-events-none absolute left-[35%] bottom-[22%] h-6 w-8" />
          <BushSvg className="pointer-events-none absolute right-[32%] bottom-[23%] h-6 w-8" />

          {/* Night mode glowing fireflies */}
          <span className="animate-firefly pointer-events-none absolute left-[28%] top-[44%] hidden h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_8px_#fcd34d] dark:block" />
          <span
            className="animate-firefly pointer-events-none absolute right-[28%] top-[48%] hidden h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_8px_#6ee7b7] dark:block"
            style={{ animationDelay: '1.2s' }}
          />
          <span
            className="animate-firefly pointer-events-none absolute left-[45%] top-[61%] hidden h-1.5 w-1.5 rounded-full bg-fuchsia-300 shadow-[0_0_8px_#f0abfc] dark:block"
            style={{ animationDelay: '2.1s' }}
          />

          {/* Interactive Buildings */}
          {VILLAGE_NODES.map((node, idx) => {
            const isCenter = node.id === 'town-hall';
            return (
              <motion.button
                key={node.id}
                type="button"
                onClick={() => navigateToSection(node.targetHash)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ scale: 1.09, y: -4 }}
                whileTap={{ scale: 0.96 }}
                aria-label={`${node.name} — Jump to ${node.sectionLabel}`}
                className={`group absolute flex cursor-pointer flex-col items-center focus:outline-none ${node.positionClass}`}
              >
                <div className="relative flex items-center justify-center drop-shadow-[0_10px_10px_rgba(0,0,0,0.3)]">
                  {node.renderSvg(isCenter ? 'h-28 w-28' : 'h-20 w-20')}
                </div>
                <div className="-mt-1.5 flex flex-col items-center rounded-xl border-2 border-[#5c3314] bg-[#fef7e6]/95 px-2.5 py-0.5 shadow-md transition-colors group-hover:border-amber-400 group-hover:bg-amber-100 dark:border-amber-500/40 dark:bg-[#1e1711]/95 dark:group-hover:bg-[#2d2116]">
                  <span className="whitespace-nowrap font-display text-[11px] font-bold leading-tight text-[#2a1a0d] dark:text-amber-100">
                    {node.name}
                  </span>
                  <span className="whitespace-nowrap font-mono text-[9px] font-semibold uppercase tracking-wider text-[#8a4d09] dark:text-amber-400">
                    {node.sectionLabel}
                  </span>
                </div>
              </motion.button>
            );
          })}

          {/* Builder Character patrolling beside the Town Hall */}
          <div className="animate-village-float pointer-events-none absolute left-[64%] top-[48%] z-30 flex items-end gap-1">
            <BuilderCharacterSvg className="h-14 w-14 drop-shadow-md" />
            <div className="-ml-2 mb-8 rounded-xl rounded-bl-none border-2 border-[#7a4620] bg-[#fffbeb] px-2 py-1 text-[10px] font-bold text-[#3b2311] shadow-md dark:border-amber-500/50 dark:bg-[#241a12] dark:text-amber-100">
              Ready to build!
            </div>
          </div>
        </div>

        {/* Touch-friendly Village Grid for Mobile & Small Tablets */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:hidden">
          {VILLAGE_NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => navigateToSection(node.targetHash)}
              className={`village-panel flex flex-col items-center rounded-2xl p-3 text-center transition active:scale-95 ${
                node.id === 'town-hall' ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              {node.renderSvg('h-16 w-16')}
              <span className="mt-1 font-display text-xs font-bold text-[#2a1a0d] dark:text-amber-100">
                {node.name}
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wide text-[#92400e] dark:text-amber-400">
                {node.sectionLabel}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
