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

async function run() {
  try {
    const { data: profile } = await fetchJson(
      `https://api.github.com/users/${encodeURIComponent(USERNAME)}`
    );

    const repos = [];
    let page = 1;
    while (page <= 20) {
      const { data: pageRepos, headers: resHeaders } = await fetchJson(
        `https://api.github.com/users/${encodeURIComponent(USERNAME)}/repos?per_page=100&sort=updated&page=${page}`
      );
      repos.push(...pageRepos);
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
