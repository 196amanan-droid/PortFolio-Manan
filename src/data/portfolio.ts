/**
 * Central portfolio data for Abdul Manan.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it is true and provided by Abdul.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Abdul Manan',
  displayName: 'Abdul Manan',
  firstName: 'MANAN',
  seriesTag: 'THE SERIES',
  /** Studio card shown at the very start of the opening sequence. */
  originalLabel: 'A MANAN ORIGINAL',
  role: 'BS Computer Science Student | Aspiring App Developer',
  tagline: ['BS Computer Science Student', 'Aspiring App Developer'],
  intro: "I am a passionate and dedicated Computer Science student currently pursuing my third semester of a Bachelor's degree in Computer Science.",
  /** The rest of the About text, shown under the quote in the About section. */
  aboutParagraphs: [
    'With a strong interest in technology, programming, and software development, I am continuously working to expand my knowledge and enhance my technical skills. I have also completed an App Development course through NAVTTC, which has helped me gain valuable knowledge of application development and strengthened my understanding of modern technologies.',
    'I enjoy exploring new programming concepts, solving real-world problems, and transforming creative ideas into practical digital solutions. As an aspiring software and application developer, I am passionate about creating innovative, efficient, and user-friendly applications that make a meaningful difference.',
    'I believe in continuous learning, creativity, teamwork, and the importance of staying updated with emerging technologies. My goal is to become a skilled software engineer, contribute to impactful projects, and build a successful career in the ever-evolving world of technology. I am always eager to take on new challenges, improve my abilities, and turn my passion for coding into solutions that inspire and create value.',
  ],
  email: '196amanan@gmail.com',
  links: {
    github: 'https://github.com/196amanan-droid',
  } as { github: string; linkedin?: string },
  resumePdf: '/assets/Abdul_Manan_Resume.pdf',
  resumeFileName: 'Abdul_Manan_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Abdul Manan',
  },
  interests: ['Software Development', 'App Development', 'Emerging Technologies'],
};

export const education = [
  {
    school: "Bachelor's Degree in Computer Science",
    place: '',
    degree: 'BS Computer Science — currently in the third semester',
    period: 'In progress',
    score: 'Semester 3',
  },
];

export const experience = [
  {
    company: 'NAVTTC',
    role: 'App Development Course',
    place: '',
    period: 'Completed',
    points: [
      'Completed an App Development course through NAVTTC.',
      'Gained valuable knowledge of application development and strengthened my understanding of modern technologies.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when there is no public link — the GitHub button is hidden. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

const MORE_SOON = 'Full write-up coming soon — browse the code and updates on GitHub.';

export const projects: Project[] = [
  {
    id: 'hostel-management-system',
    title: 'Hostel Management System',
    year: 'Project',
    genre: 'Management System • Software',
    logline: 'A Hostel Management System — a practical project built while learning software development.',
    stack: [],
    build: [MORE_SOON],
    features: [],
    metrics: [],
    github: profile.links.github,
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
  {
    id: 'snake-game',
    title: 'Snake Game',
    year: 'Project',
    genre: 'Game • Programming',
    logline: 'A classic Snake Game — a hands-on project for exploring programming concepts.',
    stack: [],
    build: [MORE_SOON],
    features: [],
    metrics: [],
    github: profile.links.github,
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'flow',
  },
  {
    id: 'counter-app',
    title: 'Counter App',
    year: 'Project',
    genre: 'App • Development',
    logline: 'A Counter App — a simple application built while practicing app development.',
    stack: [],
    build: [MORE_SOON],
    features: [],
    metrics: [],
    github: profile.links.github,
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'navttc',
    title: 'App Development',
    org: 'NAVTTC',
    detail: 'Completed an App Development course, gaining valuable knowledge of application development and modern technologies.',
    laurel: 'Course Completed',
  },
  {
    id: 'bscs',
    title: 'BS Computer Science',
    org: 'Third Semester',
    detail: "Currently pursuing a Bachelor's degree in Computer Science while continuously expanding technical skills.",
    laurel: 'Now Studying',
  },
  {
    id: 'projects',
    title: '3 Projects Built',
    org: 'Hostel Management • Snake Game • Counter App',
    detail: 'Turning creative ideas into practical digital solutions, one project at a time.',
    laurel: 'Hands-on Builder',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

/** Add certificates here (with an optional link) and the "Certified" rail appears automatically. */
export const certifications: Certification[] = [];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Programming foundations',
    skills: [
      { name: 'Python', mono: 'Py' },
      { name: 'C++', mono: 'C+' },
    ],
  },
  {
    id: 'frontend',
    title: 'Web',
    subtitle: 'Structure & style',
    skills: [
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
    ],
  },
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'Coming soon to the series',
    skills: [
      { name: 'App Development', mono: 'Ap' },
      { name: 'Software Development', mono: 'Sw' },
      { name: 'Emerging Technologies', mono: 'Et' },
    ],
  },
];

/** Cross-references shown when a skill card is hovered/tapped. */
export const skillEvidence: Record<string, string[]> = {
  'App Development': ['NAVTTC App Development course'],
  'Software Development': ['BS Computer Science'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Spark',
    period: 'Where it started',
    synopsis: 'A strong interest in technology, programming and software development.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Curious Coder',
        description: 'Exploring new programming concepts and solving real-world problems with code.',
        tags: ['Python', 'C++', 'HTML', 'CSS'],
        runtime: 'Self-driven',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: Computer Science',
    period: 'Present',
    synopsis: "Pursuing a Bachelor's degree in Computer Science — currently in the third semester.",
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Student',
        description: "BS Computer Science — third semester of a Bachelor's degree.",
        tags: ['BS CS', 'Semester 3'],
        runtime: 'In progress',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The Learner',
        description: 'Continuously expanding knowledge and enhancing technical skills while staying updated with emerging technologies.',
        tags: ['Continuous learning', 'Emerging tech'],
        runtime: 'Ongoing',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Learning to Build',
    period: 'Hands-on',
    synopsis: 'An App Development course through NAVTTC, plus three projects built along the way.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The App Developer',
        description: 'Completed an App Development course through NAVTTC, strengthening my understanding of application development and modern technologies.',
        tags: ['NAVTTC', 'App Development'],
        runtime: 'Completed',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'The Builder',
        description: 'Hostel Management System, Snake Game and Counter App — creative ideas turned into practical software.',
        tags: ['Hostel Management System', 'Snake Game', 'Counter App'],
        runtime: '3 projects',
        palette: crimson,
      },
    ],
  },
  {
    number: 4,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'The goal: become a skilled software engineer and build a career in technology.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Next Chapter',
        description: 'Contributing to impactful projects and creating innovative, efficient and user-friendly applications that make a meaningful difference.',
        tags: ['Software Engineer', 'Impactful projects'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Currently studying', title: 'BS Computer Science', detail: 'Third semester', palette: violet },
  { label: 'Course completed', title: 'NAVTTC App Development', detail: 'Application development & modern technologies', palette: ocean },
  { label: 'Core skill', title: 'Python', detail: 'Programming foundations', palette: amber },
  { label: 'Core skill', title: 'C++', detail: 'Programming foundations', palette: crimson },
  { label: 'Web skills', title: 'HTML & CSS', detail: 'Structure & style for the web', palette: jade },
  { label: 'Original #1', title: 'Hostel Management System', detail: 'Management system project', palette: ocean },
  { label: 'Original #2', title: 'Snake Game', detail: 'Classic game project', palette: jade },
  { label: 'Original #3', title: 'Counter App', detail: 'App development project', palette: crimson },
  { label: 'The goal', title: 'Software Engineer', detail: 'Impactful projects & a career in tech', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'BS · Computer Science',
    lines: ["Bachelor's degree in Computer Science", 'Currently in the third semester'],
    chips: ['Semester 3'],
  },
  {
    kicker: 'Skills',
    title: 'Code first.',
    lines: ['Python · C++', 'HTML · CSS'],
    chips: ['Python', 'C++', 'HTML', 'CSS'],
  },
  {
    kicker: 'Course',
    title: 'App Development',
    lines: ['Completed through NAVTTC', 'Application development & modern technologies'],
  },
  {
    kicker: 'Projects',
    title: 'Three Originals',
    lines: ['Hostel Management System', 'Snake Game', 'Counter App'],
  },
  {
    kicker: 'Current mission',
    title: 'Becoming a software engineer',
    lines: ['Learning, creating and building user-friendly applications'],
  },
];

export type ProfileId = 'manan' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'manan',
    name: 'Manan',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & course', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: `Top ${topPicks.length} highlights`, palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
