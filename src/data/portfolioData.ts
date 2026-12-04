export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  items: string[];
}

export interface ProjectItem {
  id: 'graphics-editor' | 'ipl-web-app';
  number: string;
  title: string;
  stack: string[];
  year: string;
  repoUrl: string;
  summary: string;
  highlights: string[];
  architectureNotes: string[];
}

export type CertificationCategory = 'All' | 'Data Science' | 'CS & AI' | 'Entrepreneurship';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialDetail?: string;
  date: string;
  category: Exclude<CertificationCategory, 'All'>;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
}

export const RESUME_PDF_PATH = '/assets/aistudio/Eric_Joseph_Resume_9f8b76bb.pdf';

export const PROFILE = {
  name: 'Eric Joseph',
  headline: 'Building reliable software, data pipelines, and AI agents.',
  kicker: 'B.Tech CSE (AI & ML) · REVA University · Bengaluru',
  location: 'Bengaluru, Karnataka, India',
  email: 'eric.joestar.joseph@gmail.com',
  summary:
    'B.Tech Computer Science (AI & ML) student at REVA University with hands-on experience in Python, C and web development. Completed IBM-certified coursework in data analysis and visualization, a full Data Structures and Algorithms course in Python, and an entrepreneurship program. Built a C-based 2D graphics editor and a React web application, and built and deployed an AI agent in HackerRank Orchestrate. Seeking internship opportunities in software development, data science and AI/ML.',
  availability: 'Seeking internship opportunities in Software Development, Data Science & AI/ML',
};

export const EDUCATION = {
  institution: 'REVA University',
  location: 'Bengaluru, Karnataka',
  degree: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering (AI & ML)',
  expectedGraduation: 'Expected 2029',
  focusAreas: [
    'Artificial Intelligence & Machine Learning',
    'Data Structures and Algorithms in Python',
    'Low-Level Systems & Procedural Programming in C',
    'Full-Stack Web Applications with React & Supabase',
  ],
};

export const PROOF_METRICS = [
  {
    value: 'REVA University',
    label: 'B.Tech CSE (AI & ML) · Expected 2029',
  },
  {
    value: '7 Credentials',
    label: 'IBM, Udemy, Wadhwani & be10X',
  },
  {
    value: '88.5 Hours',
    label: '46.5h Python DSA · 42h Entrepreneurship',
  },
  {
    value: 'AI Agent Deployed',
    label: 'HackerRank Orchestrate · Oct 2026',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/ericjoestarjoseph-eng',
    url: 'https://github.com/ericjoestarjoseph-eng',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/eric-joseph-b99793370',
    url: 'https://linkedin.com/in/eric-joseph-b99793370',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'leetcode.com/u/Erjojer',
    url: 'https://leetcode.com/u/Erjojer',
  },
  {
    id: 'hackerrank',
    label: 'HackerRank',
    handle: 'hackerrank.com/profile/eric_joestar_jo1',
    url: 'https://hackerrank.com/profile/eric_joestar_jo1',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    summary: 'Core procedural, object-oriented, and scripting languages for systems and applications.',
    items: ['Python', 'C', 'Java', 'JavaScript'],
  },
  {
    id: 'web',
    category: 'Web Development',
    summary: 'Component-driven user interfaces and multi-page client-side routing.',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'React Router'],
  },
  {
    id: 'data-science',
    category: 'Data Science',
    summary: 'Exploratory analysis, statistical aggregation, and visual storytelling in Python.',
    items: ['Python Data Analysis', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    id: 'backend',
    category: 'Databases & Backend',
    summary: 'Structured relational persistence, queries, and hosted backend integration.',
    items: ['Supabase'],
  },
  {
    id: 'concepts',
    category: 'Core Concepts',
    summary: 'Algorithmic efficiency, structured problem solving, and autonomous agent workflows.',
    items: ['Data Structures & Algorithms', 'Problem Solving', 'AI Agents'],
  },
  {
    id: 'tools',
    category: 'Tools',
    summary: 'Version control, collaborative branching, and repository management.',
    items: ['Git', 'GitHub'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'graphics-editor',
    number: '01',
    title: '2D Graphics Editor',
    stack: ['C', '2D Character Array', 'Procedural Algorithms'],
    year: '2026',
    repoUrl: 'https://github.com/ericjoestarjoseph-eng',
    summary:
      'Menu-driven 2D graphics editor written in C utilizing a 2D character array as an interactive drawing canvas.',
    highlights: [
      'Designed and implemented a menu-driven 2D graphics editor in C that uses a 2D character array as the drawing canvas.',
      'Implemented functions to draw circles, rectangles, lines and triangles, and to add, delete, modify and display objects on the canvas.',
    ],
    architectureNotes: [
      'Fixed-dimension 2D char[ROWS][COLS] framebuffer initialized and refreshed per render pass.',
      'Object registry tracking shape type, coordinates, dimensions, and ASCII stroke character for add/modify/delete operations.',
      'Discrete rasterization routines mapping geometric primitives (circle, rectangle, line, triangle) onto discrete grid coordinates.',
    ],
  },
  {
    id: 'ipl-web-app',
    number: '02',
    title: 'IPL Web Application',
    stack: ['JavaScript', 'React', 'React Router', 'Supabase'],
    year: '2026',
    repoUrl: 'https://github.com/ericjoestarjoseph-eng',
    summary:
      'Multi-page cricket analytics and team data web application powered by React Router and a Supabase backend.',
    highlights: [
      'Developed a multi-page web application using React and React Router with a Supabase backend for data storage.',
    ],
    architectureNotes: [
      'Client-side multi-route navigation built with React Router for dedicated views without full page reloads.',
      'Modular React components fetching structured match, team, and player records from Supabase tables.',
      'Persistent backend storage separating UI presentation state from relational tournament data.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ibm-python-ds',
    title: 'Python for Data Science',
    issuer: 'IBM (Credly)',
    date: 'Apr 2026',
    category: 'Data Science',
  },
  {
    id: 'ibm-data-analysis',
    title: 'Data Analysis Using Python',
    issuer: 'IBM (Credly)',
    date: 'Apr 2026',
    category: 'Data Science',
  },
  {
    id: 'ibm-data-viz',
    title: 'Data Visualization Using Python',
    issuer: 'IBM (Credly)',
    date: 'Apr 2026',
    category: 'Data Science',
  },
  {
    id: 'udemy-dsa',
    title: 'Complete Data Structures and Algorithms Course in Python',
    issuer: 'Udemy',
    credentialDetail: '46.5 hrs',
    date: 'Nov 2026',
    category: 'CS & AI',
  },
  {
    id: 'wadhwani-proficiency',
    title: 'Ignite India 5.0, Certificate of Proficiency',
    issuer: 'Wadhwani Foundation',
    credentialDetail: '42 hours',
    date: 'Jan 2026',
    category: 'Entrepreneurship',
  },
  {
    id: 'wadhwani-content',
    title: 'Ignite India 5.0, Certificate of Content Completion',
    issuer: 'Wadhwani Foundation',
    date: 'Dec 2025',
    category: 'Entrepreneurship',
  },
  {
    id: 'be10x-ai',
    title: 'AI Tools and ChatGPT Workshop',
    issuer: 'be10X',
    date: 'Jul 2026',
    category: 'CS & AI',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'hackerrank-orchestrate',
    title: 'HackerRank Orchestrate AI Agent',
    organization: 'HackerRank',
    date: 'Oct 2026',
    description:
      'Built and deployed an AI agent in HackerRank Orchestrate; ranked #3525 of 4,094 participants.',
  },
  {
    id: 'ignite-india-venture',
    title: 'Ignite India 5.0 Practice Venture',
    organization: 'Wadhwani Foundation',
    date: 'Jan 2026',
    description:
      'Developed a Certified Practice Venture, recognized for real-world impact, after 42 hours of entrepreneurship training.',
  },
  {
    id: 'ibm-skillsbuild-sprint',
    title: 'IBM SkillsBuild Python Data Science Track',
    organization: 'IBM SkillsBuild',
    date: 'Apr 2026',
    description:
      'Completed three IBM SkillsBuild Python data science credentials within one week.',
  },
];
