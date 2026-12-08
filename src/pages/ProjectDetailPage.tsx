import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  Archive,
  ArrowLeft,
  Calendar,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Eye,
  FileText,
  GitBranch,
  GitFork,
  HardDrive,
  Image as ImageIcon,
  Scale,
  Star,
  Terminal,
} from 'lucide-react';
import { MarkdownViewer } from '../components/MarkdownViewer';
import { GitHubIcon } from '../components/BrandIcons';
import { ProjectCategoryBuildingSvg } from '../components/village/VillageBuildings';
import { getGameButtonClass } from '../components/village/VillageUI';
import { portfolioConfig } from '../config/portfolio.config';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { categorizeRepository, extractGroundedTechTags } from '../services/categorizer';
import {
  fetchRepoDetail,
  fetchRepoLanguages,
  fetchRepoReadme,
  GitHubApiError,
} from '../services/github';
import type { GitHubLanguages, GitHubRepo, ReadmeData } from '../types/github';
import {
  formatBytesCompact,
  formatFullDate,
  formatRelativeDate,
  getLanguageColor,
  normalizeSafeUrl,
} from '../utils/format';

export function ProjectDetailPage() {
  const { owner = '', repo: repoName = '' } = useParams<{
    owner: string;
    repo: string;
  }>();
  const { repos } = usePortfolioData();

  const cachedFromList = useMemo(
    () =>
      repos.find(
        (r) =>
          r.owner.login.toLowerCase() === owner.toLowerCase() &&
          r.name.toLowerCase() === repoName.toLowerCase()
      ) ?? null,
    [repos, owner, repoName]
  );

  const [repoData, setRepoData] = useState<GitHubRepo | null>(cachedFromList);
  const [languages, setLanguages] = useState<GitHubLanguages>(
    cachedFromList?.languages ?? {}
  );
  const [readme, setReadme] = useState<ReadmeData | null>(
    cachedFromList?.readme ?? null
  );
  const [loading, setLoading] = useState<boolean>(!cachedFromList);
  const [readmeLoading, setReadmeLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedClone, setCopiedClone] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [owner, repoName]);

  useEffect(() => {
    let cancelled = false;

    async function loadDetails() {
      if (!owner || !repoName) return;
      setError(null);
      if (!cachedFromList) setLoading(true);
      setReadmeLoading(true);

      try {
        const detail = cachedFromList
          ? cachedFromList
          : (await fetchRepoDetail(owner, repoName)).data;

        if (cancelled) return;
        setRepoData(detail);
        setLoading(false);

        const [langsRes, readmeRes] = await Promise.all([
          Object.keys(cachedFromList?.languages ?? {}).length > 0
            ? Promise.resolve(cachedFromList!.languages)
            : fetchRepoLanguages(owner, repoName),
          fetchRepoReadme(owner, repoName, detail.default_branch),
        ]);

        if (cancelled) return;
        setLanguages(langsRes);
        setReadme(readmeRes);
      } catch (err) {
        if (cancelled) return;
        setLoading(false);
        if (err instanceof GitHubApiError) {
          setError(err.message);
        } else {
          setError('Unable to load repository details from GitHub.');
        }
      } finally {
        if (!cancelled) setReadmeLoading(false);
      }
    }

    void loadDetails();
    return () => {
      cancelled = true;
    };
  }, [owner, repoName, cachedFromList]);

  const categories = useMemo(
    () => (repoData ? categorizeRepository(repoData, languages, readme) : []),
    [repoData, languages, readme]
  );

  const techTags = useMemo(
    () => (repoData ? extractGroundedTechTags(repoData, languages, readme) : []),
    [repoData, languages, readme]
  );

  const languageBreakdown = useMemo(() => {
    const entries = Object.entries(languages);
    const total = entries.reduce((sum, [, bytes]) => sum + bytes, 0);
    if (total === 0) return [];
    return entries
      .sort((a, b) => b[1] - a[1])
      .map(([name, bytes]) => ({
        name,
        bytes,
        percent: Math.round((bytes / total) * 1000) / 10,
        color: getLanguageColor(name),
      }));
  }, [languages]);

  const liveDemoUrl = useMemo(() => {
    if (!repoData) return null;
    const override = portfolioConfig.githubSettings.liveDemoOverrides[repoData.name];
    return normalizeSafeUrl(override ?? repoData.homepage);
  }, [repoData]);

  const cloneCommand = repoData
    ? `git clone https://github.com/${repoData.full_name}.git`
    : '';

  const handleCopyClone = async () => {
    if (!cloneCommand) return;
    try {
      await navigator.clipboard.writeText(cloneCommand);
      setCopiedClone(true);
      setTimeout(() => setCopiedClone(false), 2000);
    } catch {
      // ignore
    }
  };

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-9 w-40 animate-pulse rounded-xl bg-[#f8eed7]/60 dark:bg-white/[0.08]" />
        <div className="village-panel mt-6 h-48 animate-pulse rounded-3xl" />
        <div className="stone-panel mt-6 h-96 animate-pulse rounded-3xl" />
      </main>
    );
  }

  if (error || !repoData) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Link
          to="/#projects"
          className={getGameButtonClass('stone', 'px-4 py-2 text-xs')}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <div className="mt-8 rounded-3xl border-2 border-rose-500/50 bg-rose-100/95 p-6 shadow-lg dark:bg-rose-950/85">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 text-rose-600 dark:text-rose-400" />
            <div>
              <h1 className="font-display text-xl font-bold text-rose-950 dark:text-rose-100">
                Repository Not Found or Unavailable
              </h1>
              <p className="mt-1 text-sm text-rose-800 dark:text-rose-200">
                {error || `Could not load ${owner}/${repoName} from GitHub.`}
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/#projects"
          className={getGameButtonClass('stone', 'px-4 py-2 text-xs')}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Projects
        </Link>

        <div className="min-w-0 truncate rounded-full border border-black/15 bg-[#f8eed7]/90 px-3 py-1 font-mono text-xs font-semibold text-[#4a2b13] dark:border-white/10 dark:bg-[#1b1612]/90 dark:text-amber-200">
          {repoData.owner.login} / {repoData.name}
        </div>
      </div>

      {/* Hero Header Card */}
      <section className="village-panel mt-6 rounded-3xl p-5 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="flex min-w-0 flex-1 items-start gap-4">
            <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-[#7a4620]/40 bg-[#5da938]/20 p-1.5 shadow-inner sm:flex dark:border-amber-500/35 dark:bg-emerald-950/50">
              <ProjectCategoryBuildingSvg
                category={categories[0]}
                className="h-16 w-16"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-purple-500/35 bg-purple-500/15 px-3 py-0.5 text-xs font-bold text-purple-900 dark:text-purple-200"
                  >
                    {cat}
                  </span>
                ))}
                {repoData.archived && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-800 dark:text-amber-300">
                    <Archive className="h-3 w-3" />
                    Archived
                  </span>
                )}
                {repoData.fork && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-400/40 bg-slate-200/70 px-2.5 py-0.5 font-mono text-xs font-medium text-slate-700 dark:border-slate-600 dark:bg-black/30 dark:text-slate-300">
                    <GitFork className="h-3 w-3" />
                    Forked Repository
                  </span>
                )}
              </div>

              <h1 className="clash-title-shadow mt-3 break-words font-clash text-3xl tracking-wide text-[#2a1a0d] sm:text-4xl dark:text-amber-50">
                {repoData.name}
              </h1>

              <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#4a2b13] dark:text-[#e5d5bc]">
                {repoData.description ||
                  readme?.summary ||
                  'No repository description was provided on GitHub. Inspect the documentation and source breakdown below.'}
              </p>
            </div>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            {liveDemoUrl && (
              <a
                href={liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={getGameButtonClass('gold', 'w-full px-5 py-2.5 text-sm sm:w-auto')}
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            )}
            <a
              href={repoData.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className={getGameButtonClass('wood', 'w-full px-5 py-2.5 text-sm sm:w-auto')}
            >
              <GitHubIcon className="h-4 w-4" />
              View on GitHub
            </a>
          </div>
        </div>

        {/* Clone Command */}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border-2 border-[#8a572c]/35 bg-white/80 p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-amber-500/25 dark:bg-black/40">
          <div className="flex min-w-0 items-center gap-2.5">
            <Terminal className="h-4 w-4 shrink-0 text-[#92400e] dark:text-amber-400" />
            <code className="truncate font-mono text-xs font-medium text-[#2a1a0d] dark:text-amber-100">
              {cloneCommand}
            </code>
          </div>
          <button
            type="button"
            onClick={() => void handleCopyClone()}
            className={getGameButtonClass('stone', 'shrink-0 px-3 py-1.5 text-xs')}
          >
            {copiedClone ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Clone Command
              </>
            )}
          </button>
        </div>

        {/* Stats Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-2xl border border-[#8a572c]/30 bg-white/75 p-3 dark:border-amber-500/20 dark:bg-black/30">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6b4b2e] dark:text-amber-200/80">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
              Stars
            </p>
            <p className="mt-1 font-clash text-lg text-[#2a1a0d] dark:text-amber-50">
              {repoData.stargazers_count}
            </p>
          </div>

          <div className="rounded-2xl border border-[#8a572c]/30 bg-white/75 p-3 dark:border-amber-500/20 dark:bg-black/30">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6b4b2e] dark:text-amber-200/80">
              <GitFork className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              Forks
            </p>
            <p className="mt-1 font-clash text-lg text-[#2a1a0d] dark:text-amber-50">
              {repoData.forks_count}
            </p>
          </div>

          <div className="rounded-2xl border border-[#8a572c]/30 bg-white/75 p-3 dark:border-amber-500/20 dark:bg-black/30">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6b4b2e] dark:text-amber-200/80">
              <Eye className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
              Watchers
            </p>
            <p className="mt-1 font-clash text-lg text-[#2a1a0d] dark:text-amber-50">
              {repoData.watchers_count}
            </p>
          </div>

          <div className="rounded-2xl border border-[#8a572c]/30 bg-white/75 p-3 dark:border-amber-500/20 dark:bg-black/30">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6b4b2e] dark:text-amber-200/80">
              <GitBranch className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              Branch
            </p>
            <p className="mt-1 truncate font-mono text-sm font-bold text-[#2a1a0d] dark:text-amber-50">
              {repoData.default_branch}
            </p>
          </div>

          <div className="rounded-2xl border border-[#8a572c]/30 bg-white/75 p-3 dark:border-amber-500/20 dark:bg-black/30">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6b4b2e] dark:text-amber-200/80">
              <HardDrive className="h-3.5 w-3.5 text-slate-500" />
              Repo Size
            </p>
            <p className="mt-1 font-mono text-sm font-bold text-[#2a1a0d] dark:text-amber-50">
              {formatBytesCompact(repoData.size * 1024)}
            </p>
          </div>

          <div className="rounded-2xl border border-[#8a572c]/30 bg-white/75 p-3 dark:border-amber-500/20 dark:bg-black/30">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6b4b2e] dark:text-amber-200/80">
              <Calendar className="h-3.5 w-3.5 text-slate-500" />
              Last Updated
            </p>
            <p
              className="mt-1 font-mono text-sm font-bold text-[#2a1a0d] dark:text-amber-50"
              title={formatFullDate(repoData.pushed_at || repoData.updated_at)}
            >
              {formatRelativeDate(repoData.pushed_at || repoData.updated_at)}
            </p>
          </div>
        </div>
      </section>

      {/* Languages & Tech Tags */}
      <section className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="stone-panel min-w-0 rounded-3xl p-5 sm:p-6 lg:col-span-6">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-amber-50">
            <Code2 className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            Programming Languages
          </h2>

          {languageBreakdown.length > 0 ? (
            <>
              <div className="mt-4 flex h-3.5 overflow-hidden rounded-full border border-slate-400/40 bg-slate-200 p-0.5 dark:border-slate-600 dark:bg-black/40">
                {languageBreakdown.map((lang) => (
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
              <div className="mt-4 flex flex-wrap gap-3">
                {languageBreakdown.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-2 text-xs">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {lang.name}
                    </span>
                    <span className="font-mono font-semibold text-slate-600 dark:text-amber-300">
                      {lang.percent}%
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : repoData.language ? (
            <div className="mt-4 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: getLanguageColor(repoData.language) }}
              />
              <span>{repoData.language}</span>
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              No programming language bytes detected (documentation / config repository).
            </p>
          )}
        </div>

        <div className="stone-panel min-w-0 rounded-3xl p-5 sm:p-6 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-amber-50">
              Technology Tags &amp; Metadata
            </h2>
            {repoData.license && (
              <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-slate-600 dark:text-amber-300">
                <Scale className="h-3.5 w-3.5" />
                {repoData.license.spdx_id || repoData.license.name}
              </span>
            )}
          </div>

          {techTags.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {techTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-xl border border-slate-400/35 bg-white/80 px-2.5 py-1 font-mono text-xs font-semibold text-slate-800 dark:border-slate-600 dark:bg-black/30 dark:text-amber-100"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              No explicit topics or framework tags detected in repository metadata.
            </p>
          )}
        </div>
      </section>

      {/* Screenshots Gallery (if available in README) */}
      {readme && readme.screenshots.length > 0 && (
        <section className="stone-panel mt-6 rounded-3xl p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-amber-50">
            <ImageIcon className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            Project Visuals &amp; Screenshots
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {readme.screenshots.map((imgUrl, idx) => (
              <a
                key={imgUrl}
                href={imgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="overflow-hidden rounded-2xl border-2 border-slate-400/35 bg-white/80 transition hover:border-amber-500 dark:border-slate-600 dark:bg-black/40"
              >
                <img
                  src={imgUrl}
                  alt={`${repoData.name} screenshot ${idx + 1}`}
                  loading="lazy"
                  className="max-h-72 w-full object-contain"
                />
              </a>
            ))}
          </div>
        </section>
      )}

      {/* README Section */}
      <section className="village-panel mt-6 rounded-3xl p-5 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#8a572c]/25 pb-4 dark:border-amber-500/20">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#2a1a0d] dark:text-amber-50">
            <FileText className="h-4 w-4 text-[#92400e] dark:text-amber-400" />
            README.md
          </h2>
          <span className="font-mono text-xs font-semibold text-[#6b4b2e] dark:text-amber-300">
            Branch: {repoData.default_branch}
          </span>
        </div>

        {readmeLoading ? (
          <div className="space-y-3">
            <div className="h-6 w-1/3 animate-pulse rounded bg-amber-900/15 dark:bg-white/[0.08]" />
            <div className="h-4 w-full animate-pulse rounded bg-amber-900/15 dark:bg-white/[0.08]" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-amber-900/15 dark:bg-white/[0.08]" />
            <div className="h-32 w-full animate-pulse rounded bg-amber-900/15 dark:bg-white/[0.08]" />
          </div>
        ) : readme?.content ? (
          <MarkdownViewer
            content={readme.content}
            owner={repoData.owner.login}
            repo={repoData.name}
            defaultBranch={repoData.default_branch}
          />
        ) : (
          <div className="rounded-2xl border-2 border-dashed border-[#8a572c]/40 bg-white/65 p-6 dark:border-amber-500/30 dark:bg-black/25">
            <h3 className="font-display text-base font-bold text-[#2a1a0d] dark:text-amber-50">
              No README.md Found in Repository
            </h3>
            <p className="mt-2 text-sm text-[#5c432c] dark:text-[#d6c5ad]">
              This repository does not currently include a README file. Here is the verified GitHub metadata summary instead:
            </p>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold text-[#6b4b2e] dark:text-amber-300/80">
                  Full Repository
                </dt>
                <dd className="font-mono font-semibold text-[#2a1a0d] dark:text-amber-50">
                  {repoData.full_name}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#6b4b2e] dark:text-amber-300/80">
                  Created On
                </dt>
                <dd className="font-mono font-semibold text-[#2a1a0d] dark:text-amber-50">
                  {formatFullDate(repoData.created_at)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#6b4b2e] dark:text-amber-300/80">
                  Last Pushed
                </dt>
                <dd className="font-mono font-semibold text-[#2a1a0d] dark:text-amber-50">
                  {formatFullDate(repoData.pushed_at || repoData.updated_at)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#6b4b2e] dark:text-amber-300/80">
                  Open Issues
                </dt>
                <dd className="font-mono font-semibold text-[#2a1a0d] dark:text-amber-50">
                  {repoData.open_issues_count}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </section>
    </main>
  );
}
