import { portfolioConfig } from '../config/portfolio.config';
import {
  githubFallbackProfile,
  githubFallbackRepos,
  githubFallbackSyncedAt,
} from '../data/github-fallback';
import type {
  GitHubLanguages,
  GitHubRepo,
  GitHubUser,
  PortfolioFetchResult,
  RateLimitInfo,
  ReadmeData,
} from '../types/github';

const CACHE_PREFIX = 'gh_portfolio_v1:';
const TTL_PROFILE_MS = 20 * 60 * 1000; // 20 minutes
const TTL_REPOS_MS = 20 * 60 * 1000; // 20 minutes
const TTL_DETAIL_MS = 30 * 60 * 1000; // 30 minutes
const TTL_ENRICH_MS = 2 * 60 * 60 * 1000; // 2 hours

interface CacheEnvelope<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

export class GitHubApiError extends Error {
  status: number;
  isRateLimit: boolean;
  rateLimit: RateLimitInfo | null;

  constructor(
    message: string,
    status: number,
    isRateLimit = false,
    rateLimit: RateLimitInfo | null = null
  ) {
    super(message);
    this.name = 'GitHubApiError';
    this.status = status;
    this.isRateLimit = isRateLimit;
    this.rateLimit = rateLimit;
  }
}

const inFlightRequests = new Map<string, Promise<unknown>>();
let latestRateLimit: RateLimitInfo | null = null;
let proxyDisabledForSession = false;

function getProxyBaseUrl(): string | null {
  if (proxyDisabledForSession) return null;
  if (portfolioConfig.githubApiProxyUrl) {
    return portfolioConfig.githubApiProxyUrl.replace(/\/$/, '');
  }
  // Automatically try same-origin /api/github proxy in production (e.g. Vercel)
  // and fall back seamlessly to api.github.com if no serverless proxy exists.
  if (import.meta.env?.PROD) {
    return '/api/github';
  }
  return null;
}

export function isUsingApiProxy(): boolean {
  return getProxyBaseUrl() !== null;
}

async function fetchGitHubResponse(path: string): Promise<Response> {
  const proxyBase = getProxyBaseUrl();
  if (proxyBase) {
    try {
      const proxyRes = await fetch(`${proxyBase}${path}`, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      const contentType = proxyRes.headers.get('content-type') || '';
      const isJson = contentType.includes('application/json');

      if (proxyRes.ok && isJson) {
        return proxyRes;
      }

      // If proxy route doesn't exist (404/HTML SPA fallback) or failed, disable proxy & try direct GitHub API
      if (!isJson || proxyRes.status === 404 || proxyRes.status >= 500) {
        proxyDisabledForSession = true;
      }
      if (!proxyRes.ok) {
        const directRes = await fetch(`https://api.github.com${path}`, {
          headers: { Accept: 'application/vnd.github+json' },
        });
        return directRes;
      }
      return proxyRes;
    } catch {
      proxyDisabledForSession = true;
    }
  }

  return fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: 'application/vnd.github+json',
    },
  });
}

function readCache<T>(key: string): { value: T; fresh: boolean } | null {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEnvelope<T>;
    if (!parsed || typeof parsed.timestamp !== 'number') return null;
    const fresh = Date.now() - parsed.timestamp < parsed.ttl;
    return { value: parsed.data, fresh };
  } catch {
    return null;
  }
}

function writeCache<T>(key: string, data: T, ttl: number): void {
  try {
    const envelope: CacheEnvelope<T> = {
      data,
      timestamp: Date.now(),
      ttl,
    };
    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(envelope));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearGitHubCache(): void {
  try {
    const keysToDelete: string[] = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (k && k.startsWith(CACHE_PREFIX)) {
        keysToDelete.push(k);
      }
    }
    keysToDelete.forEach((k) => localStorage.removeItem(k));
  } catch {
    // Ignore
  }
}

export function getLatestRateLimit(): RateLimitInfo | null {
  return latestRateLimit;
}

function parseRateLimit(headers: Headers): RateLimitInfo | null {
  const limit = Number(headers.get('x-ratelimit-limit'));
  const remaining = Number(headers.get('x-ratelimit-remaining'));
  const resetSec = Number(headers.get('x-ratelimit-reset'));
  if (Number.isFinite(limit) && Number.isFinite(remaining) && Number.isFinite(resetSec) && limit > 0) {
    const info: RateLimitInfo = {
      limit,
      remaining,
      resetAt: resetSec * 1000,
    };
    latestRateLimit = info;
    return info;
  }
  return latestRateLimit;
}

function deduplicate<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  const existing = inFlightRequests.get(key) as Promise<T> | undefined;
  if (existing) return existing;

  const promise = fetcher().finally(() => {
    inFlightRequests.delete(key);
  });
  inFlightRequests.set(key, promise);
  return promise;
}

async function fetchGitHubJson<T>(
  path: string,
  cacheKey: string,
  ttl: number,
  forceRefresh = false
): Promise<{ data: T; fromCache: boolean; stale: boolean; rateLimit: RateLimitInfo | null; headers?: Headers }> {
  const cached = readCache<T>(cacheKey);
  if (!forceRefresh && cached?.fresh) {
    return {
      data: cached.value,
      fromCache: true,
      stale: false,
      rateLimit: latestRateLimit,
    };
  }

  return deduplicate(`json:${cacheKey}:${forceRefresh}`, async () => {
    try {
      const response = await fetchGitHubResponse(path);

      const rateLimit = parseRateLimit(response.headers);

      if (!response.ok) {
        const isRateLimit =
          response.status === 429 ||
          (response.status === 403 && rateLimit?.remaining === 0);

        let message = `GitHub API error (${response.status})`;
        try {
          const body = (await response.json()) as { message?: string };
          if (body?.message) message = body.message;
        } catch {
          // keep default message
        }

        if (cached) {
          return {
            data: cached.value,
            fromCache: true,
            stale: true,
            rateLimit,
          };
        }

        throw new GitHubApiError(message, response.status, isRateLimit, rateLimit);
      }

      const data = (await response.json()) as T;
      writeCache(cacheKey, data, ttl);
      return {
        data,
        fromCache: false,
        stale: false,
        rateLimit,
        headers: response.headers,
      };
    } catch (err) {
      if (err instanceof GitHubApiError) throw err;
      if (cached) {
        return {
          data: cached.value,
          fromCache: true,
          stale: true,
          rateLimit: latestRateLimit,
        };
      }
      throw new GitHubApiError(
        err instanceof Error ? err.message : 'Network error contacting GitHub API',
        0,
        false,
        latestRateLimit
      );
    }
  });
}

export async function fetchGitHubProfile(
  username: string,
  forceRefresh = false
): Promise<PortfolioFetchResult<GitHubUser>> {
  try {
    const res = await fetchGitHubJson<GitHubUser>(
      `/users/${encodeURIComponent(username)}`,
      `profile:${username}`,
      TTL_PROFILE_MS,
      forceRefresh
    );
    return {
      data: res.data,
      fromCache: res.fromCache,
      stale: res.stale,
      rateLimit: res.rateLimit,
      warning: res.stale
        ? 'Showing cached GitHub profile due to API rate limit or network issue.'
        : undefined,
    };
  } catch (err) {
    if (
      githubFallbackProfile &&
      githubFallbackProfile.login.toLowerCase() === username.toLowerCase()
    ) {
      return {
        data: githubFallbackProfile,
        fromCache: true,
        stale: true,
        rateLimit: latestRateLimit,
        warning:
          'GitHub API rate limit reached for your IP — displaying latest synced portfolio snapshot.',
      };
    }
    throw err;
  }
}

function hasNextPageLink(linkHeader: string | null): boolean {
  if (!linkHeader) return false;
  return /<[^>]+>;\s*rel="next"/i.test(linkHeader);
}

export async function fetchAllPublicRepos(
  username: string,
  forceRefresh = false
): Promise<PortfolioFetchResult<GitHubRepo[]>> {
  const cacheKey = `repos_all:${username}`;
  const cached = readCache<GitHubRepo[]>(cacheKey);
  if (!forceRefresh && cached?.fresh) {
    return {
      data: cached.value,
      fromCache: true,
      stale: false,
      rateLimit: latestRateLimit,
    };
  }

  return deduplicate(`repos_all:${username}:${forceRefresh}`, async () => {
    const allRepos: GitHubRepo[] = [];
    let page = 1;
    let keepFetching = true;
    let lastRateLimit: RateLimitInfo | null = latestRateLimit;

    try {
      while (keepFetching && page <= 20) {
        const path = `/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated&page=${page}`;
        const response = await fetchGitHubResponse(path);

        lastRateLimit = parseRateLimit(response.headers);

        if (!response.ok) {
          const isRateLimit =
            response.status === 429 ||
            (response.status === 403 && lastRateLimit?.remaining === 0);

          let message = `GitHub API error (${response.status})`;
          try {
            const body = (await response.json()) as { message?: string };
            if (body?.message) message = body.message;
          } catch {
            // ignore
          }

          if (cached) {
            return {
              data: cached.value,
              fromCache: true,
              stale: true,
              rateLimit: lastRateLimit,
              warning: isRateLimit
                ? 'GitHub API rate limit reached — displaying cached repositories.'
                : 'GitHub API unavailable — displaying cached repositories.',
            };
          }

          if (
            githubFallbackProfile &&
            githubFallbackRepos.length > 0 &&
            githubFallbackProfile.login.toLowerCase() === username.toLowerCase()
          ) {
            const syncLabel = githubFallbackSyncedAt
              ? ` (synced ${new Date(githubFallbackSyncedAt).toLocaleDateString()})`
              : '';
            return {
              data: githubFallbackRepos,
              fromCache: true,
              stale: true,
              rateLimit: lastRateLimit,
              warning: isRateLimit
                ? `GitHub API rate limit reached for your IP — displaying latest synced repositories${syncLabel}.`
                : `GitHub API temporarily unavailable — displaying latest synced repositories${syncLabel}.`,
            };
          }

          throw new GitHubApiError(message, response.status, isRateLimit, lastRateLimit);
        }

        const pageRepos = (await response.json()) as GitHubRepo[];
        allRepos.push(...pageRepos);

        const linkHeader = response.headers.get('link');
        if (hasNextPageLink(linkHeader) || pageRepos.length === 100) {
          page += 1;
        } else {
          keepFetching = false;
        }
      }

      // Deduplicate by repo ID in case a repo shifted pages during pagination
      const uniqueMap = new Map<number, GitHubRepo>();
      for (const repo of allRepos) {
        uniqueMap.set(repo.id, repo);
      }
      const deduped = Array.from(uniqueMap.values());

      writeCache(cacheKey, deduped, TTL_REPOS_MS);

      return {
        data: deduped,
        fromCache: false,
        stale: false,
        rateLimit: lastRateLimit,
      };
    } catch (err) {
      if (err instanceof GitHubApiError) throw err;
      if (cached) {
        return {
          data: cached.value,
          fromCache: true,
          stale: true,
          rateLimit: lastRateLimit,
          warning: 'Network error contacting GitHub — displaying cached repositories.',
        };
      }
      if (
        githubFallbackProfile &&
        githubFallbackRepos.length > 0 &&
        githubFallbackProfile.login.toLowerCase() === username.toLowerCase()
      ) {
        return {
          data: githubFallbackRepos,
          fromCache: true,
          stale: true,
          rateLimit: lastRateLimit,
          warning: 'Unable to reach GitHub API — displaying latest synced repositories.',
        };
      }
      throw new GitHubApiError(
        err instanceof Error ? err.message : 'Unable to fetch repositories',
        0,
        false,
        lastRateLimit
      );
    }
  });
}

export async function fetchRepoDetail(
  owner: string,
  repo: string,
  forceRefresh = false
): Promise<PortfolioFetchResult<GitHubRepo>> {
  try {
    const res = await fetchGitHubJson<GitHubRepo>(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
      `repo_detail:${owner}/${repo}`,
      TTL_DETAIL_MS,
      forceRefresh
    );
    return {
      data: res.data,
      fromCache: res.fromCache,
      stale: res.stale,
      rateLimit: res.rateLimit,
    };
  } catch (err) {
    const fallbackRepo = githubFallbackRepos.find(
      (r) =>
        r.owner.login.toLowerCase() === owner.toLowerCase() &&
        r.name.toLowerCase() === repo.toLowerCase()
    );
    if (fallbackRepo) {
      return {
        data: fallbackRepo,
        fromCache: true,
        stale: true,
        rateLimit: latestRateLimit,
      };
    }
    throw err;
  }
}

export async function fetchRepoLanguages(
  owner: string,
  repo: string,
  forceRefresh = false
): Promise<GitHubLanguages> {
  const cacheKey = `langs:${owner}/${repo}`;
  const cached = readCache<GitHubLanguages>(cacheKey);
  if (!forceRefresh && cached?.fresh) {
    return cached.value;
  }

  // Respect remaining API budget for optional background enrichment
  if (!forceRefresh && latestRateLimit && latestRateLimit.remaining <= 8) {
    return cached?.value ?? {};
  }

  try {
    const res = await fetchGitHubJson<GitHubLanguages>(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/languages`,
      cacheKey,
      TTL_ENRICH_MS,
      forceRefresh
    );
    return res.data;
  } catch {
    return cached?.value ?? {};
  }
}

function decodeBase64Utf8(base64: string): string {
  const clean = base64.replace(/\s+/g, '');
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder('utf-8').decode(bytes);
}

export function resolveRepoAssetUrl(
  url: string,
  owner: string,
  repo: string,
  branch: string
): string {
  const trimmed = url.trim();
  if (
    !trimmed ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('mailto:')
  ) {
    return trimmed;
  }

  const cleanPath = trimmed.replace(/^\.?\//, '');
  return `https://raw.githubusercontent.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/${encodeURIComponent(branch)}/${cleanPath}`;
}

function isBadgeOrStatUrl(url: string): boolean {
  const lower = url.toLowerCase();
  return (
    lower.includes('shields.io') ||
    lower.includes('badgen.net') ||
    lower.includes('github-readme-stats') ||
    lower.includes('streak-stats') ||
    lower.includes('komarev.com') ||
    lower.includes('visitor-badge') ||
    lower.includes('img.shields') ||
    lower.endsWith('.svg')
  );
}

export function extractScreenshotsFromMarkdown(
  markdown: string,
  owner: string,
  repo: string,
  branch: string
): string[] {
  const urls = new Set<string>();

  // Markdown images: ![alt](url "title")
  const mdImgRegex = /!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let match: RegExpExecArray | null;
  while ((match = mdImgRegex.exec(markdown)) !== null) {
    const resolved = resolveRepoAssetUrl(match[1], owner, repo, branch);
    if (resolved && !isBadgeOrStatUrl(resolved)) {
      urls.add(resolved);
    }
  }

  // HTML <img src="...">
  const htmlImgRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
  while ((match = htmlImgRegex.exec(markdown)) !== null) {
    const resolved = resolveRepoAssetUrl(match[1], owner, repo, branch);
    if (resolved && !isBadgeOrStatUrl(resolved)) {
      urls.add(resolved);
    }
  }

  return Array.from(urls).slice(0, 8);
}

function extractReadmeSummary(markdown: string): string | null {
  const lines = markdown.split(/\r?\n/);
  const proseLines: string[] = [];

  let inCodeBlock = false;
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock || !line) {
      if (proseLines.length > 0) break;
      continue;
    }
    if (
      line.startsWith('#') ||
      line.startsWith('![') ||
      line.startsWith('[![') ||
      line.startsWith('<img') ||
      line.startsWith('<!--') ||
      line.startsWith('---') ||
      line.startsWith('|')
    ) {
      continue;
    }

    const cleaned = line
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[`*_~]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (cleaned.length > 20) {
      proseLines.push(cleaned);
    }
    if (proseLines.join(' ').length >= 160) break;
  }

  const joined = proseLines.join(' ').trim();
  if (!joined) return null;
  return joined.length > 180 ? `${joined.slice(0, 177).trimEnd()}...` : joined;
}

function buildReadmeData(
  content: string,
  owner: string,
  repo: string,
  branch: string
): ReadmeData {
  return {
    content,
    rawBaseUrl: `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/`,
    screenshots: extractScreenshotsFromMarkdown(content, owner, repo, branch),
    summary: extractReadmeSummary(content),
  };
}

async function fetchRawReadme(
  owner: string,
  repo: string,
  branch: string
): Promise<string | null> {
  const candidates = ['README.md', 'readme.md', 'Readme.md'];
  for (const filename of candidates) {
    try {
      const url = `https://raw.githubusercontent.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/${encodeURIComponent(branch)}/${filename}`;
      const res = await fetch(url);
      if (res.ok) {
        return await res.text();
      }
    } catch {
      // try next candidate
    }
  }
  return null;
}

export async function fetchRepoReadme(
  owner: string,
  repo: string,
  defaultBranch: string,
  options: { preferRaw?: boolean; forceRefresh?: boolean } = {}
): Promise<ReadmeData | null> {
  const { preferRaw = false, forceRefresh = false } = options;
  const cacheKey = `readme:${owner}/${repo}`;
  const cached = readCache<ReadmeData | null>(cacheKey);
  if (!forceRefresh && cached !== null && cached.fresh) {
    return cached.value;
  }

  return deduplicate(`readme:${owner}/${repo}:${preferRaw}`, async () => {
    // Use raw.githubusercontent.com during bulk enrichment or when rate limit is low
    if (preferRaw || (latestRateLimit && latestRateLimit.remaining <= 10)) {
      const rawContent = await fetchRawReadme(owner, repo, defaultBranch);
      const data = rawContent ? buildReadmeData(rawContent, owner, repo, defaultBranch) : null;
      writeCache(cacheKey, data, TTL_ENRICH_MS);
      return data;
    }

    try {
      const response = await fetchGitHubResponse(
        `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/readme`
      );
      parseRateLimit(response.headers);

      if (response.status === 404) {
        writeCache(cacheKey, null, TTL_ENRICH_MS);
        return null;
      }

      if (!response.ok) {
        // Fallback to raw URL on rate limit or API error
        const rawContent = await fetchRawReadme(owner, repo, defaultBranch);
        const data = rawContent ? buildReadmeData(rawContent, owner, repo, defaultBranch) : null;
        if (data) writeCache(cacheKey, data, TTL_ENRICH_MS);
        return data ?? cached?.value ?? null;
      }

      const payload = (await response.json()) as { content?: string; encoding?: string };
      if (!payload.content) {
        writeCache(cacheKey, null, TTL_ENRICH_MS);
        return null;
      }

      const decoded =
        payload.encoding === 'base64'
          ? decodeBase64Utf8(payload.content)
          : payload.content;
      const data = buildReadmeData(decoded, owner, repo, defaultBranch);
      writeCache(cacheKey, data, TTL_ENRICH_MS);
      return data;
    } catch {
      const rawContent = await fetchRawReadme(owner, repo, defaultBranch);
      const data = rawContent ? buildReadmeData(rawContent, owner, repo, defaultBranch) : null;
      if (data) writeCache(cacheKey, data, TTL_ENRICH_MS);
      return data ?? cached?.value ?? null;
    }
  });
}

