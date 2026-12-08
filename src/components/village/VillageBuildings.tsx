import type { ProjectCategory } from '../../types/github';

interface BuildingSvgProps {
  className?: string;
}

/** Central Town Hall — Sahil's Core Identity & About Me */
export function TownHallSvg({ className = 'w-28 h-28' }: BuildingSvgProps) {
  return (
    <svg viewBox="0 0 140 130" fill="none" className={className} aria-hidden="true">
      {/* Ground Shadow */}
      <ellipse cx="70" cy="112" rx="52" ry="12" fill="rgba(0,0,0,0.28)" />
      {/* Stone Base Platform */}
      <polygon points="70,118 22,94 70,70 118,94" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
      <polygon points="22,94 70,118 70,108 22,84" fill="#64748b" stroke="#334155" strokeWidth="1.5" />
      <polygon points="118,94 70,118 70,108 118,84" fill="#475569" stroke="#334155" strokeWidth="1.5" />

      {/* Main Timber & Stone Walls */}
      <polygon points="32,86 70,105 70,62 32,43" fill="#e6cfa3" stroke="#5c3415" strokeWidth="2" />
      <polygon points="108,86 70,105 70,62 108,43" fill="#cfa972" stroke="#5c3415" strokeWidth="2" />
      {/* Timber Pillars */}
      <rect x="67" y="61" width="6" height="44" rx="1" fill="#7c4620" stroke="#422006" strokeWidth="1.2" />
      {/* Glowing Arched Door */}
      <path d="M51 95 V76 C51 69 61 69 61 76 V100 Z" fill="#5c3415" stroke="#2a1405" strokeWidth="1.5" />
      <path d="M53 95 V77 C53 72 59 72 59 77 V98 Z" fill="#f59e0b" opacity="0.85" />
      {/* Side Windows */}
      <rect x="82" y="66" width="12" height="14" rx="4" fill="#fbbf24" stroke="#5c3415" strokeWidth="1.5" />
      <rect x="38" y="62" width="9" height="11" rx="3" fill="#fde68a" stroke="#5c3415" strokeWidth="1.5" />

      {/* Crimson & Gold Shingled Roof */}
      <polygon points="70,18 20,48 70,70 120,48" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
      <polygon points="70,18 120,48 70,70" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="1.5" />
      {/* Gold Roof Trim */}
      <polyline points="20,48 70,70 120,48" fill="none" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
      {/* Upper Tower Turret */}
      <polygon points="56,34 70,41 70,22 56,15" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
      <polygon points="84,34 70,41 70,22 84,15" fill="#64748b" stroke="#334155" strokeWidth="1.5" />
      <polygon points="70,5 52,18 70,26 88,18" fill="#f59e0b" stroke="#78350f" strokeWidth="1.8" />
      {/* Waving Banner Flag */}
      <line x1="70" y1="5" x2="70" y2="-4" stroke="#fef3c7" strokeWidth="2" />
      <path d="M70,1 L92,5 L86,10 L92,14 L70,12 Z" fill="#fbbf24" stroke="#92400e" strokeWidth="1.2" className="animate-flag-wave" />
    </svg>
  );
}

/** Builder's Hut — Projects Workshop */
export function BuildersHutSvg({ className = 'w-24 h-24' }: BuildingSvgProps) {
  return (
    <svg viewBox="0 0 120 115" fill="none" className={className} aria-hidden="true">
      <ellipse cx="60" cy="98" rx="40" ry="10" fill="rgba(0,0,0,0.25)" />
      {/* Smoke puffs */}
      <circle cx="84" cy="24" r="4.5" fill="#e2e8f0" className="animate-smoke-puff" />
      <circle cx="88" cy="18" r="3.5" fill="#f8fafc" className="animate-smoke-puff" style={{ animationDelay: '1.1s' }} />

      {/* Chimney */}
      <rect x="78" y="28" width="11" height="24" rx="2" fill="#64748b" stroke="#334155" strokeWidth="1.5" />
      {/* Hut Base */}
      <polygon points="28,82 60,98 60,60 28,44" fill="#d97706" stroke="#451a03" strokeWidth="1.8" />
      <polygon points="92,82 60,98 60,60 92,44" fill="#b45309" stroke="#451a03" strokeWidth="1.8" />
      {/* Door & Blueprint Window */}
      <path d="M40 88 V70 C40 65 48 65 48 70 V92 Z" fill="#451a03" />
      <rect x="70" y="64" width="12" height="12" rx="2" fill="#38bdf8" stroke="#451a03" strokeWidth="1.5" />
      {/* Wood Roof */}
      <polygon points="60,22 20,48 60,66 100,48" fill="#92400e" stroke="#451a03" strokeWidth="2" />
      <polygon points="60,22 100,48 60,66" fill="#78350f" />
      <polyline points="20,48 60,66 100,48" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
      {/* Hammer Emblem */}
      <circle cx="60" cy="44" r="9" fill="#fef3c7" stroke="#78350f" strokeWidth="1.6" />
      <path d="M56 48 L64 40 M60 38 L66 44" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Barracks — Technical Skills & Core Engineering */
export function BarracksSvg({ className = 'w-24 h-24' }: BuildingSvgProps) {
  return (
    <svg viewBox="0 0 120 115" fill="none" className={className} aria-hidden="true">
      <ellipse cx="60" cy="98" rx="42" ry="10" fill="rgba(0,0,0,0.25)" />
      {/* Stone Hall */}
      <polygon points="24,80 60,98 60,56 24,38" fill="#cbd5e1" stroke="#334155" strokeWidth="1.8" />
      <polygon points="96,80 60,98 60,56 96,38" fill="#94a3b8" stroke="#334155" strokeWidth="1.8" />
      {/* Battlements */}
      <rect x="38" y="70" width="14" height="22" rx="3" fill="#451a03" stroke="#1e293b" strokeWidth="1.5" />
      <rect x="72" y="62" width="12" height="14" rx="2" fill="#fbbf24" stroke="#334155" strokeWidth="1.5" />
      {/* Red & Amber Roof */}
      <polygon points="60,20 18,44 60,64 102,44" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
      <polygon points="60,20 102,44 60,64" fill="#c2410c" />
      {/* Crossed Swords Badge */}
      <circle cx="60" cy="43" r="10" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
      <path d="M54 49 L66 37 M66 49 L54 37" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Arcane Laboratory — AI / ML & LLM Engineering */
export function LaboratorySvg({ className = 'w-24 h-24' }: BuildingSvgProps) {
  return (
    <svg viewBox="0 0 120 115" fill="none" className={className} aria-hidden="true">
      <ellipse cx="60" cy="98" rx="40" ry="10" fill="rgba(0,0,0,0.25)" />
      {/* Stone Base */}
      <polygon points="28,82 60,98 60,58 28,42" fill="#cbd5e1" stroke="#334155" strokeWidth="1.8" />
      <polygon points="92,82 60,98 60,58 92,42" fill="#94a3b8" stroke="#334155" strokeWidth="1.8" />
      {/* Elixir Tank Window */}
      <rect x="38" y="64" width="12" height="18" rx="5" fill="#d946ef" stroke="#4c1d95" strokeWidth="1.5" />
      <rect x="70" y="64" width="12" height="18" rx="5" fill="#a855f7" stroke="#4c1d95" strokeWidth="1.5" />
      {/* Arcane Roof & Crystal */}
      <polygon points="60,28 22,46 60,64 98,46" fill="#6b21a8" stroke="#3b0764" strokeWidth="2" />
      <circle cx="60" cy="34" r="14" fill="#c084fc" stroke="#581c87" strokeWidth="2" />
      <ellipse cx="55" cy="30" rx="4" ry="2.5" fill="#fae8ff" opacity="0.85" />
      {/* Sparkles */}
      <circle cx="38" cy="24" r="2.5" fill="#f0abfc" className="animate-firefly" />
      <circle cx="84" cy="22" r="2" fill="#fde047" className="animate-firefly" style={{ animationDelay: '1s' }} />
    </svg>
  );
}

/** Clan Castle — Experience & Education */
export function ClanCastleSvg({ className = 'w-24 h-24' }: BuildingSvgProps) {
  return (
    <svg viewBox="0 0 120 115" fill="none" className={className} aria-hidden="true">
      <ellipse cx="60" cy="99" rx="42" ry="10" fill="rgba(0,0,0,0.26)" />
      {/* Main Castle Keep */}
      <polygon points="26,82 60,99 60,52 26,35" fill="#e2e8f0" stroke="#334155" strokeWidth="1.8" />
      <polygon points="94,82 60,99 60,52 94,35" fill="#94a3b8" stroke="#334155" strokeWidth="1.8" />
      {/* Gate */}
      <path d="M40 90 V71 C40 65 50 65 50 71 V94 Z" fill="#7c2d12" stroke="#334155" strokeWidth="1.5" />
      {/* Top Battlements */}
      <polygon points="60,24 22,40 60,56 98,40" fill="#475569" stroke="#1e293b" strokeWidth="1.8" />
      {/* Twin Turret Towers */}
      <rect x="30" y="20" width="12" height="22" rx="2" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
      <polygon points="36,10 26,22 46,22" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1.5" />
      <rect x="78" y="20" width="12" height="22" rx="2" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
      <polygon points="84,10 74,22 94,22" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1.5" />
      {/* Clan Shield */}
      <path d="M53,36 H67 V45 C67,50 60,54 60,54 C60,54 53,50 53,45 Z" fill="#fbbf24" stroke="#78350f" strokeWidth="1.5" />
    </svg>
  );
}

/** Trophy Hall — Live GitHub Telemetry & Achievements */
export function TrophyHallSvg({ className = 'w-24 h-24' }: BuildingSvgProps) {
  return (
    <svg viewBox="0 0 120 115" fill="none" className={className} aria-hidden="true">
      <ellipse cx="60" cy="99" rx="40" ry="10" fill="rgba(0,0,0,0.25)" />
      {/* Marble Pedestal */}
      <polygon points="28,84 60,100 60,66 28,50" fill="#fef3c7" stroke="#78350f" strokeWidth="1.8" />
      <polygon points="92,84 60,100 60,66 92,50" fill="#fde68a" stroke="#78350f" strokeWidth="1.8" />
      <polygon points="60,36 28,50 60,66 92,50" fill="#fffbeb" stroke="#78350f" strokeWidth="1.6" />
      {/* Golden Trophy Cup */}
      <path d="M47 32 H73 L69 48 C68 53 52 53 51 48 Z" fill="#fbbf24" stroke="#92400e" strokeWidth="1.8" />
      <path d="M47 35 C41 35 41 44 48 44" stroke="#d97706" strokeWidth="2.2" fill="none" />
      <path d="M73 35 C79 35 79 44 72 44" stroke="#d97706" strokeWidth="2.2" fill="none" />
      <rect x="57" y="51" width="6" height="8" fill="#d97706" />
      <rect x="51" y="57" width="18" height="4" rx="1" fill="#92400e" />
      {/* Star Crest */}
      <polygon points="60,18 62.5,24 69,24.5 64,28.5 65.5,34.5 60,31 54.5,34.5 56,28.5 51,24.5 57.5,24" fill="#fef08a" stroke="#b45309" strokeWidth="1" />
    </svg>
  );
}

/** Guild Hall — Contact & Raven Post */
export function GuildHallSvg({ className = 'w-24 h-24' }: BuildingSvgProps) {
  return (
    <svg viewBox="0 0 120 115" fill="none" className={className} aria-hidden="true">
      <ellipse cx="60" cy="98" rx="40" ry="10" fill="rgba(0,0,0,0.25)" />
      {/* Warm Wood Walls */}
      <polygon points="26,82 60,98 60,58 26,42" fill="#f5deb3" stroke="#5c3415" strokeWidth="1.8" />
      <polygon points="94,82 60,98 60,58 94,42" fill="#deb887" stroke="#5c3415" strokeWidth="1.8" />
      {/* Lantern Door */}
      <path d="M40 89 V70 C40 65 49 65 49 70 V93 Z" fill="#7c4620" stroke="#3b1d08" strokeWidth="1.5" />
      <rect x="70" y="64" width="14" height="12" rx="2" fill="#fef08a" stroke="#5c3415" strokeWidth="1.5" />
      {/* Emerald Roof */}
      <polygon points="60,22 20,46 60,64 100,46" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
      <polygon points="60,22 100,46 60,64" fill="#15803d" />
      {/* Letter Emblem */}
      <rect x="50" y="37" width="20" height="14" rx="2" fill="#fffbeb" stroke="#78350f" strokeWidth="1.5" />
      <polyline points="50,38 60,46 70,38" fill="none" stroke="#d97706" strokeWidth="1.8" />
    </svg>
  );
}

/** Original Fantasy Engineer Builder Character */
export function BuilderCharacterSvg({ className = 'w-16 h-16' }: BuildingSvgProps) {
  return (
    <svg viewBox="0 0 80 86" fill="none" className={className} aria-hidden="true">
      <ellipse cx="40" cy="79" rx="18" ry="5" fill="rgba(0,0,0,0.28)" />
      {/* Boots */}
      <rect x="27" y="66" width="10" height="10" rx="3" fill="#451a03" />
      <rect x="43" y="66" width="10" height="10" rx="3" fill="#451a03" />
      {/* Leather Apron & Tunic */}
      <rect x="24" y="42" width="32" height="27" rx="8" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1.8" />
      <path d="M30 44 H50 V66 H30 Z" fill="#b45309" stroke="#451a03" strokeWidth="1.5" />
      <rect x="36" y="52" width="8" height="5" rx="1" fill="#fbbf24" />
      {/* Head */}
      <circle cx="40" cy="28" r="14" fill="#fed7aa" stroke="#7c2d12" strokeWidth="1.8" />
      {/* Eyes & Cheerful Grin */}
      <circle cx="35" cy="28" r="2" fill="#1e293b" />
      <circle cx="45" cy="28" r="2" fill="#1e293b" />
      <path d="M35 34 Q40 38 45 34" stroke="#7c2d12" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* Builder Cap */}
      <path d="M25 24 C25 14 55 14 55 24 Z" fill="#f59e0b" stroke="#78350f" strokeWidth="1.8" />
      <rect x="23" y="22" width="34" height="5" rx="2.5" fill="#fbbf24" stroke="#78350f" strokeWidth="1.5" />
      {/* Golden Wrench-Hammer in Hand */}
      <line x1="59" y1="58" x2="67" y2="34" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="61" y="29" width="13" height="7" rx="2" transform="rotate(20 61 29)" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
    </svg>
  );
}

/** Category-specific compact building illustration for Project Cards */
export function ProjectCategoryBuildingSvg({
  category,
  className = 'w-12 h-12',
}: {
  category?: ProjectCategory;
  className?: string;
}) {
  switch (category) {
    case 'Generative AI / LLM':
    case 'AI / Machine Learning':
      return <LaboratorySvg className={className} />;
    case 'Full Stack Development':
      return <TownHallSvg className={className} />;
    case 'Frontend Development':
      return <GuildHallSvg className={className} />;
    case 'Backend Development':
      return <ClanCastleSvg className={className} />;
    case 'Data Structures & Algorithms':
      return <BarracksSvg className={className} />;
    case 'Python Development':
      return <TrophyHallSvg className={className} />;
    default:
      return <BuildersHutSvg className={className} />;
  }
}
