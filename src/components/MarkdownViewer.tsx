import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import { resolveRepoAssetUrl } from '../services/github';

interface MarkdownViewerProps {
  content: string;
  owner: string;
  repo: string;
  defaultBranch: string;
}

const sanitizeSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    img: [
      ...(defaultSchema.attributes?.img ?? []),
      'src',
      'alt',
      'title',
      'width',
      'height',
      'align',
    ],
    a: [...(defaultSchema.attributes?.a ?? []), 'href', 'title', 'target', 'rel'],
    div: [...(defaultSchema.attributes?.div ?? []), 'align'],
    p: [...(defaultSchema.attributes?.p ?? []), 'align'],
    h1: [...(defaultSchema.attributes?.h1 ?? []), 'align'],
    h2: [...(defaultSchema.attributes?.h2 ?? []), 'align'],
    h3: [...(defaultSchema.attributes?.h3 ?? []), 'align'],
  },
};

export function MarkdownViewer({
  content,
  owner,
  repo,
  defaultBranch,
}: MarkdownViewerProps) {
  const resolveLinkUrl = (href?: string): string => {
    if (!href) return '#';
    const trimmed = href.trim();
    if (
      trimmed.startsWith('http://') ||
      trimmed.startsWith('https://') ||
      trimmed.startsWith('mailto:') ||
      trimmed.startsWith('#')
    ) {
      return trimmed;
    }
    const cleanPath = trimmed.replace(/^\.?\//, '');
    return `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/blob/${encodeURIComponent(defaultBranch)}/${cleanPath}`;
  };

  return (
    <div className="prose prose-sm prose-stone max-w-none overflow-x-hidden break-words sm:prose-base dark:prose-invert prose-headings:font-display prose-headings:tracking-tight prose-a:break-all prose-a:text-amber-700 prose-a:no-underline hover:prose-a:underline dark:prose-a:text-amber-300 prose-pre:max-w-full prose-pre:overflow-x-auto prose-pre:border-2 prose-pre:border-[#8a572c]/40 prose-pre:bg-[#1f160f] dark:prose-pre:border-amber-500/25 dark:prose-pre:bg-[#0e0b08] prose-code:break-words prose-code:rounded prose-code:bg-amber-900/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.85em] prose-code:before:content-none prose-code:after:content-none dark:prose-code:bg-amber-400/10 prose-img:rounded-xl prose-img:border-2 prose-img:border-[#8a572c]/30 dark:prose-img:border-amber-500/25">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, [rehypeSanitize, sanitizeSchema]]}
        components={{
          table: ({ children, ...props }) => (
            <div className="my-4 w-full overflow-x-auto">
              <table {...props}>{children}</table>
            </div>
          ),
          img: ({ src, alt, ...props }) => {
            const resolvedSrc = src
              ? resolveRepoAssetUrl(src, owner, repo, defaultBranch)
              : '';
            return (
              <img
                {...props}
                src={resolvedSrc}
                alt={alt || 'Repository image'}
                loading="lazy"
                className="inline-block max-w-full"
              />
            );
          },
          a: ({ href, children, ...props }) => {
            const resolvedHref = resolveLinkUrl(href);
            const isHash = resolvedHref.startsWith('#');
            return (
              <a
                {...props}
                href={resolvedHref}
                target={isHash ? undefined : '_blank'}
                rel={isHash ? undefined : 'noopener noreferrer'}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

