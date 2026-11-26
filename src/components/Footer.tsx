import { Code2, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, XIcon } from './BrandIcons';
import { portfolioConfig } from '../config/portfolio.config';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-50 py-10 dark:border-white/[0.08] dark:bg-[#09090B]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {portfolioConfig.name}
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            &copy; {currentYear} {portfolioConfig.name}. Live-powered by GitHub REST API.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <a href="/#about" className="hover:text-violet-600 dark:hover:text-violet-400">
            About
          </a>
          <a href="/#overview" className="hover:text-violet-600 dark:hover:text-violet-400">
            Overview
          </a>
          <a href="/#projects" className="hover:text-violet-600 dark:hover:text-violet-400">
            Projects
          </a>
          <a href="/#contact" className="hover:text-violet-600 dark:hover:text-violet-400">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={portfolioConfig.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-zinc-200 p-2 text-zinc-600 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:text-zinc-400 dark:hover:text-violet-400"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={portfolioConfig.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-zinc-200 p-2 text-zinc-600 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:text-zinc-400 dark:hover:text-violet-400"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          {portfolioConfig.socialLinks.x && (
            <a
              href={portfolioConfig.socialLinks.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="rounded-lg border border-zinc-200 p-2 text-zinc-600 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:text-zinc-400 dark:hover:text-violet-400"
            >
              <XIcon className="h-4 w-4" />
            </a>
          )}
          {portfolioConfig.socialLinks.codolio && (
            <a
              href={portfolioConfig.socialLinks.codolio}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Codolio"
              title="Codolio Profile"
              className="rounded-lg border border-zinc-200 p-2 text-zinc-600 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:text-zinc-400 dark:hover:text-violet-400"
            >
              <Code2 className="h-4 w-4" />
            </a>
          )}
          <a
            href={`mailto:${portfolioConfig.email}`}
            aria-label="Email"
            className="rounded-lg border border-zinc-200 p-2 text-zinc-600 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:text-zinc-400 dark:hover:text-violet-400"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
