import { CSSIcon, HTMLIcon, JSIcon, ReactIcon } from '@/app/ui/svgs'
import type {
  AboutParagraph,
  Education,
  Experience,
  NavLink,
  PersonalInfo,
  Project,
  Skill,
} from '@/app/lib/types'

// ---------------------------------------------------------------------------
// Personal Info
// ---------------------------------------------------------------------------

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Mujeeb ur Rahman',
  title: 'Senior Full-Stack & AI Integration Engineer',
  email: 'mujeeburahman4582@gmail.com',
  whatsApp: '+92-3479334219',
  github: 'https://github.com/Mujeeb4582',
  linkedIn: 'https://www.linkedin.com/in/rahman-mujeeb/',
  bio: "Senior full-stack and AI integration engineer with 3+ years of production experience building web and mobile apps in TypeScript, Next.js, React, React Native, Node.js and Python. Sole developer at AcceliDx, a health-tech startup: I build, test and deploy a women's health app for web, Android and iOS, and built a smart-mirror voice companion on the OpenAI Realtime API with face and voice sign-in. Before that, I worked on 5 products at Wonder Crafts and on React Native apps for a ride-hailing service and Saudi Arabia's Ministry of Investment.",
  stats: {
    yearsExperience: 3,
    projectsCompleted: 9,
    technologiesUsed: 50,
  },
}

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------

export const ABOUT_PARAGRAPHS: AboutParagraph[] = [
  [
    { text: 'Back in 2020, I dove headfirst into web development and discovered a passion for turning complex problems into elegant, user-friendly interfaces. Fast-forward to today, and I’ve had the privilege of building software for a ' },
    { text: 'real-estate AI platform', highlight: true },
    { text: ', a ' },
    { text: 'government enterprise app', highlight: true },
    { text: ', a ' },
    { text: 'health-tech startup', highlight: true },
    { text: ', and several other ' },
    { text: 'startups', highlight: true },
    { text: '.' },
  ],
  [
    { text: 'These days I’m the sole developer at ' },
    { text: 'AcceliDx', highlight: true, href: 'https://accelidx.com' },
    { text: ', a health-tech startup, where I design, build, test and deploy everything: a women’s health app for web, Android and iOS, and a smart-mirror voice coach built on the OpenAI Realtime API with face and voice sign-in. Before that, I spent three years at ' },
    { text: 'Wonder Crafts', highlight: true, href: 'https://wondercrafts.com' },
    { text: ' working on five web and mobile products across real estate, media and marketing. I enjoy building things that live at the intersection of design and engineering — products that look great and are built with solid, maintainable code.' },
  ],
  [
    { text: 'When I’m not at the computer, I’m usually exploring new technologies, contributing to open-source, or experimenting with ' },
    { text: 'LLM integrations', highlight: true },
    { text: ' and ' },
    { text: 'agentic AI workflows', highlight: true },
    { text: '.' },
  ],
]

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export const PROJECTS: Project[] = [
  {
    title: "Women's Health Software",
    description:
      'Cycle-tracking and daily wellness app on web, Android and iOS, used by the CEO, CTO and early testers. Next.js web app and admin panel on Supabase, with Postgres row-level security that keeps each user’s health data private (checked by pgTAP tests on every run), cycle logic that flags irregular, missed and long periods, voice check-ins transcribed by a self-hosted Whisper model, and an Expo app that talks only to the server’s API.',
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'TailwindCSS',
      'shadcn/ui',
      'Expo',
      'Supabase',
      'PostgreSQL',
      'Whisper',
      'Resend',
      'Vercel',
      'pgTAP',
    ],
    role: 'Senior Full-Stack Web Developer',
    company: 'AcceliDx',
    type: 'web',
    liveUrl: 'https://women-health.accelidx.com',
  },
  {
    title: 'Smart-Mirror Voice Companion',
    description:
      'Voice AI health coach for a 32-inch mirror and a phone (prototype, paused before public release). Real-time voice coaching on the OpenAI Realtime API over WebRTC with sessions that start in under 300 ms, voice-intent routing, wake-word listening and barge-in, and face and voice sign-in through a FastAPI service (InsightFace, WeSpeaker). About 11,000 automated tests and six CI gates on every push.',
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'FastAPI',
      'Python',
      'Supabase',
      'OpenAI Realtime API',
      'InsightFace',
      'WeSpeaker',
      'Docker',
      'Hetzner',
      'Vitest',
      'Playwright',
    ],
    role: 'Senior Full-Stack Web Developer',
    company: 'AcceliDx',
    type: 'web',
  },
  {
    title: 'Buildable',
    description:
      'AI platform that automates professional real-estate work. Next.js and Supabase app with Python scrapers and LLM features, traced with Langfuse, with the frontend and backend deployed on a VPS.',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Python',
      'Supabase',
      'PostgreSQL',
      'Langfuse',
      'Docker',
    ],
    role: 'Full-Stack Web Developer',
    company: 'Wonder Crafts',
    type: 'web',
    liveUrl: 'https://www.runbuildable.com/',
  },
  {
    title: 'MISA App',
    description:
      "Large React Native app for Saudi Arabia's Ministry of Investment that automates industrial investment and licensing services. Built sign-in and authorization flows for enterprise access control, in-app real-time chat, and integrations with government backend APIs.",
    techStack: ['React Native', 'TypeScript', 'Zustand', 'REST APIs'],
    role: 'React Native Developer',
    company: 'RGX Labs',
    type: 'mobile',
  },
  {
    title: 'Ride-Hailing App',
    description:
      'Ride-hailing app for iOS and Android with live driver tracking, route rendering and distance calculation on the Google Maps SDK, and ride status synced in real time.',
    techStack: [
      'React Native',
      'TypeScript',
      'Redux',
      'Zustand',
      'Google Maps SDK',
      'REST APIs',
      'Firebase',
    ],
    role: 'React Native Developer',
    company: 'Techiosis',
    type: 'mobile',
  },
  {
    title: 'Re-View',
    description:
      'Survey platform for collecting user responses to custom questions. Next.js and Ant Design on a Hasura GraphQL and PostgreSQL backend hosted on AWS, with Cypress end-to-end tests.',
    techStack: [
      'Next.js',
      'TypeScript',
      'Ant Design',
      'Hasura',
      'GraphQL',
      'PostgreSQL',
      'AWS',
      'Cypress',
    ],
    role: 'Full-Stack Web Developer',
    company: 'Wonder Crafts',
    type: 'web',
    liveUrl: 'https://re-view.ai/',
  },
  {
    title: 'LSTN',
    description:
      'AI transcription SaaS for the media industry. React, Redux and Firebase app with Cypress end-to-end tests.',
    techStack: ['React', 'Redux', 'TypeScript', 'Firebase', 'Cypress'],
    role: 'Full-Stack Web Developer',
    company: 'Wonder Crafts',
    type: 'web',
    liveUrl: 'https://lstn.ai',
  },
  {
    title: 'WellShared',
    description:
      'Contextual ad-placement SaaS. React, Redux and Firebase web app plus the WellShared Chrome extension.',
    techStack: ['React', 'Redux', 'TypeScript', 'Firebase', 'Chrome Extension'],
    role: 'Full-Stack Web Developer',
    company: 'Wonder Crafts',
    type: 'web',
    liveUrl: 'https://wellshared.ai/',
  },
  {
    title: 'Routinish',
    description:
      'React Native and Firebase app for planning goals, daily habits and routines.',
    techStack: ['React Native', 'Firebase'],
    role: 'Full-Stack Web Developer',
    company: 'Wonder Crafts',
    type: 'mobile',
  },
]

// ---------------------------------------------------------------------------
// Experience
// ---------------------------------------------------------------------------

export const EXPERIENCE: Experience[] = [
  {
    company: 'AcceliDx',
    role: 'Senior Full-Stack Web Developer',
    dateRange: 'Apr 2026 – Present',
    location: 'Remote',
    responsibilities: [
      'Sole developer at an early-stage health-tech startup: I design, build, test and deploy everything',
      "Built a women's health app for web, Android and iOS with Next.js, TypeScript, Supabase and Expo, live at women-health.accelidx.com",
      'Limited each user’s health data to her own rows with Postgres row-level security, with pgTAP tests that check the access rules on every run',
      'Wrote the cycle logic (irregular, missed and long periods linked to cycle phases and tips) and added voice check-ins transcribed by a self-hosted Whisper model',
      'Built real-time voice coaching for a smart mirror on the OpenAI Realtime API over WebRTC, with pre-warmed sessions under 300 ms, cost tracking and rate limits',
      'Built face and voice sign-in with a FastAPI service (InsightFace, WeSpeaker ONNX) that issues signed session tokens',
      'Wrote about 11,000 automated tests with six CI gates per push; deployed on Hetzner with Docker and Dokploy, Vercel staging and GitHub Actions',
    ],
    projects: [
      { title: "Women's Health Software" },
      { title: 'Smart-Mirror Voice Companion' },
    ],
  },
  {
    company: 'Wonder Crafts',
    role: 'Full-Stack Web Developer',
    dateRange: 'May 2023 – Apr 2026',
    location: 'Remote',
    responsibilities: [
      'Worked on 5 web and mobile products across real estate, media and marketing, front end and back end',
      'Buildable: developed the Next.js and Supabase app, Python scrapers and LLM features traced with Langfuse, and deployed it on a VPS',
      'Re-View: developed features in Next.js and Ant Design on a Hasura GraphQL and PostgreSQL backend on AWS, with Cypress tests',
      'LSTN and WellShared: developed React, Redux and Firebase apps and the WellShared Chrome extension',
      'Routinish: built a React Native and Firebase app for goals, habits and routines',
    ],
    projects: [
      { title: 'Buildable' },
      { title: 'Re-View' },
      { title: 'LSTN' },
      { title: 'WellShared' },
      { title: 'Routinish' },
    ],
  },
  {
    company: 'Techiosis',
    role: 'React Native Developer (Part-time)',
    dateRange: 'May 2025 – Dec 2025',
    location: 'Remote',
    responsibilities: [
      'Developed a ride-hailing app for iOS and Android with live driver tracking, route rendering and distance calculation on the Google Maps SDK',
      'Connected REST APIs for rides, drivers and trip status, and managed authentication and live-update state with Redux and Zustand',
    ],
    projects: [{ title: 'Ride-Hailing App' }],
  },
  {
    company: 'RGX Labs',
    role: 'React Native Developer (Part-time)',
    dateRange: 'Nov 2024 – Apr 2025',
    location: 'Remote',
    responsibilities: [
      "Worked on a large React Native app for Saudi Arabia's Ministry of Investment (MISA) that automates industrial investment and licensing services",
      'Built sign-in and authorization flows to meet enterprise access-control requirements, and in-app chat for real-time messaging',
      'Integrated government backend APIs for digital services, data validation and business workflows',
    ],
    projects: [{ title: 'MISA App' }],
  },
  {
    company: 'Microverse',
    role: 'Mentor (Volunteer)',
    dateRange: 'Nov 2022 – May 2023',
    location: 'Remote',
    responsibilities: [
      'Reviewed code for 8–10 junior developers each week over Zoom, Slack and Google Meet, showing them clearer ways to organize code, debug and follow best practices',
    ],
    projects: [],
  },
]

// ---------------------------------------------------------------------------
// Education
// ---------------------------------------------------------------------------

export const EDUCATION: Education[] = [
  {
    institution: 'Microverse',
    degree: 'Full-Stack Web Development Program (Full-time)',
    location: 'San Francisco, USA (Remote)',
    note: '1,300+ hours, 30+ projects',
  },
  {
    institution: 'NUCES-FAST',
    degree: 'Electrical Engineering',
    location: 'Pakistan',
    note: "Dean's List in three semesters",
  },
]

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------

export const SKILLS: Skill[] = [
  // Frontend — core
  { name: 'React', category: 'Frontend', proficiency: 'core' },
  { name: 'Next.js', category: 'Frontend', proficiency: 'core' },
  { name: 'TypeScript', category: 'Frontend', proficiency: 'core' },
  { name: 'JavaScript', category: 'Frontend', proficiency: 'core' },
  { name: 'HTML5', category: 'Frontend', proficiency: 'core' },
  { name: 'CSS3', category: 'Frontend', proficiency: 'core' },
  { name: 'TailwindCSS', category: 'Frontend', proficiency: 'core' },
  // Frontend — proficient
  { name: 'Redux', category: 'Frontend', proficiency: 'proficient' },
  { name: 'Zustand', category: 'Frontend', proficiency: 'proficient' },
  { name: 'shadcn/ui', category: 'Frontend', proficiency: 'proficient' },
  { name: 'Ant Design', category: 'Frontend', proficiency: 'proficient' },
  { name: 'Material Tailwind', category: 'Frontend', proficiency: 'proficient' },
  { name: 'Bootstrap', category: 'Frontend', proficiency: 'proficient' },
  { name: 'SCSS', category: 'Frontend', proficiency: 'proficient' },
  // Backend — core
  { name: 'Node.js', category: 'Backend', proficiency: 'core' },
  { name: 'PostgreSQL', category: 'Backend', proficiency: 'core' },
  { name: 'Supabase', category: 'Backend', proficiency: 'core' },
  { name: 'Python', category: 'Backend', proficiency: 'core' },
  // Backend — proficient
  { name: 'Express.js', category: 'Backend', proficiency: 'proficient' },
  { name: 'FastAPI', category: 'Backend', proficiency: 'proficient' },
  { name: 'Ruby on Rails', category: 'Backend', proficiency: 'proficient' },
  { name: 'REST APIs', category: 'Backend', proficiency: 'proficient' },
  { name: 'GraphQL (Hasura)', category: 'Backend', proficiency: 'proficient' },
  { name: 'SQL', category: 'Backend', proficiency: 'proficient' },
  { name: 'Firebase', category: 'Backend', proficiency: 'proficient' },
  { name: 'MySQL', category: 'Backend', proficiency: 'proficient' },
  // Backend — familiar
  { name: 'MongoDB', category: 'Backend', proficiency: 'familiar' },
  { name: 'Ruby', category: 'Backend', proficiency: 'familiar' },
  // Mobile — core
  { name: 'React Native', category: 'Mobile', proficiency: 'core' },
  { name: 'Expo', category: 'Mobile', proficiency: 'core' },
  // Mobile — proficient
  { name: 'Google Maps SDK', category: 'Mobile', proficiency: 'proficient' },
  // LLM/AI — proficient
  { name: 'OpenAI API', category: 'LLM/AI', proficiency: 'proficient' },
  { name: 'OpenAI Realtime API', category: 'LLM/AI', proficiency: 'proficient' },
  { name: 'Whisper', category: 'LLM/AI', proficiency: 'proficient' },
  { name: 'Gemini API', category: 'LLM/AI', proficiency: 'proficient' },
  { name: 'Langfuse', category: 'LLM/AI', proficiency: 'proficient' },
  {
    name: 'Prompt Engineering',
    category: 'LLM/AI',
    proficiency: 'proficient',
  },
  { name: 'Streaming Responses', category: 'LLM/AI', proficiency: 'proficient' },
  // Tools — core
  { name: 'Git', category: 'Tools', proficiency: 'core' },
  { name: 'GitHub', category: 'Tools', proficiency: 'core' },
  { name: 'GitHub Actions', category: 'Tools', proficiency: 'core' },
  { name: 'Vercel', category: 'Tools', proficiency: 'core' },
  // Tools — proficient
  { name: 'Docker', category: 'Tools', proficiency: 'proficient' },
  { name: 'Vitest', category: 'Tools', proficiency: 'proficient' },
  { name: 'Playwright', category: 'Tools', proficiency: 'proficient' },
  { name: 'Cypress', category: 'Tools', proficiency: 'proficient' },
  { name: 'pgTAP', category: 'Tools', proficiency: 'proficient' },
  { name: 'TDD', category: 'Tools', proficiency: 'proficient' },
  { name: 'Hetzner', category: 'Tools', proficiency: 'proficient' },
  { name: 'Dokploy', category: 'Tools', proficiency: 'proficient' },
  // Tools — familiar
  { name: 'RSpec', category: 'Tools', proficiency: 'familiar' },
  { name: 'Capybara', category: 'Tools', proficiency: 'familiar' },
  { name: 'AWS', category: 'Tools', proficiency: 'familiar' },
  { name: 'Render', category: 'Tools', proficiency: 'familiar' },
  { name: 'Netlify', category: 'Tools', proficiency: 'familiar' },
]

// ---------------------------------------------------------------------------
// Navigation Links
// ---------------------------------------------------------------------------

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
]

// ---------------------------------------------------------------------------
// Language Icons — kept for backward compatibility with skillsCard and languageIcons components
// ---------------------------------------------------------------------------

export const LANGUAGE_ICONS = [
  { name: 'HTML', color: '#E54F26', icon: HTMLIcon },
  { name: 'CSS', color: '#0C73B9', icon: CSSIcon },
  { name: 'JS', color: '#E7A020', icon: JSIcon },
  { name: 'React', color: '#28A9E0', icon: ReactIcon },
]
