import { motion } from 'framer-motion';
import {
  Archive,
  ArrowUpRight,
  Clock,
  ExternalLink,
  GitFork,
  Sparkles,
  Star,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { Link } from 'react-router-dom';
import type { EnrichedRepo } from '../types/github';
import { formatRelativeDate, getLanguageColor } from '../utils/format';
import { ProjectCategoryBuildingSvg } from './village/VillageBuildings';
import { getGameButtonClass } from './village/VillageUI';

interface ProjectCardProps {
  repo: EnrichedRepo;
  index?: number;
  variant?: 'default' | 'featured';
}

export function ProjectCard({ repo, index = 0, variant = 'default' }: ProjectCardProps) {
  const detailPath = `/projects/${repo.owner.login}/${repo.name}`;
  const primaryCategory = repo.categories[0];
  const descriptionText =
    repo.description ||
    repo.readme?.summary ||
    'Public repository on GitHub — open project details to inspect code metadata and files.';

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.24) }}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-5 transition duration-200 hover:-translate-y-1 ${
        variant === 'featured'
          ? 'village-panel border-amber-500 ring-2 ring-amber-400/35 dark:border-amber-400/70'
          : 'stone-panel hover:border-amber-500'
      }`}
    >
      {/* Top Roof Accent Strip */}
      <div
        className={`absolute inset-x-0 top-0 h-1.5 ${
          variant === 'featured'
            ? 'bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-600'
            : 'bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-700'
        }`}
      />

      <div>
        {/* Header Row with Category Building Illustration */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border-2 border-[#7a4620]/35 bg-[#5da938]/20 p-1 shadow-inner dark:border-amber-500/30 dark:bg-emerald-950/50">
              <ProjectCategoryBuildingSvg
                category={primaryCategory}
                className="h-11 w-11 transition-transform duration-200 group-hover:scale-110"
              />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                {repo.isFeatured && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-600/40 bg-amber-400/25 px-2 py-0.5 font-mono text-[10px] font-bold text-[#78350f] dark:text-amber-300">
                    <Sparkles className="h-2.5 w-2.5" />
                    Featured
                  </span>
                )}
                {repo.archived && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-800 dark:text-amber-300">
                    <Archive className="h-2.5 w-2.5" />
                    Archived
                  </span>
                )}
                {repo.fork && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-400/40 bg-slate-200/70 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:border-slate-600 dark:bg-black/30 dark:text-slate-300">
                    <GitFork className="h-2.5 w-2.5" />
                    Fork
                  </span>
                )}
              </div>

              <Link
                to={detailPath}
                className="mt-1 block truncate font-display text-lg font-bold tracking-tight text-[#2a1a0d] transition group-hover:text-[#b45309] dark:text-amber-50 dark:group-hover:text-amber-300"
              >
                {repo.name}
              </Link>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {repo.liveDemoUrl && (
              <a
                href={repo.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Live Demo"
                aria-label={`Open live demo for ${repo.name}`}
                className="rounded-xl border border-[#8a572c]/35 bg-white/80 p-2 text-[#5c3415] transition hover:border-amber-500 hover:bg-amber-100 dark:border-slate-600 dark:bg-black/30 dark:text-amber-200 dark:hover:border-amber-400"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              title="Open on GitHub"
              aria-label={`View ${repo.name} on GitHub`}
              className="rounded-xl border border-[#8a572c]/35 bg-white/80 p-2 text-[#5c3415] transition hover:border-amber-500 hover:bg-amber-100 dark:border-slate-600 dark:bg-black/30 dark:text-amber-200 dark:hover:border-amber-400"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Description */}
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#4a2b13] dark:text-[#d6c5ad]">
          {descriptionText}
        </p>

        {/* Categories */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {repo.categories.slice(0, 2).map((cat) => (
            <span
              key={cat}
              className="rounded-lg border border-purple-500/30 bg-purple-500/10 px-2 py-0.5 text-[11px] font-semibold text-purple-900 dark:border-purple-400/30 dark:bg-purple-500/15 dark:text-purple-200"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Tech Tags */}
        {repo.techTags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {repo.techTags.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-slate-400/35 bg-white/75 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-800 dark:border-slate-600/60 dark:bg-black/30 dark:text-slate-200"
              >
                {tag}
              </span>
            ))}
            {repo.techTags.length > 5 && (
              <span className="px-1 font-mono text-[11px] font-semibold text-[#6b4b2e] dark:text-amber-300/70">
                +{repo.techTags.length - 5}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer Metadata & Action */}
      <div className="mt-5 border-t-2 border-slate-400/25 pt-3.5 dark:border-white/[0.08]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5c432c] dark:text-[#c8b69b]">
          <div className="flex items-center gap-3">
            {repo.language && (
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#2a1a0d] dark:text-amber-50">
                <span
                  className="h-2.5 w-2.5 rounded-full ring-1 ring-black/20"
                  style={{ backgroundColor: getLanguageColor(repo.language) }}
                />
                {repo.language}
              </span>
            )}

            <span className="inline-flex items-center gap-1 font-semibold" title="Stars">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
              {repo.stargazers_count}
            </span>

            <span className="inline-flex items-center gap-1 font-semibold" title="Forks">
              <GitFork className="h-3.5 w-3.5" />
              {repo.forks_count}
            </span>
          </div>

          <span
            className="inline-flex items-center gap-1 font-mono text-[11px]"
            title={`Last updated ${repo.updated_at}`}
          >
            <Clock className="h-3 w-3" />
            {formatRelativeDate(repo.pushed_at || repo.updated_at)}
          </span>
        </div>

        <Link
          to={detailPath}
          className={getGameButtonClass(
            variant === 'featured' ? 'gold' : 'stone',
            'mt-3.5 w-full px-3.5 py-2 text-xs'
          )}
        >
          View Project Details
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}
