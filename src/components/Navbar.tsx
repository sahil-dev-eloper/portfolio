import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, RefreshCw, Shield, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { portfolioConfig } from '../config/portfolio.config';
import { useTheme } from '../context/ThemeContext';
import { useSound } from '../context/SoundContext';
import { usePortfolioData } from '../context/PortfolioDataContext';

const NAV_ITEMS = [
  { label: 'About', hash: 'about', village: 'Town Hall' },
  { label: 'Overview', hash: 'overview', village: 'Trophy Hall' },
  { label: 'Skills', hash: 'skills', village: 'Barracks' },
  { label: 'Projects', hash: 'projects', village: "Builder's Hut" },
  { label: 'Experience', hash: 'experience', village: 'Clan Castle' },
  { label: 'Contact', hash: 'contact', village: 'Guild Hall' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { soundEnabled, toggleSound, playSound } = useSound();
  const { loading, enriching, refresh, rateLimit } = usePortfolioData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (hash: string) => {
    playSound('scroll');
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
    <header className="wood-plank-bar sticky top-0 z-50 border-b-[3px] border-[#3d200a] dark:border-[#1e1005]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => {
            playSound('click');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-[#fef3c7]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-amber-300 bg-gradient-to-b from-amber-400 to-amber-600 text-[#3b1d06] shadow-[inset_0_2px_0_rgba(255,255,255,0.6),0_2px_0_#78350f] transition-transform group-hover:scale-105">
            <Shield className="h-4 w-4 fill-current" />
          </span>
          <span className="truncate font-clash text-lg tracking-wide text-amber-50 drop-shadow">
            {portfolioConfig.name}
          </span>
          <span className="hidden shrink-0 rounded-full border border-amber-300/35 bg-black/25 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-200 sm:inline-block">
            @{portfolioConfig.githubUsername}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.hash}
              type="button"
              onClick={() => handleNavClick(item.hash)}
              title={`${item.village} (${item.label})`}
              className="rounded-xl border border-transparent px-3 py-1.5 font-display text-sm font-semibold text-amber-100/90 transition hover:border-amber-300/40 hover:bg-black/20 hover:text-amber-300"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {rateLimit && (
            <span
              title={`GitHub API Rate Limit: ${rateLimit.remaining}/${rateLimit.limit} remaining`}
              className="hidden items-center gap-1.5 rounded-full border border-amber-300/30 bg-black/30 px-2.5 py-1 font-mono text-[11px] text-amber-100 lg:inline-flex"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  rateLimit.remaining > 10 ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              API {rateLimit.remaining}/{rateLimit.limit}
            </span>
          )}

          <button
            type="button"
            onClick={() => {
              playSound('coin');
              void refresh();
            }}
            disabled={loading}
            title="Sync latest repositories from GitHub"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border-2 border-[#3d200a] bg-gradient-to-b from-[#fef3c7] to-[#fde68a] px-2.5 text-xs font-bold text-[#3b1d06] shadow-[inset_0_1px_0_#fff,0_2px_0_#78350f] transition hover:brightness-105 active:translate-y-0.5 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading || enriching ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Sync</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Mute village sound effects' : 'Enable village sound effects'}
            title={soundEnabled ? 'Sound FX: On' : 'Sound FX: Off'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#3d200a] bg-black/25 text-amber-200 transition hover:border-amber-300/60 hover:bg-black/40 hover:text-amber-100"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              playSound('click');
              toggleTheme();
            }}
            aria-label={`Switch to ${theme === 'dark' ? 'day' : 'night'} village mode`}
            title={theme === 'dark' ? 'Switch to Sunlit Day Village' : 'Switch to Moonlit Night Village'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#3d200a] bg-black/25 text-amber-200 transition hover:border-amber-300/60 hover:bg-black/40 hover:text-amber-100"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={portfolioConfig.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="hidden h-9 w-9 items-center justify-center rounded-xl border-2 border-[#3d200a] bg-black/25 text-amber-200 transition hover:border-amber-300/60 hover:bg-black/40 hover:text-amber-100 sm:inline-flex"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => {
              playSound('click');
              setMobileOpen((prev) => !prev);
            }}
            aria-label="Toggle mobile menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#3d200a] bg-black/25 text-amber-100 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t-2 border-[#3d200a] bg-[#4a2810] px-4 py-3 md:hidden dark:bg-[#231409]">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => handleNavClick(item.hash)}
                className="flex items-center justify-between rounded-xl border border-amber-300/15 bg-black/20 px-3.5 py-2.5 text-left text-sm font-semibold text-amber-50 hover:bg-black/35"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-amber-300">{item.village}</span>
              </button>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-amber-300/20 pt-3">
              <a
                href={portfolioConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium text-amber-100"
              >
                <GitHubIcon className="h-4 w-4" />
                @{portfolioConfig.githubUsername}
              </a>
              {rateLimit && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-black/25 px-2.5 py-1 font-mono text-[11px] text-amber-100">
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
