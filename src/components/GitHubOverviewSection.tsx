import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ExternalLink,
  FolderGit2,
  GitFork,
  Info,
  Star,
  Trophy,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolio.config';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { formatRelativeDate, getLanguageColor } from '../utils/format';
import { TrophyHallSvg } from './village/VillageBuildings';
import {
  getGameButtonClass,
  ResourceCard,
  VillageSectionHeader,
} from './village/VillageUI';

export function GitHubOverviewSection() {
  const { profile, repos, allRawRepoCount, loading, enriching, warning, error } =
    usePortfolioData();

  const stats = useMemo(() => {
    const totalStars = repos.reduce((acc, r) => acc + r.stargazers_count, 0);
    const totalForks = repos.reduce((acc, r) => acc + r.forks_count, 0);
    const forkReposCount = repos.filter((r) => r.fork).length;
    const sourceReposCount = repos.length - forkReposCount;

    const byteTotals = new Map<string, number>();
    let totalBytes = 0;

    for (const repo of repos) {
      const entries = Object.entries(repo.languages);
      if (entries.length > 0) {
        for (const [lang, bytes] of entries) {
          byteTotals.set(lang, (byteTotals.get(lang) ?? 0) + bytes);
          totalBytes += bytes;
        }
      } else if (repo.language) {
        byteTotals.set(repo.language, (byteTotals.get(repo.language) ?? 0) + 1);
      }
    }

    const useByteWeight = totalBytes > 0;
    const denominator = Array.from(byteTotals.values()).reduce((a, b) => a + b, 0) || 1;

    const topLanguages = Array.from(byteTotals.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 7)
      .map(([name, value]) => ({
        name,
        percent: Math.round((value / denominator) * 1000) / 10,
        color: getLanguageColor(name),
      }));

    const recentUpdates = [...repos]
      .sort(
        (a, b) =>
          new Date(b.pushed_at || b.updated_at).getTime() -
          new Date(a.pushed_at || a.updated_at).getTime()
      )
      .slice(0, 5);

    return {
      totalStars,
      totalForks,
      forkReposCount,
      sourceReposCount,
      topLanguages,
      recentUpdates,
      useByteWeight,
    };
  }, [repos]);

  return (
    <section id="overview" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <VillageSectionHeader
          buildingName="Trophy Hall"
          badge="Live Telemetry"
          title="GitHub Overview & Achievements"
          description="Live repository loot, language elixir breakdown, and recent village build logs synced directly from GitHub."
          icon={<Trophy className="h-3.5 w-3.5 text-amber-300" />}
          rightSlot={
            <a
              href={profile?.html_url ?? portfolioConfig.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className={getGameButtonClass('gold', 'px-4 py-2 text-xs')}
            >
              View GitHub Profile
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          }
        />

        {warning && (
          <div className="mt-6 flex items-center gap-2.5 rounded-2xl border-2 border-amber-600/50 bg-amber-100/95 px-4 py-3 text-xs font-semibold text-amber-950 shadow dark:border-amber-500/40 dark:bg-amber-950/80 dark:text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>{warning}</span>
          </div>
        )}

        {error && !repos.length && (
          <div className="mt-6 rounded-2xl border-2 border-rose-500/50 bg-rose-100/95 px-4 py-3 text-sm font-medium text-rose-900 dark:bg-rose-950/80 dark:text-rose-200">
            Unable to compute GitHub overview: {error.message}
          </div>
        )}

        {/* Resource Vault Counters */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ResourceCard
            label="Public Repositories"
            value={loading ? '—' : profile?.public_repos ?? allRawRepoCount}
            sublabel={
              loading
                ? 'Syncing...'
                : `${stats.sourceReposCount} original · ${stats.forkReposCount} forked`
            }
            tone="gold"
            icon={<FolderGit2 className="h-4 w-4 text-amber-600 dark:text-amber-400" />}
          />

          <ResourceCard
            label="Total Stars Received"
            value={loading ? '—' : stats.totalStars}
            sublabel={`Across ${repos.length} fetched public repos`}
            tone="elixir"
            icon={<Star className="h-4 w-4 text-amber-500" />}
          />

          <ResourceCard
            label="Total Forks Received"
            value={loading ? '—' : stats.totalForks}
            sublabel="Community forks of public repos"
            tone="emerald"
            icon={<GitFork className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />}
          />

          <ResourceCard
            label="Primary Stack"
            value={loading ? '—' : stats.topLanguages[0]?.name ?? 'Multi-Language'}
            sublabel={`${stats.topLanguages.length} detected languages`}
            tone="dark-elixir"
            icon={<Activity className="h-4 w-4 text-purple-600 dark:text-purple-400" />}
          />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Elixir Language Meter */}
          <div className="stone-panel min-w-0 rounded-3xl p-5 sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-400/30 pb-3 dark:border-slate-600/40">
              <div className="flex items-center gap-2.5">
                <TrophyHallSvg className="h-9 w-9 shrink-0" />
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-amber-50">
                  Primary Programming Languages
                </h3>
              </div>
              <span className="rounded-full border border-slate-400/40 bg-white/70 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:border-slate-600 dark:bg-black/30 dark:text-amber-300">
                {enriching
                  ? 'Analyzing bytes...'
                  : stats.useByteWeight
                    ? 'By codebase size'
                    : 'By repository count'}
              </span>
            </div>

            {loading ? (
              <div className="mt-6 space-y-3">
                <div className="h-4 animate-pulse rounded-full bg-slate-300/70 dark:bg-white/[0.08]" />
                <div className="h-24 animate-pulse rounded-xl bg-slate-300/70 dark:bg-white/[0.08]" />
              </div>
            ) : stats.topLanguages.length > 0 ? (
              <>
                <div className="mt-5 flex h-4 overflow-hidden rounded-full border-2 border-slate-500/40 bg-slate-200 p-0.5 shadow-inner dark:border-slate-600 dark:bg-black/40">
                  {stats.topLanguages.map((lang) => (
                    <div
                      key={lang.name}
                      className="first:rounded-l-full last:rounded-r-full"
                      style={{
                        width: `${Math.max(lang.percent, 2)}%`,
                        backgroundColor: lang.color,
                      }}
                      title={`${lang.name}: ${lang.percent}%`}
                    />
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                  {stats.topLanguages.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex min-w-0 items-center justify-between rounded-xl border border-slate-400/35 bg-white/75 px-2.5 py-2 sm:px-3 dark:border-slate-700 dark:bg-black/25"
                    >
                      <span className="flex items-center gap-2 truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/20"
                          style={{ backgroundColor: lang.color }}
                        />
                        <span className="truncate">{lang.name}</span>
                      </span>
                      <span className="ml-2 font-mono text-[11px] font-bold text-slate-600 dark:text-amber-300">
                        {lang.percent}%
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">
                No language metadata detected across fetched repositories.
              </p>
            )}
          </div>

          {/* Recent Updates Battle Log */}
          <div className="village-panel min-w-0 rounded-3xl p-5 sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#8a572c]/25 pb-3 dark:border-amber-500/20">
              <h3 className="font-display text-base font-bold text-[#2a1a0d] dark:text-amber-50">
                Recent Repository Updates
              </h3>
              <span className="font-mono text-[11px] font-semibold text-[#8a4d09] dark:text-amber-300">
                Sorted by latest push
              </span>
            </div>

            <div className="mt-3 divide-y divide-[#8a572c]/20 dark:divide-amber-500/15">
              {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="my-2 h-10 animate-pulse rounded-lg bg-amber-900/10 dark:bg-white/[0.06]"
                    />
                  ))
                : stats.recentUpdates.map((repo) => (
                    <Link
                      key={repo.id}
                      to={`/projects/${repo.owner.login}/${repo.name}`}
                      className="group flex items-center justify-between rounded-xl px-2 py-3 transition hover:bg-amber-400/15"
                    >
                      <div className="min-w-0 pr-4">
                        <div className="flex items-center gap-2">
                          <span className="truncate font-mono text-sm font-bold text-[#2a1a0d] group-hover:text-[#b45309] dark:text-amber-50 dark:group-hover:text-amber-300">
                            {repo.name}
                          </span>
                          {repo.fork && (
                            <span className="rounded-md border border-[#8a572c]/30 bg-amber-200/60 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#5c3415] dark:bg-black/30 dark:text-amber-300">
                              fork
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[#6b4b2e] dark:text-[#c8b69b]">
                          {repo.description || repo.readme?.summary || 'Open repository details'}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        {repo.language && (
                          <span className="hidden items-center gap-1.5 text-xs font-medium text-[#5c432c] sm:inline-flex dark:text-[#e5d5bc]">
                            <span
                              className="h-2.5 w-2.5 rounded-full"
                              style={{ backgroundColor: getLanguageColor(repo.language) }}
                            />
                            {repo.language}
                          </span>
                        )}
                        <span className="font-mono text-xs font-semibold text-[#8a4d09] dark:text-amber-300">
                          {formatRelativeDate(repo.pushed_at || repo.updated_at)}
                        </span>
                      </div>
                    </Link>
                  ))}
            </div>
          </div>
        </div>

        <p className="mt-5 flex items-center gap-2 rounded-2xl border border-black/10 bg-[#f8eed7]/90 px-4 py-2.5 text-xs font-medium text-[#4a2b13] shadow-sm dark:border-white/10 dark:bg-[#1b1612]/90 dark:text-[#d6c5ad]">
          <Info className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <span>
            Metrics above are dynamically computed from fetched public GitHub repositories for{' '}
            <code className="font-mono font-bold text-[#78350f] dark:text-amber-300">
              @{portfolioConfig.githubUsername}
            </code>{' '}
            (private repositories and external contributions are not included via public unauthenticated REST endpoints).
          </span>
        </p>
      </div>
    </section>
  );
}
