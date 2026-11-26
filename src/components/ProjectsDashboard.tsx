import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Filter,
  FolderOpen,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolio.config';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { ALL_CATEGORIES, type ProjectCategory } from '../types/github';
import { formatResetCountdown } from '../utils/format';
import { ProjectCard } from './ProjectCard';

type SortOption = 'updated' | 'stars' | 'name';

const PAGE_SIZE = 9;

export function ProjectsDashboard() {
  const { repos, loading, enriching, error, rateLimit, refresh } = usePortfolioData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'All'>('All');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('updated');
  const [includeForks, setIncludeForks] = useState<boolean>(
    portfolioConfig.githubSettings.includeForks
  );
  const [showAll, setShowAll] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  // Base pool respecting fork toggle
  const baseRepos = useMemo(() => {
    return repos.filter((r) => (includeForks ? true : !r.fork));
  }, [repos, includeForks]);

  // Featured repositories spotlight (affecting presentation only, never excluding from main list)
  const featuredRepos = useMemo(() => {
    const order = new Map(
      portfolioConfig.githubSettings.featuredRepos.map((name, idx) => [
        name.toLowerCase(),
        idx,
      ])
    );
    const explicitlyFeatured = repos
      .filter((r) => r.isFeatured)
      .sort(
        (a, b) =>
          (order.get(a.name.toLowerCase()) ?? 999) -
          (order.get(b.name.toLowerCase()) ?? 999)
      );
    if (explicitlyFeatured.length > 0) return explicitlyFeatured;
    return baseRepos.slice(0, 3);
  }, [repos, baseRepos]);

  // Available languages across fetched repos
  const availableLanguages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of baseRepos) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([lang, count]) => ({ lang, count }));
  }, [baseRepos]);

  // Category counts for intelligent filter pills
  const categoryCounts = useMemo(() => {
    const counts = new Map<ProjectCategory, number>();
    for (const cat of ALL_CATEGORIES) counts.set(cat, 0);
    for (const repo of baseRepos) {
      for (const cat of repo.categories) {
        counts.set(cat, (counts.get(cat) ?? 0) + 1);
      }
    }
    return counts;
  }, [baseRepos]);

  const filteredAndSortedRepos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = baseRepos.filter((repo) => {
      if (selectedCategory !== 'All' && !repo.categories.includes(selectedCategory)) {
        return false;
      }

      if (selectedLanguage !== 'All') {
        const hasLang =
          repo.language === selectedLanguage ||
          Object.keys(repo.languages).includes(selectedLanguage);
        if (!hasLang) return false;
      }

      if (query) {
        const haystack = [
          repo.name,
          repo.description ?? '',
          repo.language ?? '',
          repo.topics.join(' '),
          repo.categories.join(' '),
          repo.techTags.join(' '),
          repo.readme?.summary ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'stars') {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return (
          new Date(b.pushed_at || b.updated_at).getTime() -
          new Date(a.pushed_at || a.updated_at).getTime()
        );
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return (
        new Date(b.pushed_at || b.updated_at).getTime() -
        new Date(a.pushed_at || a.updated_at).getTime()
      );
    });
  }, [baseRepos, searchQuery, selectedCategory, selectedLanguage, sortBy]);

  const displayedRepos = showAll
    ? filteredAndSortedRepos
    : filteredAndSortedRepos.slice(0, visibleCount);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedLanguage !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedLanguage('All');
    setSortBy('updated');
  };

  return (
    <section
      id="projects"
      className="border-b border-zinc-200/80 py-16 sm:py-20 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
              Dynamic Repository Explorer
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
              Projects &amp; Public Repositories
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
              Every public repository is fetched live from GitHub, categorized dynamically, and inspectable with full README documentation.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {enriching && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-[11px] text-violet-600 dark:text-violet-300">
                <RefreshCw className="h-3 w-3 animate-spin" />
                Enriching READMEs &amp; stacks
              </span>
            )}
          </div>
        </div>

        {/* Error / Rate Limit State */}
        {error && repos.length === 0 && !loading && (
          <div className="mt-8 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
              <div className="flex-1">
                <h3 className="font-display text-base font-semibold text-rose-900 dark:text-rose-200">
                  {error.isRateLimit
                    ? 'GitHub API Rate Limit Reached'
                    : 'Failed to Load Public Repositories'}
                </h3>
                <p className="mt-1 text-sm text-rose-700 dark:text-rose-300">
                  {error.message}
                  {error.isRateLimit && rateLimit?.resetAt
                    ? ` Rate limit resets in ~${formatResetCountdown(rateLimit.resetAt)}.`
                    : ''}
                </p>
                <button
                  type="button"
                  onClick={() => void refresh()}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-500"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Retry Sync
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Featured Spotlight */}
        {!loading && featuredRepos.length > 0 && !hasActiveFilters && (
          <div className="mt-10">
            <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                <Sparkles className="h-4 w-4 text-violet-500" />
                Featured Spotlight
              </h3>
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {featuredRepos.length} highlighted · all {baseRepos.length} discoverable below
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featuredRepos.map((repo, idx) => (
                <ProjectCard
                  key={`featured-${repo.id}`}
                  repo={repo}
                  index={idx}
                  variant="featured"
                />
              ))}
            </div>
          </div>
        )}

        {/* Controls Bar: Search, Language, Sort, Fork Toggle, Show All */}
        <div className="mt-12 rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 dark:border-white/[0.08] dark:bg-[#111114]">
          <div className="grid gap-3 md:grid-cols-12">
            {/* Search Input */}
            <div className="relative min-w-0 md:col-span-5">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search repositories, stacks, topics, READMEs..."
                aria-label="Search repositories"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-9 text-sm text-zinc-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-white/[0.08] dark:bg-[#09090B] dark:text-zinc-100"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Language Filter */}
            <div className="min-w-0 md:col-span-3">
              <select
                value={selectedLanguage}
                onChange={(e) => {
                  setSelectedLanguage(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="Filter by programming language"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-white/[0.08] dark:bg-[#09090B] dark:text-zinc-100"
              >
                <option value="All">All Languages ({baseRepos.length})</option>
                {availableLanguages.map(({ lang, count }) => (
                  <option key={lang} value={lang}>
                    {lang} ({count})
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Selector */}
            <div className="min-w-0 md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort repositories"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-white/[0.08] dark:bg-[#09090B] dark:text-zinc-100"
              >
                <option value="updated">Recently Updated</option>
                <option value="stars">Most Stars</option>
                <option value="name">Alphabetical (A–Z)</option>
              </select>
            </div>

            {/* Forks Toggle */}
            <div className="flex min-w-0 items-center justify-between gap-2 md:col-span-2 md:justify-end">
              <label className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs font-medium text-zinc-700 select-none md:w-auto dark:border-white/[0.08] dark:bg-[#09090B] dark:text-zinc-300">
                <input
                  type="checkbox"
                  checked={includeForks}
                  onChange={(e) => {
                    setIncludeForks(e.target.checked);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="h-3.5 w-3.5 accent-violet-600"
                />
                Include Forks
              </label>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-4 flex items-center gap-2 overflow-x-auto border-t border-zinc-200/70 pt-4 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0 dark:border-white/[0.06]">
            <span className="mr-1 inline-flex shrink-0 items-center gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <Filter className="h-3.5 w-3.5" />
              Categories:
            </span>

            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setVisibleCount(PAGE_SIZE);
              }}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                selectedCategory === 'All'
                  ? 'bg-violet-600 text-white shadow-sm shadow-violet-600/25'
                  : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-violet-500/40 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300'
              }`}
            >
              All ({baseRepos.length})
            </button>

            {ALL_CATEGORIES.map((category) => {
              const count = categoryCounts.get(category) ?? 0;
              if (count === 0 && selectedCategory !== category) return null;
              const active = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-violet-600 text-white shadow-sm shadow-violet-600/25'
                      : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-violet-500/40 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count & Show All Toggle */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Showing{' '}
            <span className="font-semibold text-zinc-950 dark:text-zinc-100">
              {displayedRepos.length}
            </span>{' '}
            of{' '}
            <span className="font-semibold text-zinc-950 dark:text-zinc-100">
              {filteredAndSortedRepos.length}
            </span>{' '}
            repositories
          </p>

          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:text-zinc-300 dark:hover:text-violet-400"
              >
                Reset Filters
              </button>
            )}

            {filteredAndSortedRepos.length > PAGE_SIZE && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-300"
              >
                {showAll
                  ? 'Paginate View'
                  : `Show All Repositories (${filteredAndSortedRepos.length})`}
              </button>
            )}
          </div>
        </div>

        {/* Grid / Loading Skeletons / Empty State */}
        {loading ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-72 animate-pulse rounded-2xl border border-zinc-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#111114]"
              >
                <div className="h-5 w-2/5 rounded bg-zinc-200 dark:bg-white/[0.06]" />
                <div className="mt-4 h-4 w-full rounded bg-zinc-200 dark:bg-white/[0.06]" />
                <div className="mt-2 h-4 w-4/5 rounded bg-zinc-200 dark:bg-white/[0.06]" />
                <div className="mt-8 flex gap-2">
                  <div className="h-6 w-16 rounded bg-zinc-200 dark:bg-white/[0.06]" />
                  <div className="h-6 w-20 rounded bg-zinc-200 dark:bg-white/[0.06]" />
                </div>
              </div>
            ))}
          </div>
        ) : displayedRepos.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white/60 px-6 py-16 text-center dark:border-white/[0.12] dark:bg-[#111114]/60">
            <FolderOpen className="h-10 w-10 text-zinc-400" />
            <h3 className="mt-4 font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              No repositories match your filters
            </h3>
            <p className="mt-1 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
              Try clearing the search query, switching category filters, or enabling forks.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-500"
              >
                Reset All Filters
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {displayedRepos.map((repo, idx) => (
                <ProjectCard key={repo.id} repo={repo} index={idx} />
              ))}
            </div>

            {!showAll && visibleCount < filteredAndSortedRepos.length && (
              <div className="mt-10 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="rounded-xl border border-zinc-300 bg-white px-6 py-2.5 text-sm font-semibold text-zinc-900 transition hover:border-violet-500/50 hover:text-violet-600 dark:border-white/[0.12] dark:bg-[#111114] dark:text-zinc-100 dark:hover:text-violet-400"
                >
                  Load More ({filteredAndSortedRepos.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

