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

interface ProjectCardProps {
  repo: EnrichedRepo;
  index?: number;
  variant?: 'default' | 'featured';
}

export function ProjectCard({ repo, index = 0, variant = 'default' }: ProjectCardProps) {
  const detailPath = `/projects/${repo.owner.login}/${repo.name}`;
  const descriptionText =
    repo.description ||
    repo.readme?.summary ||
    'Public repository on GitHub — open project details to inspect code metadata and files.';

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.24) }}
      className={`group relative flex h-full flex-col justify-between rounded-2xl border p-5 transition duration-200 hover:-translate-y-0.5 ${
        variant === 'featured'
          ? 'border-violet-500/30 bg-gradient-to-b from-violet-500/[0.06] to-white shadow-lg shadow-violet-500/5 hover:border-violet-500/60 dark:from-violet-500/[0.09] dark:to-[#111114]'
          : 'border-zinc-200 bg-white hover:border-violet-500/40 dark:border-white/[0.08] dark:bg-[#111114] dark:hover:border-violet-500/40'
      }`}
    >
      <div>
        {/* Header Row */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              {repo.isFeatured && (
                <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-violet-600 dark:text-violet-300">
                  <Sparkles className="h-2.5 w-2.5" />
                  Featured
                </span>
              )}
              {repo.archived && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-700 dark:text-amber-300">
                  <Archive className="h-2.5 w-2.5" />
                  Archived
                </span>
              )}
              {repo.fork && (
                <span className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-zinc-400">
                  <GitFork className="h-2.5 w-2.5" />
                  Fork
                </span>
              )}
            </div>

            <Link
              to={detailPath}
              className="mt-1.5 block truncate font-display text-lg font-bold tracking-tight text-zinc-950 transition group-hover:text-violet-600 dark:text-zinc-50 dark:group-hover:text-violet-400"
            >
              {repo.name}
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {repo.liveDemoUrl && (
              <a
                href={repo.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Live Demo"
                aria-label={`Open live demo for ${repo.name}`}
                className="rounded-lg border border-zinc-200 p-2 text-zinc-500 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:text-zinc-400 dark:hover:text-violet-400"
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
              className="rounded-lg border border-zinc-200 p-2 text-zinc-500 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:text-zinc-400 dark:hover:text-violet-400"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Description */}
        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {descriptionText}
        </p>

        {/* Categories */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {repo.categories.slice(0, 2).map((cat) => (
            <span
              key={cat}
              className="rounded-md bg-violet-500/10 px-2 py-0.5 text-[11px] font-medium text-violet-700 dark:text-violet-300"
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
                className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-zinc-300"
              >
                {tag}
              </span>
            ))}
            {repo.techTags.length > 5 && (
              <span className="px-1 font-mono text-[11px] text-zinc-400">
                +{repo.techTags.length - 5}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer Metadata & Action */}
      <div className="mt-5 border-t border-zinc-200/70 pt-3.5 dark:border-white/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <div className="flex items-center gap-3">
            {repo.language && (
              <span className="inline-flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: getLanguageColor(repo.language) }}
                />
                {repo.language}
              </span>
            )}

            <span className="inline-flex items-center gap-1" title="Stars">
              <Star className="h-3.5 w-3.5 text-amber-400" />
              {repo.stargazers_count}
            </span>

            <span className="inline-flex items-center gap-1" title="Forks">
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
          className="mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-900 transition hover:border-violet-500/50 hover:bg-violet-600 hover:text-white dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-100 dark:hover:border-violet-500 dark:hover:bg-violet-600"
        >
          View Project Details
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}
