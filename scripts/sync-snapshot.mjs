import { writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const USERNAME = 'sahil-dev-eloper';
const OUTPUT_PATH = resolve(process.cwd(), 'src/data/github-fallback.ts');

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'portfolio-build-sync',
};

if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${url}`);
  }
  return { data: await res.json(), headers: res.headers };
}

function writeEmptyFallback() {
  const emptyContent = `// Placeholder fallback snapshot (populated automatically during build when GitHub API is reachable).
import type { GitHubRepo, GitHubUser } from '../types/github';

export const githubFallbackSyncedAt: string | null = null;

export const githubFallbackProfile: GitHubUser | null = null;

export const githubFallbackRepos: GitHubRepo[] = [];
`;
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, emptyContent, 'utf8');
}

function pickProfile(p) {
  return {
    login: p.login,
    name: p.name ?? null,
    avatar_url: p.avatar_url,
    html_url: p.html_url,
    bio: p.bio ?? null,
    blog: p.blog ?? null,
    location: p.location ?? null,
    company: p.company ?? null,
    public_repos: p.public_repos,
    followers: p.followers,
    following: p.following,
    created_at: p.created_at,
    updated_at: p.updated_at,
  };
}

function pickRepo(r) {
  return {
    id: r.id,
    name: r.name,
    full_name: r.full_name,
    owner: {
      login: r.owner.login,
      avatar_url: r.owner.avatar_url,
      html_url: r.owner.html_url,
    },
    html_url: r.html_url,
    description: r.description ?? null,
    fork: Boolean(r.fork),
    archived: Boolean(r.archived),
    disabled: Boolean(r.disabled),
    homepage: r.homepage ?? null,
    language: r.language ?? null,
    stargazers_count: r.stargazers_count ?? 0,
    watchers_count: r.watchers_count ?? 0,
    forks_count: r.forks_count ?? 0,
    open_issues_count: r.open_issues_count ?? 0,
    topics: Array.isArray(r.topics) ? r.topics : [],
    default_branch: r.default_branch || 'main',
    created_at: r.created_at,
    updated_at: r.updated_at,
    pushed_at: r.pushed_at || r.updated_at,
    size: r.size ?? 0,
    license: r.license
      ? {
          key: r.license.key,
          name: r.license.name,
          spdx_id: r.license.spdx_id ?? null,
        }
      : null,
  };
}

async function run() {
  try {
    const { data: rawProfile } = await fetchJson(
      `https://api.github.com/users/${encodeURIComponent(USERNAME)}`
    );
    const profile = pickProfile(rawProfile);

    const repos = [];
    let page = 1;
    while (page <= 20) {
      const { data: pageRepos, headers: resHeaders } = await fetchJson(
        `https://api.github.com/users/${encodeURIComponent(USERNAME)}/repos?per_page=100&sort=updated&page=${page}`
      );
      repos.push(...pageRepos.map(pickRepo));
      const link = resHeaders.get('link') || '';
      if (/<[^>]+>;\s*rel="next"/i.test(link) || pageRepos.length === 100) {
        page += 1;
      } else {
        break;
      }
    }

    const fileContent = `// Auto-generated build-time fallback snapshot from live GitHub API.
// Used ONLY when visitor's browser has no localStorage cache and GitHub API is rate-limited.
import type { GitHubRepo, GitHubUser } from '../types/github';

export const githubFallbackSyncedAt: string | null = ${JSON.stringify(new Date().toISOString())};

export const githubFallbackProfile: GitHubUser | null = ${JSON.stringify(profile, null, 2)};

export const githubFallbackRepos: GitHubRepo[] = ${JSON.stringify(repos, null, 2)};
`;

    mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
    writeFileSync(OUTPUT_PATH, fileContent, 'utf8');
    console.log(
      `[sync-snapshot] Synced ${repos.length} public repos for ${USERNAME}`
    );
  } catch (err) {
    console.warn(
      `[sync-snapshot] Warning: ${err instanceof Error ? err.message : err}.`
    );
    if (!existsSync(OUTPUT_PATH)) {
      writeEmptyFallback();
    }
  }
}

await run();
