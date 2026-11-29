export type SkillCategory = 'All' | 'Frontend' | 'Backend' | '3D & Motion' | 'Tools';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  role: string;
  description: string;
  accent: 'blue' | 'purple';
  monogram: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  summary: string;
  architectureOverview: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  accent: 'blue' | 'purple';
  primaryActionLabel: string;
  actionType: 'contact' | 'hero';
}

export interface EducationMilestone {
  id: string;
  index: string;
  phase: string;
  title: string;
  focus: string;
  description: string;
  coreTopics: string[];
  accent: 'blue' | 'purple';
}

export interface NavItem {
  id: string;
  label: string;
}

export const PROFILE = {
  name: 'Kartikey Dixit',
  displayName: 'KARTIKEY DIXIT',
  headline: 'Turning Ideas Into Digital Reality.',
  subtitle: 'Full Stack Developer | Creative Thinker | Tech Enthusiast',
  role: 'Full Stack Developer',
  email: 'dixitkartikey172@gmail.com',
  aboutLead:
    'I design and build end-to-end web applications where solid systems engineering meets tactile, memorable interface craft.',
  aboutBody:
    'From structured backend APIs and resilient data models to expressive React frontends and real-time 3D web experiences, my focus is turning ambitious concepts into clean, fast, production-ready software.',
  aboutImage: './src/assets/images/about_architectural_monolith_1795884569723.jpg',
  aboutImageAlt:
    'Minimalist studio composition of dark anodized aluminum and optical glass prisms refracting cool blue light',
  principles: [
    {
      index: '01',
      title: 'Full-Stack Architecture',
      detail: 'End-to-end ownership across TypeScript interfaces, API design, and application state.',
    },
    {
      index: '02',
      title: 'Interactive Craft',
      detail: 'Thoughtful motion, WebGL spatial depth, and responsive ergonomics that stay effortless.',
    },
    {
      index: '03',
      title: 'Performance Discipline',
      detail: 'Lightweight geometries, accessible markup, and smooth rendering across every screen.',
    },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Frontend',
  'Backend',
  '3D & Motion',
  'Tools',
];

export const SKILLS: SkillItem[] = [
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    role: 'Component Architecture',
    description:
      'Building modular, state-driven user interfaces with predictable hooks, lazy boundaries, and clean composition.',
    accent: 'blue',
    monogram: 'Re',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    role: 'Type-Safe Engineering',
    description:
      'Modeling domain contracts, API payloads, and UI states with strict static typing for confident iteration.',
    accent: 'blue',
    monogram: 'TS',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    role: 'Core Web Runtime',
    description:
      'Writing modern ES2022+ asynchronous workflows, event systems, and browser-native optimizations.',
    accent: 'purple',
    monogram: 'JS',
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    category: 'Frontend',
    role: 'Design Systems',
    description:
      'Crafting responsive layouts, cohesive spacing scales, and refined dark-surface typography.',
    accent: 'blue',
    monogram: 'TW',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    role: 'Server Runtime',
    description:
      'Designing fast event-driven backend services, server tooling, and clean request pipelines.',
    accent: 'purple',
    monogram: 'Nd',
  },
  {
    id: 'express',
    name: 'Express & APIs',
    category: 'Backend',
    role: 'REST Architecture',
    description:
      'Structuring modular HTTP routes, input validation layers, and reliable client-server communication.',
    accent: 'blue',
    monogram: 'Ex',
  },
  {
    id: 'databases',
    name: 'Data Modeling',
    category: 'Backend',
    role: 'Persistence & Queries',
    description:
      'Organizing structured schemas, efficient queries, and predictable data lifecycles for full-stack apps.',
    accent: 'purple',
    monogram: 'DB',
  },
  {
    id: 'threejs',
    name: 'Three.js',
    category: '3D & Motion',
    role: 'WebGL & PBR Rendering',
    description:
      'Engineering custom 3D geometries, physically-based materials, studio reflections, and cinematic lighting.',
    accent: 'blue',
    monogram: '3D',
  },
  {
    id: 'r3f',
    name: 'React Three Fiber',
    category: '3D & Motion',
    role: 'Declarative 3D Scenes',
    description:
      'Integrating interactive Three.js worlds with React state, Drei helpers, and demand-paced performance.',
    accent: 'purple',
    monogram: 'R3',
  },
  {
    id: 'gsap',
    name: 'GSAP & Framer Motion',
    category: '3D & Motion',
    role: 'Choreographed Motion',
    description:
      'Orchestrating scroll storytelling, tactile micro-interactions, and reduced-motion compliant transitions.',
    accent: 'blue',
    monogram: 'GS',
  },
  {
    id: 'git',
    name: 'Git & Workflow',
    category: 'Tools',
    role: 'Version Control',
    description:
      'Maintaining clean commit histories, branch discipline, and collaborative review workflows.',
    accent: 'purple',
    monogram: 'Gt',
  },
  {
    id: 'vite',
    name: 'Vite & Tooling',
    category: 'Tools',
    role: 'Build Optimization',
    description:
      'Configuring code splitting, lazy-loaded 3D chunks, and fast TypeScript production builds.',
    accent: 'blue',
    monogram: 'Vt',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mngo-ai',
    title: 'MNGO AI',
    category: 'Applied AI · Full-Stack Web Application',
    tagline: 'Intelligent web product architecture built to turn ideas into actionable digital workflows.',
    summary:
      'MNGO AI brings together responsive frontend ergonomics and full-stack AI integration in a streamlined interface focused on clarity, speed, and real-world utility.',
    architectureOverview:
      'Engineered with a clean separation between interactive client state and structured API orchestration. Emphasis was placed on low-friction user flows, clear visual hierarchy, and dependable error handling across dynamic responses.',
    highlights: [
      'Modular React + TypeScript interface built for clear, distraction-free interaction',
      'Full-stack request flow connecting user prompts to structured application outputs',
      'Responsive layout designed to stay legible and fast across desktop and mobile viewports',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'REST APIs', 'Tailwind CSS'],
    image: './src/assets/images/project_mngo_ai_1795884567666.jpg',
    imageAlt:
      'Architectural dark glass prism refracting electric blue and indigo light representing MNGO AI',
    accent: 'blue',
    primaryActionLabel: 'Discuss MNGO AI',
    actionType: 'contact',
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio',
    category: 'Creative Engineering · 3D Digital Universe',
    tagline: 'An interactive spatial web portfolio blending PBR Three.js craft with editorial clarity.',
    summary:
      'Designed as a cohesive 3D storytelling experience, combining a live procedural glass-and-titanium centerpiece, scroll-choreographed camera movement, and accessible UI.',
    architectureOverview:
      'Built around a single lazy-loaded WebGL context with procedural RoomEnvironment reflections, software-WebGL pacing guards, GSAP ScrollTrigger milestones, and Framer Motion transitions—ensuring 3D depth never blocks navigation or scrolling.',
    highlights: [
      'Composite procedural 3D centerpiece with optical glass, brushed titanium rings, and particle field',
      'Scroll-driven camera choreography and cursor-responsive parallax with exponential damping',
      'Mobile-friendly, reduced-motion aware architecture with strict accessibility and fast builds',
    ],
    stack: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'GSAP', 'Framer Motion', 'Tailwind CSS'],
    image: './src/assets/images/project_portfolio_3d_1795884567803.jpg',
    imageAlt:
      'Sculptural sapphire glass sphere suspended inside brushed titanium concentric rings',
    accent: 'purple',
    primaryActionLabel: 'Return to 3D Scene',
    actionType: 'hero',
  },
];

export const EDUCATION_MILESTONES: EducationMilestone[] = [
  {
    id: 'foundations',
    index: '01',
    phase: 'Foundation',
    title: 'Computer Science & Programming Fundamentals',
    focus: 'Core Algorithms · Problem Solving · Web Standards',
    description:
      'Established strong software fundamentals across data structures, algorithmic reasoning, semantic web architecture, and clean JavaScript/TypeScript engineering.',
    coreTopics: ['Data Structures', 'Algorithms', 'HTML5 & CSS3', 'TypeScript'],
    accent: 'blue',
  },
  {
    id: 'fullstack',
    index: '02',
    phase: 'Systems',
    title: 'Full-Stack Web Application Engineering',
    focus: 'Frontend Architecture · Backend Services · Data Flow',
    description:
      'Focused on designing complete web systems—connecting component-driven React frontends with Node.js APIs, structured data layers, and responsive interface systems.',
    coreTopics: ['React', 'Node.js', 'Express', 'Database Design'],
    accent: 'purple',
  },
  {
    id: 'applied-ai',
    index: '03',
    phase: 'Product Craft',
    title: 'Applied AI & Product Development',
    focus: 'MNGO AI · End-to-End Execution · UX Clarity',
    description:
      'Translated full-stack foundations into practical AI-powered product experiences, prioritizing clear interaction flows, maintainable modules, and thoughtful design.',
    coreTopics: ['AI Workflows', 'API Integration', 'Product Architecture', 'Testing'],
    accent: 'blue',
  },
  {
    id: 'spatial-web',
    index: '04',
    phase: 'Creative Tech',
    title: 'Interactive 3D & Spatial Web Engineering',
    focus: 'WebGL · Three.js · Motion Choreography',
    description:
      'Expanded into real-time 3D web graphics, physically-based rendering, shaders, and scroll-driven storytelling without compromising accessibility or performance.',
    coreTopics: ['Three.js', 'React Three Fiber', 'GSAP', 'Framer Motion'],
    accent: 'purple',
  },
];
