export const person = {
  name: 'Sandip Suthar',
  email: 'sandipsuthar086@gmail.com',
  city: 'Ahmedabad, India',
  resume: '/Sandip_Suthar_CV.pdf',
  github: 'https://github.com/techc0der',
  linkedin: 'https://www.linkedin.com/in/sandip-suthar-b1b42b232',
};

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const stats = [
  { value: '1 yr', label: 'on production apps', hint: '6-month internship, then full-time' },
  { value: 'Top 75', label: 'Odoo Hackathon', hint: 'out of 400+ teams' },
  { value: '400', label: 'DSA problems solved', hint: 'approximate count, in Java and C++' },
];

export type Trait = 'curious' | 'careful' | 'patient' | 'quick';

export const traits: { id: Trait; title: string; text: string; skill: string }[] = [
  { id: 'curious', title: 'Curious', text: 'I ask why it’s slow before I change anything.', skill: 'Query optimization' },
  { id: 'careful', title: 'Careful', text: 'I check that the yearly totals match the weekly ones.', skill: 'Data accuracy' },
  { id: 'patient', title: 'Patient', text: 'I sent 50 requests at once before calling a race condition fixed.', skill: 'Concurrency testing' },
  { id: 'quick', title: 'Quick to learn', text: 'I went from intern to full-time engineer in six months.', skill: 'React.js to AWS' },
];

export const skillGroups = [
  {
    id: 'frontend',
    label: 'Frontend',
    note: 'Report screens, dashboards and responsive pages.',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Context API', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    label: 'Backend',
    note: 'APIs, access control and background jobs.',
    items: ['Node.js', 'Express.js', 'NestJS', 'RESTful APIs', 'JWT authentication', 'Role-based access', 'Rate limiting', 'Job queues'],
  },
  {
    id: 'data',
    label: 'Databases',
    note: 'Most of my speed-ups come from here.',
    items: ['MongoDB', 'Mongoose', 'Aggregation pipelines', 'Indexing', 'PostgreSQL', 'MySQL'],
  },
  {
    id: 'tools',
    label: 'Tools',
    note: 'Testing, shipping and keeping things running.',
    items: ['Git & GitHub', 'Vitest', 'autocannon', 'Postman', 'AWS EC2', 'Linux (Ubuntu)', 'Nginx', 'PM2', 'Docker (basics)'],
  },
  {
    id: 'languages',
    label: 'Languages',
    note: 'What I use for data structures and algorithms.',
    items: ['Java', 'C++'],
  },
];

/** `ratio` is after / before, and sets the length of the "after" bar. */
export const wins = [
  { before: '59', after: '1', unit: 'queries per account', ratio: 1 / 59, text: 'Annual client report, rebuilt as a single MongoDB aggregation.' },
  { before: '640', after: '10', unit: 'requests per import', ratio: 10 / 640, text: 'Brokerage import, changed to query by date range.' },
  { before: '10 min', after: '7 sec', unit: 'import time', ratio: 7 / 600, text: 'The same import, measured start to finish.' },
];

export type WorkArt = 'merge' | 'panel' | 'queue' | 'server' | 'table';

export interface Work {
  title: string;
  project: string;
  art: WorkArt;
  points: string[];
  skills: string[];
}

export const jobs: { role: string; company: string; period: string; work: Work[] }[] = [
  {
    role: 'Backend Engineer',
    company: 'Webworks Solution',
    period: 'Jun 2026 – Present',
    work: [
      {
        title: 'Made slow reports and imports fast',
        project: 'Financial advisory CRM',
        art: 'merge',
        points: [
          'The annual client report ran about 59 queries for every account. I replaced them with one MongoDB aggregation.',
          'A brokerage import made about 640 requests and took 10 minutes. Asking for date ranges brought it down to about 10 requests and 7 seconds.',
          'Corrected the yearly totals so they match the weekly figures.',
        ],
        skills: ['MongoDB aggregation', 'Query optimization', 'NestJS'],
      },
      {
        title: 'Built features end to end',
        project: 'Financial advisory CRM',
        art: 'panel',
        points: [
          'ETF module: file upload, REST APIs with filtering and pagination, and the React report screens.',
          'A Node.js control panel to queue, monitor and schedule data imports that used to be run by hand.',
        ],
        skills: ['REST API design', 'React.js', 'TypeScript', 'Job scheduling'],
      },
      {
        title: 'Made messaging reliable',
        project: 'AI business-card lead capture SaaS',
        art: 'queue',
        points: [
          'Replaced a file-based message queue with a PostgreSQL job queue that survives restarts and prevents duplicate sends.',
          'Fixed a race condition that over-credited referrals, and verified the fix with a 50-request concurrency test.',
        ],
        skills: ['PostgreSQL', 'Job queues', 'Concurrency', 'Vitest'],
      },
      {
        title: 'Secured, deployed and load-tested it',
        project: 'AI business-card lead capture SaaS',
        art: 'server',
        points: [
          'Added per-user rate limiting, webhook signature checks and per-tenant Google Sheets access.',
          'Deployed to an AWS EC2 Ubuntu server with Nginx and PM2, with a health-check endpoint for uptime checks.',
          'Load-tested the web and messaging services with autocannon, and documented throughput, latency and CPU and RAM limits.',
          'Built responsive screens for leads, settings and the kiosk scanner.',
        ],
        skills: ['API security', 'AWS EC2', 'Nginx', 'PM2', 'Load testing', 'Next.js'],
      },
    ],
  },
  {
    role: 'Backend Engineer Intern',
    company: 'Webworks Solution',
    period: 'Dec 2025 – May 2026',
    work: [
      {
        title: 'Learned the codebase by shipping reports',
        project: 'Financial advisory CRM',
        art: 'table',
        points: [
          'Developed the annual client report across the NestJS API and React pages, with weekly profit columns.',
          'Added week selection, filters and extra columns to trade reports, and fixed number formatting in HTML reports.',
          'Worked with other developers in a shared codebase, using Git branches and pull requests.',
        ],
        skills: ['NestJS', 'React.js', 'MongoDB', 'Git and pull requests'],
      },
    ],
  },
];

export type Art = 'finance' | 'sofa' | 'tasks' | 'tree';

export interface Project {
  title: string;
  date: string;
  art: Art;
  summary: string;
  details: string[];
  tags: string[];
  live?: string;
  repo?: string;
  repoLabel?: string;
}

export const projects: Project[] = [
  {
    title: 'FinTrack',
    date: 'Aug – Oct 2026',
    art: 'finance',
    summary: 'A personal finance tracker with an AI assistant that answers from your own data.',
    details: [
      'Covers transactions, budgets and savings goals in a responsive interface.',
      'The first version ran on an Express and MongoDB API with JWT login, 25+ endpoints and aggregation pipelines for the dashboard.',
      'The live version needs no server: your ledger is one file you keep, backed up in the browser.',
      'The assistant uses the Gemini API and streams its replies.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API'],
    live: 'https://fintrack-six-sable.vercel.app',
    repo: 'https://github.com/techc0der/Fintrack-Backend',
    repoLabel: 'API code',
  },
  {
    title: 'Furniture Store',
    date: 'Dec 2024',
    art: 'sofa',
    summary: 'An e-commerce platform with separate portals for buyers and sellers.',
    details: [
      'Buyers can search, filter and add products to a cart.',
      'Sellers manage their own products and images from a separate portal.',
      'Both portals share one Express and MongoDB backend with JWT login.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    repo: 'https://github.com/techc0der/OnlineShoppingWebsite-Mern-Stack-',
  },
  {
    title: 'Task Manager API',
    date: 'May 2025',
    art: 'tasks',
    summary: 'A task management API with admin and user roles, checklists and dashboards.',
    details: [
      'Admins create, edit and delete tasks. Users update status and tick off checklists.',
      'JWT middleware protects the routes, and passwords are hashed with bcrypt.',
      'Separate dashboard endpoints for admins and users, with image uploads through Multer.',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Multer'],
    repo: 'https://github.com/techc0der/Task-Manager-MERN-Stack',
  },
  {
    title: 'Hierarchical TMS',
    date: 'Mar 2026',
    art: 'tree',
    summary: 'A REST API for assigning tasks through an organisation’s reporting lines.',
    details: [
      'Managers can only assign tasks to their direct reports, and only the creator can delete them.',
      'Four roles, from admin to employee. New users join with a 24-hour invite token.',
      'The API is organised in a public Postman workspace.',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
    repo: 'https://github.com/techc0der/TMS',
  },
];

export const achievements = [
  { title: 'Odoo Hackathon', text: 'Placed in the top 75 of 400+ teams.' },
  { title: 'NetSquare Cybersecurity Event', text: 'Took part in hands-on security challenges.' },
  { title: 'Data structures and algorithms', text: 'Solved around 400 problems in Java and C++.' },
];
