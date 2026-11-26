import { useState, type FormEvent } from 'react';
import { Check, Code2, Copy, Mail, Send } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, XIcon } from './BrandIcons';
import { portfolioConfig } from '../config/portfolio.config';

export function ContactSection() {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;

    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Hi ${portfolioConfig.name},\n\n${message.trim()}\n\nBest regards,\n${senderName.trim()}\n${senderEmail.trim()}`
    );

    window.location.href = `mailto:${portfolioConfig.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmittedNotice(
      'Your default email client has been opened with your pre-filled message.'
    );
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
              Get In Touch
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
              Let&apos;s build something impactful.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              Whether you&apos;re hiring for Software Engineering, Full Stack, or AI Engineer roles, or want to collaborate on a project, feel free to reach out directly.
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-white/[0.08] dark:bg-[#111114]">
                <a
                  href={`mailto:${portfolioConfig.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-zinc-900 hover:text-violet-600 dark:text-zinc-100 dark:hover:text-violet-400"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="truncate">{portfolioConfig.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:text-zinc-400 dark:hover:text-violet-400"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={portfolioConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium text-zinc-900 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:bg-[#111114] dark:text-zinc-100 dark:hover:text-violet-400"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                  <GitHubIcon className="h-4 w-4" />
                </span>
                <span>github.com/{portfolioConfig.githubUsername}</span>
              </a>

              <a
                href={portfolioConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium text-zinc-900 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:bg-[#111114] dark:text-zinc-100 dark:hover:text-violet-400"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                  <LinkedInIcon className="h-4 w-4" />
                </span>
                <span>LinkedIn Profile</span>
              </a>

              {portfolioConfig.socialLinks.x && (
                <a
                  href={portfolioConfig.socialLinks.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium text-zinc-900 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:bg-[#111114] dark:text-zinc-100 dark:hover:text-violet-400"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                    <XIcon className="h-4 w-4" />
                  </span>
                  <span>x.com/SahilDargar</span>
                </a>
              )}

              {portfolioConfig.socialLinks.codolio && (
                <a
                  href={portfolioConfig.socialLinks.codolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium text-zinc-900 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/[0.08] dark:bg-[#111114] dark:text-zinc-100 dark:hover:text-violet-400"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                    <Code2 className="h-4 w-4" />
                  </span>
                  <span>Codolio Profile (DSA &amp; Coding Stats)</span>
                </a>
              )}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-8 dark:border-white/[0.08] dark:bg-[#111114]"
            >
              <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                Send a Direct Message
              </h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Compose a note below to launch a pre-addressed email directly to {portfolioConfig.email}.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-white/[0.08] dark:bg-[#09090B] dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-white/[0.08] dark:bg-[#09090B] dark:text-zinc-100"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Software Engineer Opportunity / Collaboration"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-white/[0.08] dark:bg-[#09090B] dark:text-zinc-100"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, project, or question..."
                  className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-white/[0.08] dark:bg-[#09090B] dark:text-zinc-100"
                />
              </div>

              {submittedNotice && (
                <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-700 dark:text-emerald-300">
                  {submittedNotice}
                </p>
              )}

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 sm:w-auto dark:focus:ring-offset-[#111114]"
                >
                  <Send className="h-4 w-4" />
                  Compose Email
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
