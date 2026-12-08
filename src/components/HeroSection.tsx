import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Code2,
  Download,
  FolderGit2,
  GitBranch,
  Hammer,
  Mail,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { Link } from 'react-router-dom';
import { portfolioConfig } from '../config/portfolio.config';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { useSound } from '../context/SoundContext';
import { formatRelativeDate, getLanguageColor } from '../utils/format';
import { VillageHeroMap } from './village/VillageHeroMap';
import { getGameButtonClass } from './village/VillageUI';

export function HeroSection() {
  const { profile, repos, loading } = usePortfolioData();
  const { playSound } = useSound();

  const avatarUrl = portfolioConfig.profileImage || profile?.avatar_url;
  const recentRepos = repos.slice(0, 3);
  const totalRepos = profile?.public_repos ?? repos.length;

  const scrollToProjects = () => {
    playSound('build');
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden pb-12 pt-8 sm:pb-16 sm:pt-12">
      {/* Atmospheric sky glow */}
      <div className="pointer-events-none absolute -top-36 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-amber-300/20 blur-[120px] dark:bg-emerald-500/15" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Command Banner & Chief's Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="village-panel rounded-3xl p-5 sm:p-7">
              {portfolioConfig.availability.enabled && (
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-emerald-700/40 bg-emerald-600/15 px-3 py-1 text-xs font-bold text-emerald-900 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-200">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span>{portfolioConfig.availability.statusText}</span>
                </div>
              )}

              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#92400e] dark:text-amber-300">
                {portfolioConfig.roles.join(' · ')}
              </p>

              <h1 className="clash-title-shadow mt-2 font-clash text-4xl tracking-wide text-[#2a1a0d] sm:text-5xl dark:text-amber-50">
                {portfolioConfig.name}
              </h1>

              <p className="mt-3 text-base font-bold text-[#4a2b13] sm:text-lg dark:text-amber-100">
                {portfolioConfig.headline}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#5c432c] dark:text-[#d6c5ad]">
                {portfolioConfig.shortIntro}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className={getGameButtonClass('gold', 'w-full px-5 py-3 text-sm sm:w-auto')}
                >
                  <FolderGit2 className="h-4 w-4" />
                  Explore Projects
                  <ArrowDownRight className="h-4 w-4" />
                </button>

                <a
                  href={portfolioConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound('coin')}
                  className={getGameButtonClass('wood', 'w-full px-5 py-3 text-sm sm:w-auto')}
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </div>

              {/* Guild Social Crests */}
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t-2 border-[#8a572c]/20 pt-5 dark:border-amber-500/15">
                <a
                  href={portfolioConfig.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#8a572c]/35 bg-white/75 px-3 py-1.5 text-xs font-semibold text-[#3b2311] transition hover:border-amber-600 hover:bg-amber-100 dark:border-amber-500/25 dark:bg-black/30 dark:text-amber-100 dark:hover:border-amber-400"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>

                <a
                  href={portfolioConfig.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#8a572c]/35 bg-white/75 px-3 py-1.5 text-xs font-semibold text-[#3b2311] transition hover:border-amber-600 hover:bg-amber-100 dark:border-amber-500/25 dark:bg-black/30 dark:text-amber-100 dark:hover:border-amber-400"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>

                {portfolioConfig.socialLinks.codolio && (
                  <a
                    href={portfolioConfig.socialLinks.codolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#8a572c]/35 bg-white/75 px-3 py-1.5 text-xs font-semibold text-[#3b2311] transition hover:border-amber-600 hover:bg-amber-100 dark:border-amber-500/25 dark:bg-black/30 dark:text-amber-100 dark:hover:border-amber-400"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Codolio
                  </a>
                )}

                <a
                  href={`mailto:${portfolioConfig.email}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#8a572c]/35 bg-white/75 px-3 py-1.5 text-xs font-semibold text-[#3b2311] transition hover:border-amber-600 hover:bg-amber-100 dark:border-amber-500/25 dark:bg-black/30 dark:text-amber-100 dark:hover:border-amber-400"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {portfolioConfig.email}
                </a>
              </div>
            </div>

            {/* Town Hall Chief's Ledger (Live Sync Card) */}
            <div className="stone-panel mt-5 rounded-3xl p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 border-b-2 border-slate-400/30 pb-3.5 dark:border-slate-600/40">
                <div className="flex min-w-0 items-center gap-3">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={portfolioConfig.name}
                      className="h-11 w-11 shrink-0 rounded-xl border-2 border-amber-500 object-cover shadow"
                    />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-amber-500 bg-amber-500/20 font-clash text-lg text-[#78350f] dark:text-amber-300">
                      SD
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 font-display font-bold text-slate-900 dark:text-amber-50">
                      <span className="truncate">{profile?.name || portfolioConfig.name}</span>
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                    </div>
                    <p className="truncate font-mono text-xs text-slate-600 dark:text-slate-400">
                      github.com/{portfolioConfig.githubUsername}
                    </p>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-600/40 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                  <GitBranch className="h-3 w-3" />
                  Live Sync
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-slate-400/35 bg-white/65 p-2.5 dark:border-slate-700 dark:bg-black/25">
                  <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    Public Repos
                  </p>
                  <p className="mt-0.5 font-clash text-xl text-slate-900 dark:text-amber-100">
                    {loading ? '—' : totalRepos}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-400/35 bg-white/65 p-2.5 dark:border-slate-700 dark:bg-black/25">
                  <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    Followers
                  </p>
                  <p className="mt-0.5 font-clash text-xl text-slate-900 dark:text-amber-100">
                    {loading ? '—' : profile?.followers ?? 0}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-400/35 bg-white/65 p-2.5 dark:border-slate-700 dark:bg-black/25">
                  <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    Categories
                  </p>
                  <p className="mt-0.5 font-clash text-xl text-slate-900 dark:text-amber-100">
                    {loading
                      ? '—'
                      : new Set(repos.flatMap((r) => r.categories)).size}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-amber-300/80">
                  <Hammer className="h-3 w-3" />
                  Latest Village Builds
                </p>
                <div className="space-y-2">
                  {loading
                    ? Array.from({ length: 3 }).map((_, idx) => (
                        <div
                          key={idx}
                          className="h-11 animate-pulse rounded-xl bg-slate-300/60 dark:bg-white/[0.06]"
                        />
                      ))
                    : recentRepos.map((repo) => (
                        <Link
                          key={repo.id}
                          to={`/projects/${repo.owner.login}/${repo.name}`}
                          className="group flex items-center justify-between rounded-xl border border-slate-400/35 bg-white/75 px-3 py-2 transition hover:border-amber-500 hover:bg-amber-50 dark:border-slate-700 dark:bg-black/25 dark:hover:border-amber-400/60 dark:hover:bg-amber-500/10"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-mono text-xs font-bold text-slate-900 group-hover:text-amber-700 dark:text-amber-50 dark:group-hover:text-amber-300">
                              {repo.name}
                            </p>
                            <p className="mt-0.5 flex items-center gap-2 truncate text-[11px] text-slate-600 dark:text-slate-400">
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
                          <span className="ml-3 shrink-0 font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            {formatRelativeDate(repo.pushed_at || repo.updated_at)}
                          </span>
                        </Link>
                      ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Isometric Fantasy Village Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="min-w-0 lg:col-span-7"
          >
            <VillageHeroMap />

            {/* Quick Village Legend Strip */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: 'Town Hall', sub: 'About Me', hash: 'about' },
                { label: "Builder's Hut", sub: 'Projects', hash: 'projects' },
                { label: 'Barracks & Lab', sub: 'Tech & AI Skills', hash: 'skills' },
                { label: 'Clan & Guild', sub: 'Career & Contact', hash: 'contact' },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    playSound('click');
                    document.getElementById(item.hash)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="village-panel rounded-2xl px-3 py-2.5 text-left transition hover:-translate-y-0.5 hover:border-amber-500"
                >
                  <p className="font-display text-xs font-bold text-[#2a1a0d] dark:text-amber-100">
                    {item.label}
                  </p>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wide text-[#92400e] dark:text-amber-400">
                    {item.sub}
                  </p>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
