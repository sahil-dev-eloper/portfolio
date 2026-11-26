// Placeholder fallback snapshot (populated automatically during build when GitHub API is reachable).
import type { GitHubRepo, GitHubUser } from '../types/github';

export const githubFallbackSyncedAt: string | null = null;

export const githubFallbackProfile: GitHubUser | null = null;

export const githubFallbackRepos: GitHubRepo[] = [];
