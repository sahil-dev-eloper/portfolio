import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, RefreshCw, Sun, Terminal, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { portfolioConfig } from '../config/portfolio.config';
import { useTheme } from '../context/ThemeContext';
import { usePortfolioData } from '../context/PortfolioDataContext';

const NAV_ITEMS = [
  { label: 'About', hash: 'about' },
  { label: 'Overview', hash: 'overview' },
  { label: 'Skills', hash: 'skills' },
  { label: 'Projects', hash: 'projects' },
  { label: 'Experience', hash: 'experience' },
  { label: 'Contact', hash: 'contact' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { loading, enriching, refresh, rateLimit } = usePortfolioData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${hash}`);
      return;
    }
    const el = document.getElementById(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-zinc-50/80 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#09090B]/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-violet-600 transition-colors group-hover:bg-violet-500/20 dark:text-violet-400">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="truncate font-display text-base">{portfolioConfig.name}</span>
          <span className="hidden shrink-0 rounded-full border border-zinc-200 px-2 py-0.5 font-mono text-[11px] font-normal text-zinc-500 sm:inline-block dark:border-white/10 dark:text-zinc-400">
            @{portfolioConfig.githubUsername}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.hash}
              type="button"
              onClick={() => handleNavClick(item.hash)}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-200/60 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-50"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {rateLimit && (
            <span
              title={`GitHub API Rate Limit: ${rateLimit.remaining}/${rateLimit.limit} remaining`}
              className="hidden items-center gap-1.5 rounded-full border border-zinc-200 bg-white/70 px-2.5 py-1 font-mono text-[11px] text-zinc-600 lg:inline-flex dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  rateLimit.remaining > 10 ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              API {rateLimit.remaining}/{rateLimit.limit}
            </span>
          )}

          <button
            type="button"
            onClick={() => void refresh()}
            disabled={loading}
            title="Sync latest repositories from GitHub"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition hover:border-violet-500/40 hover:text-violet-600 disabled:opacity-50 dark:border-white/[0.08] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-violet-500/40 dark:hover:text-violet-400"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading || enriching ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Sync</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-violet-500/40 dark:hover:text-violet-400"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={portfolioConfig.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:border-violet-500/40 hover:text-violet-600 sm:inline-flex dark:border-white/[0.08] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-violet-500/40 dark:hover:text-violet-400"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 md:hidden dark:border-white/[0.08] dark:bg-[#111114] dark:text-zinc-300"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-zinc-50 px-4 py-3 md:hidden dark:border-white/[0.08] dark:bg-[#09090B]">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => handleNavClick(item.hash)}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-zinc-700 hover:bg-zinc-200/70 dark:text-zinc-300 dark:hover:bg-white/[0.06]"
              >
                {item.label}
              </button>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-zinc-200/80 pt-3 dark:border-white/[0.08]">
              <a
                href={portfolioConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                <GitHubIcon className="h-4 w-4" />
                @{portfolioConfig.githubUsername}
              </a>
              {rateLimit && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      rateLimit.remaining > 10 ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                  />
                  API {rateLimit.remaining}/{rateLimit.limit}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
