import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Filter,
  FolderOpen,
  Hammer,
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
import { getGameButtonClass, VillageSectionHeader } from './village/VillageUI';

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

  const baseRepos = useMemo(() => {
    return repos.filter((r) => (includeForks ? true : !r.fork));
  }, [repos, includeForks]);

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
    <section id="projects" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <VillageSectionHeader
          buildingName="Builder's Hut"
          badge="Dynamic Repository Explorer"
          title="Projects & Public Repositories"
          description="Every public repository is fetched live from GitHub, categorized dynamically into village structures, and inspectable with full README documentation."
          icon={<Hammer className="h-3.5 w-3.5 text-amber-300" />}
          rightSlot={
            enriching ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-amber-500/50 bg-[#f8eed7] px-3 py-1.5 font-mono text-[11px] font-bold text-[#78350f] shadow dark:bg-[#1b1612] dark:text-amber-300">
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                Enriching READMEs &amp; stacks
              </span>
            ) : undefined
          }
        />

        {/* Error / Rate Limit State */}
        {error && repos.length === 0 && !loading && (
          <div className="mt-8 rounded-3xl border-2 border-rose-500/50 bg-rose-100/95 p-6 shadow-lg dark:bg-rose-950/85">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
              <div className="flex-1">
                <h3 className="font-display text-base font-bold text-rose-950 dark:text-rose-100">
                  {error.isRateLimit
                    ? 'GitHub API Rate Limit Reached'
                    : 'Failed to Load Public Repositories'}
                </h3>
                <p className="mt-1 text-sm text-rose-800 dark:text-rose-200">
                  {error.message}
                  {error.isRateLimit && rateLimit?.resetAt
                    ? ` Rate limit resets in ~${formatResetCountdown(rateLimit.resetAt)}.`
                    : ''}
                </p>
                <button
                  type="button"
                  onClick={() => void refresh()}
                  className={getGameButtonClass('gold', 'mt-4 px-4 py-2 text-xs')}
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
              <h3 className="clash-title-shadow flex items-center gap-2 font-clash text-xl tracking-wide text-[#fef9ec] dark:text-amber-100">
                <Sparkles className="h-5 w-5 text-amber-300" />
                Featured Village Structures
              </h3>
              <span className="rounded-full border border-black/15 bg-[#f8eed7]/90 px-3 py-1 font-mono text-xs font-semibold text-[#4a2b13] dark:border-white/10 dark:bg-[#1b1612]/90 dark:text-amber-200">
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

        {/* Controls Bar: Search, Language, Sort, Fork Toggle */}
        <div className="village-panel mt-10 rounded-3xl p-4 sm:p-5">
          <div className="grid gap-3 md:grid-cols-12">
            {/* Search Input */}
            <div className="relative min-w-0 md:col-span-5">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7a4620] dark:text-amber-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search repositories, stacks, topics, READMEs..."
                aria-label="Search repositories"
                className="w-full rounded-xl border-2 border-[#8a572c]/40 bg-white/90 py-2.5 pl-10 pr-9 text-sm font-medium text-[#2a1a0d] outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-400/30 dark:border-amber-600/35 dark:bg-black/40 dark:text-amber-50"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7a4620] hover:text-[#2a1a0d] dark:text-amber-300"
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
                className="w-full rounded-xl border-2 border-[#8a572c]/40 bg-white/90 px-3.5 py-2.5 text-sm font-semibold text-[#2a1a0d] outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-400/30 dark:border-amber-600/35 dark:bg-[#14100d] dark:text-amber-50"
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
                className="w-full rounded-xl border-2 border-[#8a572c]/40 bg-white/90 px-3.5 py-2.5 text-sm font-semibold text-[#2a1a0d] outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-400/30 dark:border-amber-600/35 dark:bg-[#14100d] dark:text-amber-50"
              >
                <option value="updated">Recently Updated</option>
                <option value="stars">Most Stars</option>
                <option value="name">Alphabetical (A–Z)</option>
              </select>
            </div>

            {/* Forks Toggle */}
            <div className="flex min-w-0 items-center justify-between gap-2 md:col-span-2 md:justify-end">
              <label className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#8a572c]/40 bg-white/90 px-3 py-2.5 text-xs font-bold text-[#3b2311] select-none md:w-auto dark:border-amber-600/35 dark:bg-black/40 dark:text-amber-100">
                <input
                  type="checkbox"
                  checked={includeForks}
                  onChange={(e) => {
                    setIncludeForks(e.target.checked);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="h-3.5 w-3.5 accent-amber-600"
                />
                Include Forks
              </label>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-4 flex items-center gap-2 overflow-x-auto border-t-2 border-[#8a572c]/20 pt-4 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0 dark:border-amber-500/15">
            <span className="mr-1 inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#6b4b2e] dark:text-amber-300">
              <Filter className="h-3.5 w-3.5" />
              Categories:
            </span>

            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setVisibleCount(PAGE_SIZE);
              }}
              className={`shrink-0 rounded-full border-2 px-3 py-1 text-xs font-bold transition ${
                selectedCategory === 'All'
                  ? 'border-[#8a4d09] bg-amber-400 text-[#2a1a0d] shadow'
                  : 'border-[#8a572c]/30 bg-white/75 text-[#4a2b13] hover:border-amber-500 dark:border-amber-600/30 dark:bg-black/30 dark:text-amber-100'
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
                  className={`shrink-0 rounded-full border-2 px-3 py-1 text-xs font-bold transition ${
                    active
                      ? 'border-[#8a4d09] bg-amber-400 text-[#2a1a0d] shadow'
                      : 'border-[#8a572c]/30 bg-white/75 text-[#4a2b13] hover:border-amber-500 dark:border-amber-600/30 dark:bg-black/30 dark:text-amber-100'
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
          <p className="rounded-full border border-black/15 bg-[#f8eed7]/90 px-3.5 py-1 text-xs font-semibold text-[#3b2311] shadow-sm dark:border-white/10 dark:bg-[#1b1612]/90 dark:text-amber-100">
            Showing <span className="font-bold">{displayedRepos.length}</span> of{' '}
            <span className="font-bold">{filteredAndSortedRepos.length}</span> repositories
          </p>

          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className={getGameButtonClass('stone', 'px-3.5 py-1.5 text-xs')}
              >
                Reset Filters
              </button>
            )}

            {filteredAndSortedRepos.length > PAGE_SIZE && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className={getGameButtonClass('gold', 'px-3.5 py-1.5 text-xs')}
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
                className="stone-panel h-72 animate-pulse rounded-3xl p-5"
              >
                <div className="h-5 w-2/5 rounded bg-slate-300/70 dark:bg-white/[0.08]" />
                <div className="mt-4 h-4 w-full rounded bg-slate-300/70 dark:bg-white/[0.08]" />
                <div className="mt-2 h-4 w-4/5 rounded bg-slate-300/70 dark:bg-white/[0.08]" />
                <div className="mt-8 flex gap-2">
                  <div className="h-6 w-16 rounded bg-slate-300/70 dark:bg-white/[0.08]" />
                  <div className="h-6 w-20 rounded bg-slate-300/70 dark:bg-white/[0.08]" />
                </div>
              </div>
            ))}
          </div>
        ) : displayedRepos.length === 0 ? (
          <div className="village-panel mt-8 flex flex-col items-center justify-center rounded-3xl px-6 py-16 text-center">
            <FolderOpen className="h-10 w-10 text-[#8a4d09] dark:text-amber-400" />
            <h3 className="mt-4 font-display text-lg font-bold text-[#2a1a0d] dark:text-amber-50">
              No repositories match your filters
            </h3>
            <p className="mt-1 max-w-md text-sm text-[#5c432c] dark:text-[#c8b69b]">
              Try clearing the search query, switching category filters, or enabling forks.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className={getGameButtonClass('gold', 'mt-5 px-5 py-2 text-xs')}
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
                  className={getGameButtonClass('gold', 'px-6 py-2.5 text-sm')}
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
