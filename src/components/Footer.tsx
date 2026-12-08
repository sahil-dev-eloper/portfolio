import { Code2, Mail, Shield } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, XIcon } from './BrandIcons';
import { portfolioConfig } from '../config/portfolio.config';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="wood-plank-bar border-t-[3px] border-[#3d200a] py-9 dark:border-[#1e1005]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <Shield className="h-4 w-4 text-amber-300" />
            <p className="font-clash text-base tracking-wide text-amber-50">
              {portfolioConfig.name}
            </p>
          </div>
          <p className="mt-1 text-xs font-medium text-amber-100/80">
            &copy; {currentYear} {portfolioConfig.name}. Live-powered by GitHub REST API.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold text-amber-100/90">
          <a href="/#about" className="transition hover:text-amber-300">
            About
          </a>
          <a href="/#overview" className="transition hover:text-amber-300">
            Overview
          </a>
          <a href="/#skills" className="transition hover:text-amber-300">
            Skills
          </a>
          <a href="/#projects" className="transition hover:text-amber-300">
            Projects
          </a>
          <a href="/#experience" className="transition hover:text-amber-300">
            Experience
          </a>
          <a href="/#contact" className="transition hover:text-amber-300">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={portfolioConfig.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-xl border-2 border-[#3d200a] bg-black/25 p-2 text-amber-200 transition hover:border-amber-300/60 hover:text-amber-100"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={portfolioConfig.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-xl border-2 border-[#3d200a] bg-black/25 p-2 text-amber-200 transition hover:border-amber-300/60 hover:text-amber-100"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          {portfolioConfig.socialLinks.x && (
            <a
              href={portfolioConfig.socialLinks.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="rounded-xl border-2 border-[#3d200a] bg-black/25 p-2 text-amber-200 transition hover:border-amber-300/60 hover:text-amber-100"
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
              className="rounded-xl border-2 border-[#3d200a] bg-black/25 p-2 text-amber-200 transition hover:border-amber-300/60 hover:text-amber-100"
            >
              <Code2 className="h-4 w-4" />
            </a>
          )}
          <a
            href={`mailto:${portfolioConfig.email}`}
            aria-label="Email"
            className="rounded-xl border-2 border-[#3d200a] bg-black/25 p-2 text-amber-200 transition hover:border-amber-300/60 hover:text-amber-100"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
