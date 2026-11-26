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
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolio.config';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { formatRelativeDate, getLanguageColor } from '../utils/format';

export function GitHubOverviewSection() {
  const { profile, repos, allRawRepoCount, loading, enriching, warning, error } =
    usePortfolioData();

  const stats = useMemo(() => {
    const totalStars = repos.reduce((acc, r) => acc + r.stargazers_count, 0);
    const totalForks = repos.reduce((acc, r) => acc + r.forks_count, 0);
    const forkReposCount = repos.filter((r) => r.fork).length;
    const sourceReposCount = repos.length - forkReposCount;

    // Aggregate language bytes if available, otherwise fall back to repo count per primary language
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
        // Fallback unit weight until detailed /languages completes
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
    <section
      id="overview"
      className="border-b border-zinc-200/80 py-16 sm:py-20 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
              Live Telemetry
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
              GitHub Overview
            </h2>
          </div>

          <a
            href={profile?.html_url ?? portfolioConfig.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:bg-[#111114] dark:text-zinc-200 dark:hover:border-violet-500/40 dark:hover:text-violet-400"
          >
            View GitHub Profile
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {warning && (
          <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-800 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{warning}</span>
          </div>
        )}

        {error && !repos.length && (
          <div className="mt-6 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
            Unable to compute GitHub overview: {error.message}
          </div>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#111114]">
            <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400">
              <span className="text-xs font-medium">Public Repositories</span>
              <FolderGit2 className="h-4 w-4 text-violet-500" />
            </div>
            <p className="mt-3 font-display text-3xl font-bold text-zinc-950 dark:text-zinc-50">
              {loading ? '—' : profile?.public_repos ?? allRawRepoCount}
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              {loading
                ? 'Syncing...'
                : `${stats.sourceReposCount} original · ${stats.forkReposCount} forked`}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#111114]">
            <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400">
              <span className="text-xs font-medium">Total Stars Received</span>
              <Star className="h-4 w-4 text-amber-400" />
            </div>
            <p className="mt-3 font-display text-3xl font-bold text-zinc-950 dark:text-zinc-50">
              {loading ? '—' : stats.totalStars}
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Across {repos.length} fetched public repos
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#111114]">
            <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400">
              <span className="text-xs font-medium">Total Forks Received</span>
              <GitFork className="h-4 w-4 text-emerald-500" />
            </div>
            <p className="mt-3 font-display text-3xl font-bold text-zinc-950 dark:text-zinc-50">
              {loading ? '—' : stats.totalForks}
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Community forks of public repos
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#111114]">
            <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400">
              <span className="text-xs font-medium">Primary Stack</span>
              <Activity className="h-4 w-4 text-violet-500" />
            </div>
            <p className="mt-3 font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
              {loading ? '—' : stats.topLanguages[0]?.name ?? 'Multi-Language'}
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              {stats.topLanguages.length} detected languages
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-4 sm:p-6 lg:col-span-6 dark:border-white/[0.08] dark:bg-[#111114]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                Primary Programming Languages
              </h3>
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {enriching ? 'Analyzing bytes...' : stats.useByteWeight ? 'By codebase size' : 'By repository count'}
              </span>
            </div>

            {loading ? (
              <div className="mt-6 space-y-3">
                <div className="h-3 animate-pulse rounded-full bg-zinc-200 dark:bg-white/[0.06]" />
                <div className="h-24 animate-pulse rounded-xl bg-zinc-200 dark:bg-white/[0.06]" />
              </div>
            ) : stats.topLanguages.length > 0 ? (
              <>
                <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-zinc-100 dark:bg-white/[0.05]">
                  {stats.topLanguages.map((lang) => (
                    <div
                      key={lang.name}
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
                      className="flex min-w-0 items-center justify-between rounded-xl border border-zinc-200/70 bg-zinc-50/70 px-2.5 py-2 sm:px-3 dark:border-white/[0.06] dark:bg-white/[0.02]"
                    >
                      <span className="flex items-center gap-2 truncate text-xs font-medium text-zinc-800 dark:text-zinc-200">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: lang.color }}
                        />
                        <span className="truncate">{lang.name}</span>
                      </span>
                      <span className="ml-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                        {lang.percent}%
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
                No language metadata detected across fetched repositories.
              </p>
            )}
          </div>

          <div className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-4 sm:p-6 lg:col-span-6 dark:border-white/[0.08] dark:bg-[#111114]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                Recent Repository Updates
              </h3>
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                Sorted by latest push
              </span>
            </div>

            <div className="mt-4 divide-y divide-zinc-200/70 dark:divide-white/[0.06]">
              {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="my-2 h-10 animate-pulse rounded-lg bg-zinc-200/70 dark:bg-white/[0.05]"
                    />
                  ))
                : stats.recentUpdates.map((repo) => (
                    <Link
                      key={repo.id}
                      to={`/projects/${repo.owner.login}/${repo.name}`}
                      className="group flex items-center justify-between py-3 transition first:pt-1 last:pb-0"
                    >
                      <div className="min-w-0 pr-4">
                        <div className="flex items-center gap-2">
                          <span className="truncate font-mono text-sm font-medium text-zinc-900 group-hover:text-violet-600 dark:text-zinc-100 dark:group-hover:text-violet-400">
                            {repo.name}
                          </span>
                          {repo.fork && (
                            <span className="rounded bg-zinc-200/80 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-400">
                              fork
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                          {repo.description || repo.readme?.summary || 'Open repository details'}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        {repo.language && (
                          <span className="hidden items-center gap-1.5 text-xs text-zinc-500 sm:inline-flex dark:text-zinc-400">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: getLanguageColor(repo.language) }}
                            />
                            {repo.language}
                          </span>
                        )}
                        <span className="font-mono text-xs text-zinc-400">
                          {formatRelativeDate(repo.pushed_at || repo.updated_at)}
                        </span>
                      </div>
                    </Link>
                  ))}
            </div>
          </div>
        </div>

        <p className="mt-4 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
          <Info className="h-3.5 w-3.5 shrink-0 text-violet-500" />
          <span>
            Metrics above are dynamically computed from fetched public GitHub repositories for{' '}
            <code className="font-mono text-zinc-700 dark:text-zinc-300">
              @{portfolioConfig.githubUsername}
            </code>{' '}
            (private repositories and external contributions are not included via public unauthenticated REST endpoints).
          </span>
        </p>
      </div>
    </section>
  );
}

