import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Code2,
  Download,
  FolderGit2,
  GitBranch,
  Mail,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { Link } from 'react-router-dom';
import { portfolioConfig } from '../config/portfolio.config';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { formatRelativeDate, getLanguageColor } from '../utils/format';

export function HeroSection() {
  const { profile, repos, loading } = usePortfolioData();

  const avatarUrl = portfolioConfig.profileImage || profile?.avatar_url;
  const recentRepos = repos.slice(0, 3);
  const totalRepos = profile?.public_repos ?? repos.length;

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-white/[0.08]">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px] dark:bg-violet-600/20" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="min-w-0 lg:col-span-7"
          >
            {portfolioConfig.availability.enabled && (
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>{portfolioConfig.availability.statusText}</span>
              </div>
            )}

            <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
              {portfolioConfig.roles.join(' · ')}
            </p>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl dark:text-zinc-50">
              {portfolioConfig.name}
            </h1>

            <p className="mt-4 max-w-2xl text-lg font-medium text-zinc-700 sm:text-xl dark:text-zinc-200">
              {portfolioConfig.headline}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {portfolioConfig.shortIntro}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 sm:w-auto dark:focus:ring-offset-[#09090B]"
              >
                <FolderGit2 className="h-4 w-4" />
                Explore Projects
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <a
                href={portfolioConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:border-violet-500/50 hover:text-violet-600 sm:w-auto dark:border-white/[0.12] dark:bg-[#111114] dark:text-zinc-100 dark:hover:border-violet-500/50 dark:hover:text-violet-400"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={portfolioConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-zinc-700 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-violet-500/40 dark:hover:text-violet-400"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>

              <a
                href={portfolioConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-zinc-700 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-violet-500/40 dark:hover:text-violet-400"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>

              {portfolioConfig.socialLinks.codolio && (
                <a
                  href={portfolioConfig.socialLinks.codolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-zinc-700 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-violet-500/40 dark:hover:text-violet-400"
                >
                  <Code2 className="h-4 w-4" />
                  Codolio
                </a>
              )}

              <a
                href={`mailto:${portfolioConfig.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-zinc-700 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-violet-500/40 dark:hover:text-violet-400"
              >
                <Mail className="h-4 w-4" />
                {portfolioConfig.email}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="rounded-2xl border border-zinc-200 bg-white/90 p-4 shadow-xl shadow-black/5 backdrop-blur-xl sm:p-5 dark:border-white/[0.08] dark:bg-[#111114]/90 dark:shadow-black/40">
              <div className="flex items-center justify-between gap-2 border-b border-zinc-200 pb-4 dark:border-white/[0.08]">
                <div className="flex min-w-0 items-center gap-3">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={portfolioConfig.name}
                      className="h-11 w-11 shrink-0 rounded-xl border border-violet-500/30 object-cover sm:h-12 sm:w-12"
                    />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 font-display text-lg font-bold text-violet-500 sm:h-12 sm:w-12">
                      SD
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 font-semibold text-zinc-900 dark:text-zinc-50">
                      <span className="truncate">{profile?.name || portfolioConfig.name}</span>
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-violet-500" />
                    </div>
                    <p className="truncate font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      github.com/{portfolioConfig.githubUsername}
                    </p>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-violet-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-violet-600 dark:text-violet-300">
                  <GitBranch className="h-3 w-3" />
                  Live Sync
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                <div className="rounded-xl border border-zinc-200/80 bg-zinc-50 p-2.5 sm:p-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
                  <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    Public Repos
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    {loading ? '—' : totalRepos}
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-200/80 bg-zinc-50 p-2.5 sm:p-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
                  <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    Followers
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    {loading ? '—' : profile?.followers ?? 0}
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-200/80 bg-zinc-50 p-2.5 sm:p-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
                  <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    Categories
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    {loading
                      ? '—'
                      : new Set(repos.flatMap((r) => r.categories)).size}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Latest Public Activity
                </p>
                <div className="space-y-2">
                  {loading
                    ? Array.from({ length: 3 }).map((_, idx) => (
                        <div
                          key={idx}
                          className="h-12 animate-pulse rounded-xl bg-zinc-200/70 dark:bg-white/[0.05]"
                        />
                      ))
                    : recentRepos.map((repo) => (
                        <Link
                          key={repo.id}
                          to={`/projects/${repo.owner.login}/${repo.name}`}
                          className="group flex items-center justify-between rounded-xl border border-zinc-200/70 bg-zinc-50/70 px-3 py-2.5 transition hover:border-violet-500/40 hover:bg-violet-500/5 dark:border-white/[0.06] dark:bg-white/[0.02] dark:hover:border-violet-500/40 dark:hover:bg-violet-500/[0.06]"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-mono text-xs font-semibold text-zinc-900 group-hover:text-violet-600 dark:text-zinc-100 dark:group-hover:text-violet-400">
                              {repo.name}
                            </p>
                            <p className="mt-0.5 flex items-center gap-2 truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                              {repo.language && (
                                <span className="inline-flex shrink-0 items-center gap-1">
                                  <span
                                    className="h-2 w-2 rounded-full"
                                    style={{ backgroundColor: getLanguageColor(repo.language) }}
                                  />
                                  {repo.language}
                                </span>
                              )}
                              <span className="shrink-0">·</span>
                              <span className="truncate">{repo.categories[0]}</span>
                            </p>
                          </div>
                          <span className="ml-3 shrink-0 font-mono text-[11px] text-zinc-400">
                            {formatRelativeDate(repo.pushed_at || repo.updated_at)}
                          </span>
                        </Link>
                      ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
