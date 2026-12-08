import { useState, type FormEvent } from 'react';
import { Check, Code2, Copy, Mail, ScrollText, Send } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, XIcon } from './BrandIcons';
import { portfolioConfig } from '../config/portfolio.config';
import { useSound } from '../context/SoundContext';
import { GuildHallSvg } from './village/VillageBuildings';
import { getGameButtonClass, VillageSectionHeader } from './village/VillageUI';

export function ContactSection() {
  const { playSound } = useSound();
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.email);
      playSound('coin');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;

    playSound('coin');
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
    <section id="contact" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <VillageSectionHeader
          buildingName="Guild Hall"
          badge="Get In Touch"
          title="Let's build something impactful."
          description="Whether you're hiring for Software Engineering, Full Stack, or AI Engineer roles, or want to collaborate on a project, send a dispatch to the Guild Hall."
          icon={<ScrollText className="h-3.5 w-3.5 text-amber-300" />}
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-3 lg:col-span-5">
            <div className="village-panel flex items-center justify-between gap-2 rounded-2xl p-4">
              <a
                href={`mailto:${portfolioConfig.email}`}
                className="flex min-w-0 items-center gap-3 text-sm font-bold text-[#2a1a0d] hover:text-[#b45309] dark:text-amber-50 dark:hover:text-amber-300"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#7a4620]/40 bg-amber-400/25 text-[#78350f] dark:border-amber-500/35 dark:text-amber-300">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="truncate">{portfolioConfig.email}</span>
              </a>
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className={getGameButtonClass('stone', 'shrink-0 px-2.5 py-1.5 text-xs')}
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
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
              className="village-panel flex items-center gap-3 rounded-2xl p-4 text-sm font-bold text-[#2a1a0d] transition hover:-translate-y-0.5 hover:border-amber-500 dark:text-amber-50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7a4620]/40 bg-amber-400/25 text-[#78350f] dark:border-amber-500/35 dark:text-amber-300">
                <GitHubIcon className="h-4 w-4" />
              </span>
              <span>github.com/{portfolioConfig.githubUsername}</span>
            </a>

            <a
              href={portfolioConfig.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="village-panel flex items-center gap-3 rounded-2xl p-4 text-sm font-bold text-[#2a1a0d] transition hover:-translate-y-0.5 hover:border-amber-500 dark:text-amber-50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7a4620]/40 bg-amber-400/25 text-[#78350f] dark:border-amber-500/35 dark:text-amber-300">
                <LinkedInIcon className="h-4 w-4" />
              </span>
              <span>LinkedIn Profile</span>
            </a>

            {portfolioConfig.socialLinks.x && (
              <a
                href={portfolioConfig.socialLinks.x}
                target="_blank"
                rel="noopener noreferrer"
                className="village-panel flex items-center gap-3 rounded-2xl p-4 text-sm font-bold text-[#2a1a0d] transition hover:-translate-y-0.5 hover:border-amber-500 dark:text-amber-50"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7a4620]/40 bg-amber-400/25 text-[#78350f] dark:border-amber-500/35 dark:text-amber-300">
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
                className="village-panel flex items-center gap-3 rounded-2xl p-4 text-sm font-bold text-[#2a1a0d] transition hover:-translate-y-0.5 hover:border-amber-500 dark:text-amber-50"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7a4620]/40 bg-amber-400/25 text-[#78350f] dark:border-amber-500/35 dark:text-amber-300">
                  <Code2 className="h-4 w-4" />
                </span>
                <span>Codolio Profile (DSA &amp; Coding Stats)</span>
              </a>
            )}
          </div>

          <div className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="stone-panel rounded-3xl p-5 sm:p-8"
            >
              <div className="flex items-start justify-between gap-3 border-b-2 border-slate-400/30 pb-4 dark:border-slate-600/40">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-amber-50">
                    Send a Direct Message
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                    Compose a note below to launch a pre-addressed email directly to {portfolioConfig.email}.
                  </p>
                </div>
                <GuildHallSvg className="hidden h-14 w-14 shrink-0 sm:block" />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-amber-200"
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
                    className="w-full rounded-xl border-2 border-slate-400/45 bg-white/90 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-400/30 dark:border-slate-600 dark:bg-black/40 dark:text-amber-50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-amber-200"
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
                    className="w-full rounded-xl border-2 border-slate-400/45 bg-white/90 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-400/30 dark:border-slate-600 dark:bg-black/40 dark:text-amber-50"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-amber-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Software Engineer Opportunity / Collaboration"
                  className="w-full rounded-xl border-2 border-slate-400/45 bg-white/90 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-400/30 dark:border-slate-600 dark:bg-black/40 dark:text-amber-50"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-amber-200"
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
                  className="w-full resize-none rounded-xl border-2 border-slate-400/45 bg-white/90 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-400/30 dark:border-slate-600 dark:bg-black/40 dark:text-amber-50"
                />
              </div>

              {submittedNotice && (
                <p className="mt-4 rounded-xl border-2 border-emerald-600/40 bg-emerald-500/15 px-3.5 py-2.5 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                  {submittedNotice}
                </p>
              )}

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  className={getGameButtonClass('gold', 'w-full px-6 py-3 text-sm sm:w-auto')}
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
