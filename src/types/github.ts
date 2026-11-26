export type ProjectCategory =
  | 'AI / Machine Learning'
  | 'Generative AI / LLM'
  | 'Full Stack Development'
  | 'Frontend Development'
  | 'Backend Development'
  | 'Data Structures & Algorithms'
  | 'Python Development'
  | 'Tools & Experiments'
  | 'Other';

export const ALL_CATEGORIES: ProjectCategory[] = [
  'AI / Machine Learning',
  'Generative AI / LLM',
  'Full Stack Development',
  'Frontend Development',
  'Backend Development',
  'Data Structures & Algorithms',
  'Python Development',
  'Tools & Experiments',
  'Other',
];

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  blog: string | null;
  location: string | null;
  company: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  owner: {
    login: string;
    avatar_url: string;
    html_url: string;
  };
  html_url: string;
  description: string | null;
  fork: boolean;
  archived: boolean;
  disabled: boolean;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  watchers_count: number;
  forks_count: number;
  open_issues_count: number;
  topics: string[];
  default_branch: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  size: number;
  license: {
    key: string;
    name: string;
    spdx_id: string | null;
  } | null;
}

export type GitHubLanguages = Record<string, number>;

export interface ReadmeData {
  content: string;
  rawBaseUrl: string;
  screenshots: string[];
  summary: string | null;
}

export interface EnrichedRepo extends GitHubRepo {
  languages: GitHubLanguages;
  readme: ReadmeData | null;
  categories: ProjectCategory[];
  techTags: string[];
  liveDemoUrl: string | null;
  isFeatured: boolean;
  enrichmentStatus: 'pending' | 'loaded' | 'partial';
}

export interface RateLimitInfo {
  limit: number;
  remaining: number;
  resetAt: number; // unix ms
}

export interface PortfolioFetchResult<T> {
  data: T;
  fromCache: boolean;
  stale: boolean;
  rateLimit: RateLimitInfo | null;
  warning?: string;
}

