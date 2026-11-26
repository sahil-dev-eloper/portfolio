import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { portfolioConfig } from '../config/portfolio.config';
import { categorizeRepository, extractGroundedTechTags } from '../services/categorizer';
import {
  clearGitHubCache,
  fetchAllPublicRepos,
  fetchGitHubProfile,
  fetchRepoLanguages,
  fetchRepoReadme,
  getLatestRateLimit,
  GitHubApiError,
  isUsingApiProxy,
} from '../services/github';
import type {
  EnrichedRepo,
  GitHubLanguages,
  GitHubRepo,
  GitHubUser,
  RateLimitInfo,
  ReadmeData,
} from '../types/github';
import { normalizeSafeUrl } from '../utils/format';

interface EnrichmentSlice {
  languages: GitHubLanguages;
  readme: ReadmeData | null;
  loaded: boolean;
}

interface PortfolioDataContextValue {
  profile: GitHubUser | null;
  repos: EnrichedRepo[];
  allRawRepoCount: number;
  loading: boolean;
  enriching: boolean;
  error: GitHubApiError | null;
  warning: string | null;
  rateLimit: RateLimitInfo | null;
  fromCache: boolean;
  lastSyncedAt: number | null;
  refresh: () => Promise<void>;
}

const PortfolioDataContext = createContext<PortfolioDataContextValue | null>(null);

function enrichRepo(raw: GitHubRepo, slice?: EnrichmentSlice): EnrichedRepo {
  const languages = slice?.languages ?? {};
  const readme = slice?.readme ?? null;
  const featuredSet = new Set(
    portfolioConfig.githubSettings.featuredRepos.map((r) => r.toLowerCase())
  );
  const demoOverride = portfolioConfig.githubSettings.liveDemoOverrides[raw.name];
  const liveDemoUrl = normalizeSafeUrl(demoOverride ?? raw.homepage);

  return {
    ...raw,
    languages,
    readme,
    categories: categorizeRepository(raw, languages, readme),
    techTags: extractGroundedTechTags(raw, languages, readme),
    liveDemoUrl,
    isFeatured: featuredSet.has(raw.name.toLowerCase()),
    enrichmentStatus: slice?.loaded ? 'loaded' : 'pending',
  };
}

export function PortfolioDataProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<GitHubUser | null>(null);
  const [rawRepos, setRawRepos] = useState<GitHubRepo[]>([]);
  const [enrichments, setEnrichments] = useState<Record<number, EnrichmentSlice>>({});
  const [loading, setLoading] = useState(true);
  const [enriching, setEnriching] = useState(false);
  const [error, setError] = useState<GitHubApiError | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [rateLimit, setRateLimit] = useState<RateLimitInfo | null>(getLatestRateLimit());
  const [fromCache, setFromCache] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);

  const enrichmentRunId = useRef(0);

  const runEnrichment = useCallback(
    async (reposToEnrich: GitHubRepo[], forceRefresh: boolean) => {
      const runId = ++enrichmentRunId.current;
      if (reposToEnrich.length === 0) return;

      setEnriching(true);
      const batchSize = 3;

      for (let i = 0; i < reposToEnrich.length; i += batchSize) {
        if (enrichmentRunId.current !== runId) return;
        const batch = reposToEnrich.slice(i, i + batchSize);

        const results = await Promise.all(
          batch.map(async (repo) => {
            const currentLimit = getLatestRateLimit();
            const canFetchLanguages =
              isUsingApiProxy() || !currentLimit || currentLimit.remaining > 25;

            const [languages, readme] = await Promise.all([
              canFetchLanguages
                ? fetchRepoLanguages(repo.owner.login, repo.name, forceRefresh)
                : Promise.resolve({}),
              fetchRepoReadme(repo.owner.login, repo.name, repo.default_branch, {
                preferRaw: true,
                forceRefresh,
              }),
            ]);
            return {
              id: repo.id,
              slice: { languages, readme, loaded: true } satisfies EnrichmentSlice,
            };
          })
        );

        if (enrichmentRunId.current !== runId) return;
        setEnrichments((prev) => {
          const next = { ...prev };
          for (const item of results) {
            next[item.id] = item.slice;
          }
          return next;
        });
        setRateLimit(getLatestRateLimit());
      }

      if (enrichmentRunId.current === runId) {
        setEnriching(false);
      }
    },
    []
  );

  const loadAll = useCallback(
    async (forceRefresh = false) => {
      setLoading(true);
      setError(null);
      setWarning(null);

      try {
        if (forceRefresh) {
          clearGitHubCache();
          setEnrichments({});
        }

        const [profileRes, reposRes] = await Promise.all([
          fetchGitHubProfile(portfolioConfig.githubUsername, forceRefresh),
          fetchAllPublicRepos(portfolioConfig.githubUsername, forceRefresh),
        ]);

        setProfile(profileRes.data);
        setRawRepos(reposRes.data);
        setFromCache(profileRes.fromCache && reposRes.fromCache);
        setRateLimit(reposRes.rateLimit ?? profileRes.rateLimit);
        setWarning(reposRes.warning ?? profileRes.warning ?? null);
        setLastSyncedAt(Date.now());
        setLoading(false);

        void runEnrichment(reposRes.data, forceRefresh);
      } catch (err) {
        setLoading(false);
        if (err instanceof GitHubApiError) {
          setError(err);
          setRateLimit(err.rateLimit);
        } else {
          setError(
            new GitHubApiError(
              err instanceof Error ? err.message : 'Failed to load GitHub portfolio data',
              0
            )
          );
        }
      }
    },
    [runEnrichment]
  );

  useEffect(() => {
    void loadAll(false);
  }, [loadAll]);

  const hiddenSet = useMemo(
    () => new Set(portfolioConfig.githubSettings.hiddenRepos.map((r) => r.toLowerCase())),
    []
  );

  const visibleRepos = useMemo(() => {
    return rawRepos
      .filter((repo) => {
        if (hiddenSet.has(repo.name.toLowerCase())) return false;
        if (
          !portfolioConfig.githubSettings.includeProfileRepo &&
          repo.name.toLowerCase() === portfolioConfig.githubUsername.toLowerCase()
        ) {
          return false;
        }
        return true;
      })
      .map((repo) => enrichRepo(repo, enrichments[repo.id]));
  }, [rawRepos, enrichments, hiddenSet]);

  const refresh = useCallback(async () => {
    await loadAll(true);
  }, [loadAll]);

  const value = useMemo<PortfolioDataContextValue>(
    () => ({
      profile,
      repos: visibleRepos,
      allRawRepoCount: rawRepos.length,
      loading,
      enriching,
      error,
      warning,
      rateLimit,
      fromCache,
      lastSyncedAt,
      refresh,
    }),
    [
      profile,
      visibleRepos,
      rawRepos.length,
      loading,
      enriching,
      error,
      warning,
      rateLimit,
      fromCache,
      lastSyncedAt,
      refresh,
    ]
  );

  return (
    <PortfolioDataContext.Provider value={value}>
      {children}
    </PortfolioDataContext.Provider>
  );
}

export function usePortfolioData(): PortfolioDataContextValue {
  const ctx = useContext(PortfolioDataContext);
  if (!ctx) {
    throw new Error('usePortfolioData must be used inside PortfolioDataProvider');
  }
  return ctx;
}

