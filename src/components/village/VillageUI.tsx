import type { ReactNode } from 'react';

type ButtonVariant = 'gold' | 'elixir' | 'emerald' | 'wood' | 'stone';

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  gold: 'border-[#8a4d09] bg-gradient-to-b from-[#fcd34d] via-[#f59e0b] to-[#d97706] text-[#2b1605] shadow-[inset_0_2px_0_rgba(255,255,255,0.65),0_4px_0_#92400e,0_8px_16px_rgba(0,0,0,0.28)] hover:brightness-105 active:translate-y-[2px] active:shadow-[inset_0_2px_0_rgba(255,255,255,0.5),0_2px_0_#92400e]',
  elixir:
    'border-[#581c87] bg-gradient-to-b from-[#d946ef] via-[#a855f7] to-[#7e22ce] text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.45),0_4px_0_#4c1d95,0_8px_16px_rgba(88,28,135,0.35)] hover:brightness-110 active:translate-y-[2px] active:shadow-[inset_0_2px_0_rgba(255,255,255,0.35),0_2px_0_#4c1d95]',
  emerald:
    'border-[#14532d] bg-gradient-to-b from-[#4ade80] via-[#22c55e] to-[#15803d] text-[#052e16] shadow-[inset_0_2px_0_rgba(255,255,255,0.55),0_4px_0_#14532d,0_8px_16px_rgba(20,83,45,0.3)] hover:brightness-105 active:translate-y-[2px] active:shadow-[inset_0_2px_0_rgba(255,255,255,0.45),0_2px_0_#14532d]',
  wood: 'border-[#4a2810] bg-gradient-to-b from-[#9c6033] via-[#7c4721] to-[#5a3114] text-[#fef3c7] shadow-[inset_0_2px_0_rgba(255,224,178,0.28),0_4px_0_#381c09,0_6px_12px_rgba(0,0,0,0.25)] hover:brightness-110 active:translate-y-[2px] active:shadow-[inset_0_1px_0_rgba(255,224,178,0.2),0_2px_0_#381c09]',
  stone:
    'border-[#334155] bg-gradient-to-b from-[#f8fafc] to-[#cbd5e1] text-[#1e293b] shadow-[inset_0_2px_0_rgba(255,255,255,0.85),0_3px_0_#475569,0_6px_12px_rgba(0,0,0,0.18)] hover:brightness-105 active:translate-y-[2px] active:shadow-[0_1px_0_#475569] dark:border-[#475569] dark:from-[#334155] dark:to-[#1e293b] dark:text-[#f8fafc] dark:shadow-[inset_0_1.5px_0_rgba(255,255,255,0.16),0_3px_0_#0f172a]',
};

export function getGameButtonClass(variant: ButtonVariant = 'gold', extra = ''): string {
  return `inline-flex items-center justify-center gap-2 rounded-xl border-2 font-display font-bold tracking-wide transition-all duration-150 select-none ${BUTTON_STYLES[variant]} ${extra}`;
}

interface VillageSectionHeaderProps {
  badge: string;
  buildingName: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  rightSlot?: ReactNode;
}

export function VillageSectionHeader({
  badge,
  buildingName,
  title,
  description,
  icon,
  rightSlot,
}: VillageSectionHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="min-w-0">
        <div className="inline-flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#7a4620] bg-[#5c3314] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-200 shadow-sm dark:border-amber-500/40 dark:bg-[#2a1a0d]">
            {icon}
            <span>{buildingName}</span>
          </span>
          <span className="rounded-full border border-amber-500/40 bg-amber-100/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-900 dark:border-amber-400/30 dark:bg-amber-950/60 dark:text-amber-300">
            {badge}
          </span>
        </div>

        <h2 className="clash-title-shadow mt-3 font-clash text-3xl tracking-wide text-[#fef9ec] sm:text-4xl dark:text-amber-50">
          {title}
        </h2>

        {description && (
          <p className="mt-2 max-w-2xl rounded-xl border border-black/10 bg-[#f8eed7]/90 px-3.5 py-2 text-sm font-medium text-[#3b2311] shadow-sm sm:text-base dark:border-white/10 dark:bg-[#1b1612]/85 dark:text-[#e5d5bc]">
            {description}
          </p>
        )}
      </div>

      {rightSlot && <div className="shrink-0 self-start sm:self-end">{rightSlot}</div>}
    </div>
  );
}

export function VillageDivider() {
  return (
    <div className="relative mx-auto flex max-w-7xl items-center justify-center px-4 py-1 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="h-1 flex-1 rounded-full bg-gradient-to-r from-transparent via-[#7a4620]/45 to-[#7a4620]/70 dark:via-amber-500/25 dark:to-amber-500/45" />
      <div className="mx-3 flex items-center gap-1.5 rounded-full border-2 border-[#7a4620]/60 bg-[#e8d5ac] px-3 py-1 shadow-sm dark:border-amber-600/40 dark:bg-[#261c14]">
        <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
        <span className="h-2.5 w-2.5 rotate-45 rounded-xs bg-amber-500" />
        <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
      </div>
      <div className="h-1 flex-1 rounded-full bg-gradient-to-l from-transparent via-[#7a4620]/45 to-[#7a4620]/70 dark:via-amber-500/25 dark:to-amber-500/45" />
    </div>
  );
}

interface ResourceMeterProps {
  label: string;
  value: string | number;
  sublabel?: string;
  tone: 'gold' | 'elixir' | 'emerald' | 'dark-elixir';
  icon: ReactNode;
}

const RESOURCE_BAR_COLORS = {
  gold: 'from-amber-300 via-amber-400 to-amber-600',
  elixir: 'from-fuchsia-400 via-purple-500 to-purple-700',
  emerald: 'from-emerald-300 via-emerald-500 to-green-700',
  'dark-elixir': 'from-slate-500 via-indigo-700 to-slate-900',
};

export function ResourceCard({ label, value, sublabel, tone, icon }: ResourceMeterProps) {
  return (
    <div className="village-panel relative overflow-hidden rounded-2xl p-4 sm:p-5">
      <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${RESOURCE_BAR_COLORS[tone]}`} />
      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#6d4521] dark:text-amber-200/80">
        <span>{label}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#8a572c]/40 bg-white/70 shadow-inner dark:border-amber-500/30 dark:bg-black/30">
          {icon}
        </span>
      </div>
      <p className="mt-2 font-clash text-3xl text-[#2a1a0d] dark:text-amber-50">
        {value}
      </p>
      {sublabel && (
        <p className="mt-1 text-xs font-medium text-[#6b4b2e] dark:text-[#bfa888]">
          {sublabel}
        </p>
      )}
    </div>
  );
}
