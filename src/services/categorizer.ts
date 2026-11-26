import { portfolioConfig } from '../config/portfolio.config';
import type {
  GitHubLanguages,
  GitHubRepo,
  ProjectCategory,
  ReadmeData,
} from '../types/github';

interface CategoryRule {
  category: ProjectCategory;
  keywords: RegExp[];
  languages?: string[];
}

const CATEGORY_RULES: CategoryRule[] = [
  {
    category: 'Generative AI / LLM',
    keywords: [
      /\bllm\b/i,
      /\brag\b/i,
      /\blangchain\b/i,
      /langgraph/i,
      /\bmcp\b|mcpmodel/i,
      /model context protocol/i,
      /\bopenai\b/i,
      /\bgemini\b/i,
      /\banthropic\b/i,
      /\bgenerative ai\b/i,
      /\bgen[\s-]?ai\b/i,
      /\bagentic\b/i,
      /\bchatbot\b/i,
      /\bprompt\b/i,
      /\bvector\s*(db|store|database)?\b/i,
      /\bembedding/i,
      /\bchroma\b/i,
      /\bfaiss\b/i,
      /\bpikepdf|ollama|huggingface|transformers\b/i,
    ],
  },
  {
    category: 'AI / Machine Learning',
    keywords: [
      /\bmachine learning\b/i,
      /\bdeep learning\b/i,
      /\bneural\b/i,
      /\bcomputer vision\b/i,
      /\bopencv\b/i,
      /\byolo\b/i,
      /\bpytorch\b/i,
      /\btensorflow\b/i,
      /\bscikit\b/i,
      /\bnumpy\b/i,
      /\bpandas\b/i,
      /\bnlp\b/i,
      /\bdetection\b/i,
      /\bpredict/i,
      /\bsenseai\b/i,
      /\bai\b/i,
    ],
    languages: ['Jupyter Notebook'],
  },
  {
    category: 'Full Stack Development',
    keywords: [
      /\bfull[\s-]?stack\b/i,
      /\bmern\b/i,
      /\bnext\.?js\b/i,
      /\bprisma\b/i,
      /\bsupabase\b/i,
      /\bmongodb\b/i,
      /\bpostgres/i,
      /\bauthentication\b/i,
      /\bportal\b/i,
      /\bblog\b/i,
      /\bclone\b/i,
      /\be-?commerce\b/i,
      /\bsaas\b/i,
      /\bwebrtc\b/i,
      /\bsocket\.?io\b/i,
    ],
  },
  {
    category: 'Frontend Development',
    keywords: [
      /\breact\b/i,
      /\btailwind\b/i,
      /\bvite\b/i,
      /\bfrontend\b/i,
      /\bui\b/i,
      /\bux\b/i,
      /\bcss\b/i,
      /\bhtml\b/i,
      /\bframer\b/i,
      /\bshadcn\b/i,
      /\bresponsive\b/i,
    ],
    languages: ['CSS', 'HTML', 'SCSS'],
  },
  {
    category: 'Backend Development',
    keywords: [
      /\bexpress\b/i,
      /\bfastapi\b/i,
      /\bflask\b/i,
      /\bdjango\b/i,
      /\bnode\.?js\b/i,
      /\brest\s*api\b/i,
      /\bgraphql\b/i,
      /\bmicroservice\b/i,
      /\bredis\b/i,
      /\bjwt\b/i,
      /\bbackend\b/i,
      /\bserver\b/i,
      /\bdatabase\b/i,
      /\bsql\b/i,
    ],
  },
  {
    category: 'Data Structures & Algorithms',
    keywords: [
      /\bdsa\b/i,
      /\balgorithm/i,
      /\bdata structure/i,
      /\bleetcode\b/i,
      /\bcompetitive\b/i,
      /\blattice\b/i,
      /\bgraph\b/i,
      /\btree\b/i,
      /\bsorting\b/i,
      /\bdynamic programming\b/i,
    ],
    languages: ['C++', 'C', 'Java'],
  },
  {
    category: 'Python Development',
    keywords: [/\bpython\b/i, /\bpip\b/i, /\buv\b/i, /\bpytest\b/i, /\bstreamlit\b/i],
    languages: ['Python', 'Jupyter Notebook'],
  },
  {
    category: 'Tools & Experiments',
    keywords: [
      /\bcli\b/i,
      /\btool\b/i,
      /\butility\b/i,
      /\bscript\b/i,
      /\bexperiment\b/i,
      /\bbasic\b/i,
      /\bsnippet/i,
      /\btaskflow\b/i,
      /\bautomation\b/i,
    ],
  },
];

interface TechMatcher {
  label: string;
  pattern: RegExp;
}

const GROUNDED_TECH_MATCHERS: TechMatcher[] = [
  { label: 'React', pattern: /\breact\b/i },
  { label: 'Next.js', pattern: /\bnext\.?js\b/i },
  { label: 'TypeScript', pattern: /\btypescript\b/i },
  { label: 'Tailwind CSS', pattern: /\btailwind/i },
  { label: 'Vite', pattern: /\bvite\b/i },
  { label: 'Node.js', pattern: /\bnode\.?js\b/i },
  { label: 'Express', pattern: /\bexpress(\.js)?\b/i },
  { label: 'FastAPI', pattern: /\bfastapi\b/i },
  { label: 'Flask', pattern: /\bflask\b/i },
  { label: 'Django', pattern: /\bdjango\b/i },
  { label: 'MongoDB', pattern: /\bmongodb\b/i },
  { label: 'PostgreSQL', pattern: /\bpostgres(ql)?\b/i },
  { label: 'Supabase', pattern: /\bsupabase\b/i },
  { label: 'Prisma', pattern: /\bprisma\b/i },
  { label: 'Redis', pattern: /\bredis\b/i },
  { label: 'Docker', pattern: /\bdocker\b/i },
  { label: 'LangChain', pattern: /\blangchain\b/i },
  { label: 'LangGraph', pattern: /\blanggraph\b/i },
  { label: 'RAG', pattern: /\brag\b/i },
  { label: 'MCP', pattern: /\bmcp\b|model context protocol/i },
  { label: 'OpenCV', pattern: /\bopencv\b/i },
  { label: 'WebRTC', pattern: /\bwebrtc\b/i },
  { label: 'Socket.io', pattern: /\bsocket\.?io\b/i },
  { label: 'Streamlit', pattern: /\bstreamlit\b/i },
  { label: 'Redux', pattern: /\bredux\b/i },
  { label: 'JWT', pattern: /\bjwt\b/i },
];

export function categorizeRepository(
  repo: GitHubRepo,
  languages: GitHubLanguages,
  readme: ReadmeData | null
): ProjectCategory[] {
  const override = portfolioConfig.githubSettings.categoryOverrides[repo.name];
  if (override && override.length > 0) {
    return override;
  }

  const matched = new Set<ProjectCategory>();
  const normalizedName = repo.name
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ');
  const combinedText = [
    normalizedName,
    repo.description ?? '',
    repo.topics.join(' '),
    readme?.content.slice(0, 6000) ?? '',
  ].join('\n');

  const repoLanguages = new Set<string>([
    ...(repo.language ? [repo.language] : []),
    ...Object.keys(languages),
  ]);

  for (const rule of CATEGORY_RULES) {
    let isMatch = false;

    if (rule.languages && rule.languages.some((lang) => repoLanguages.has(lang))) {
      isMatch = true;
    }

    if (!isMatch && rule.keywords.some((re) => re.test(combinedText))) {
      isMatch = true;
    }

    if (isMatch) {
      matched.add(rule.category);
    }
  }

  // Upgrade to Full Stack if both Frontend and Backend signals exist
  if (
    matched.has('Frontend Development') &&
    matched.has('Backend Development')
  ) {
    matched.add('Full Stack Development');
  }

  if (matched.size === 0) {
    matched.add('Other');
  }

  return Array.from(matched);
}

export function extractGroundedTechTags(
  repo: GitHubRepo,
  languages: GitHubLanguages,
  readme: ReadmeData | null
): string[] {
  const tags = new Map<string, string>();

  const addTag = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    const key = clean.toLowerCase();
    if (!tags.has(key)) {
      tags.set(key, clean);
    }
  };

  // 1. GitHub topics are explicit author metadata
  for (const topic of repo.topics) {
    addTag(topic);
  }

  // 2. GitHub detected languages
  if (repo.language) {
    addTag(repo.language);
  }
  for (const lang of Object.keys(languages)) {
    addTag(lang);
  }

  // 3. Technologies explicitly mentioned in description or README
  const metadataText = [
    repo.name.replace(/[_-]+/g, ' '),
    repo.description ?? '',
    readme?.content.slice(0, 8000) ?? '',
  ].join('\n');

  for (const matcher of GROUNDED_TECH_MATCHERS) {
    if (matcher.pattern.test(metadataText)) {
      addTag(matcher.label);
    }
  }

  return Array.from(tags.values()).slice(0, 10);
}

