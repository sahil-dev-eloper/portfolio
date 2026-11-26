import type { ProjectCategory } from '../types/github';

export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export interface PortfolioConfig {
  githubUsername: string;
  /** Optional serverless proxy base URL (e.g. '/api/github') for authenticated rate limits */
  githubApiProxyUrl?: string;
  name: string;
  roles: string[];
  headline: string;
  shortIntro: string;
  aboutParagraphs: string[];
  /** Leave empty to automatically use live GitHub avatar */
  profileImage: string;
  availability: {
    enabled: boolean;
    statusText: string;
    subtext: string;
  };
  resumeUrl: string;
  email: string;
  location: string;
  socialLinks: {
    github: string;
    linkedin: string;
    x?: string;
    codolio?: string;
    website?: string;
  };
  githubSettings: {
    /** Include forked repositories by default (also toggleable in UI) */
    includeForks: boolean;
    /** Include the special GitHub profile README repository (<username>/<username>) */
    includeProfileRepo: boolean;
    /** Repositories highlighted in the Featured Spotlight (never excludes others) */
    featuredRepos: string[];
    /** Repositories explicitly hidden from the portfolio */
    hiddenRepos: string[];
    /** Override automatically inferred categories for specific repo names */
    categoryOverrides: Record<string, ProjectCategory[]>;
    /** Override or supply live demo URLs for specific repo names */
    liveDemoOverrides: Record<string, string>;
  };
  skills: SkillGroup[];
  /** Configure real experience entries here; renders an honest open-to-work state when empty */
  experience: ExperienceItem[];
  /** Configure real education entries here */
  education: EducationItem[];
}

export const portfolioConfig: PortfolioConfig = {
  githubUsername: 'sahil-dev-eloper',
  githubApiProxyUrl: import.meta.env.VITE_GITHUB_PROXY_URL || undefined,
  name: 'Sahil Dargar',
  roles: ['Software Engineer', 'Full Stack Developer', 'AI Engineer'],
  headline: 'Building resilient full-stack systems & applied AI applications.',
  shortIntro:
    'I design and ship end-to-end web platforms, real-time collaborative apps, and agentic LLM workflows using TypeScript, React, Python, LangGraph, and modern cloud infrastructure.',
  aboutParagraphs: [
    'I am a software engineer focused on bridging clean full-stack architecture with practical AI engineering. My work spans TypeScript/React web applications, scalable backend APIs, and applied generative AI systems built with RAG, LangChain, LangGraph, and MCP.',
    'Every project in this portfolio is synced live from my public GitHub repositories—reflecting how I learn by building, iterate in the open, and solve real engineering problems from data structures in C++/Java to production AI tooling.',
  ],
  profileImage: '',
  availability: {
    enabled: true,
    statusText: 'Open to Software & AI Engineering Roles',
    subtext: 'Available for full-time roles, internships & impactful collaborations',
  },
  resumeUrl: '/resume.pdf',
  email: 'sahildargar@gmail.com',
  location: 'India',
  socialLinks: {
    github: 'https://github.com/sahil-dev-eloper',
    linkedin: 'https://linkedin.com/in/dargar1726',
    x: 'https://x.com/SahilDargar',
    codolio: 'https://codolio.com/profile/saHilCode',
  },
  githubSettings: {
    includeForks: false,
    includeProfileRepo: true,
    featuredRepos: [
      'queryMind',
      'camsenseai',
      'jobPortal',
      'MindEase',
      'mcpmodelbasic',
      'langgraphapps',
    ],
    hiddenRepos: [],
    categoryOverrides: {},
    liveDemoOverrides: {},
  },
  skills: [
    {
      title: 'Languages',
      description: 'Core languages for systems, full-stack, and AI workflows',
      skills: ['TypeScript', 'JavaScript', 'Python', 'Java', 'C++', 'SQL', 'Bash'],
    },
    {
      title: 'Frontend & UI',
      description: 'Interactive interfaces, state management, and design systems',
      skills: [
        'React',
        'Next.js',
        'Vite',
        'Tailwind CSS',
        'Redux',
        'React Query',
        'React Router',
        'HTML5 / CSS3',
      ],
    },
    {
      title: 'Backend & Databases',
      description: 'APIs, persistence layers, caching, and auth',
      skills: [
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'MongoDB',
        'MySQL',
        'Redis',
        'Prisma',
        'Supabase',
        'JWT',
      ],
    },
    {
      title: 'AI & LLM Engineering',
      description: 'Retrieval pipelines, agent orchestration, and model tooling',
      skills: [
        'RAG Pipelines',
        'LangChain',
        'LangGraph',
        'Model Context Protocol (MCP)',
        'Jupyter',
        'SciPy',
      ],
    },
    {
      title: 'DevOps & Tooling',
      description: 'Containers, cloud deployment, and developer ergonomics',
      skills: ['Docker', 'Kubernetes', 'AWS', 'Vercel', 'Nginx', 'Git', 'Postman', 'Figma'],
    },
  ],
  experience: [],
  education: [
    {
      degree: 'B.Tech. in Electronics and Communication Engineering',
      institution: 'Indian Institute of Information Technology, Una',
      period: 'August 2023 – May 2027',
      details: 'CGPA: 7.62',
    },
    {
      degree: 'Senior Secondary School Examination (CBSE)',
      institution: 'Vatsalya Public School, Mathura',
      period: 'May 2022',
      details: 'Percentage: 93.2%',
    },
    {
      degree: 'Secondary School Examination (CBSE)',
      institution: 'BKS Vidya Mandir, Mathura',
      period: 'March 2020',
      details: 'Percentage: 94.8%',
    },
  ],
};

