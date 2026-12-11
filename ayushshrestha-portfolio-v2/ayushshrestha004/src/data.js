// ─── Projects ────────────────────────────────────────────────────────────
// Order = display order. `featured: true` gets the larger card treatment.
export const projects = [
  {
    title: 'Scholastic Exchange',
    slug: 'scholastic-exchange',
    tag: 'Fullstack',
    status: 'shipped',
    description:
      'A full-stack marketplace for skill-sharing, micro-gigs, and peer-to-peer learning — user profiles, gig listings, real-time messaging, and a role-based admin console with tier overrides and soft-delete moderation.',
    stack: 'Node.js + Express (ESM) · PostgreSQL · Socket.IO · JWT auth',
    tech: ['React', 'Vite', 'Express', 'PostgreSQL', 'Socket.IO', 'JWT'],
    featured: true,
    caseStudy: {
      features: [
        { title: 'Skill-sharing marketplace', detail: 'Profiles and skill listings support peer-to-peer learning.' },
        { title: 'Micro-gigs', detail: 'Short-form listings sit alongside the skill marketplace.' },
        { title: 'Real-time messaging', detail: 'Socket.IO supports messaging between users.' },
        { title: 'Admin controls', detail: 'Role-based access includes tier overrides and soft-delete moderation.' },
      ],
      flow: [
        { label: 'Interface', name: 'React + Vite', detail: 'Marketplace and admin views' },
        { label: 'Application', name: 'Node.js + Express', detail: 'API built with ES modules' },
        { label: 'Data', name: 'PostgreSQL', detail: 'Application database' },
      ],
      supporting: ['Socket.IO for real-time messaging', 'JWT authentication'],
    },
  },
  {
    title: 'CampusEats',
    slug: 'campuseats',
    tag: 'Fullstack',
    status: 'shipped',
    description:
      'A campus food ordering platform with separate student, canteen, and admin dashboards, live order tracking, and analytics charts for canteen sales.',
    stack: 'React + Tailwind · Express · PostgreSQL · Docker Compose',
    tech: ['React', 'Tailwind', 'Express', 'PostgreSQL', 'Chart.js', 'Docker'],
    github: 'https://github.com/IsthatAyus/campuseatspern',
    featured: true,
    caseStudy: {
      features: [
        { title: 'Role-specific dashboards', detail: 'Separate dashboards for students, canteens and admins.' },
        { title: 'Live order tracking', detail: 'Order progress is available as it changes.' },
        { title: 'Canteen sales analytics', detail: 'Chart.js charts summarize canteen sales.' },
      ],
      flow: [
        { label: 'Interface', name: 'React + Tailwind', detail: 'Three role-specific dashboards' },
        { label: 'Application', name: 'Express', detail: 'Ordering platform API' },
        { label: 'Data', name: 'PostgreSQL', detail: 'Application database' },
        { label: 'Local services', name: 'Docker Compose', detail: 'Development environment' },
      ],
      supporting: ['Chart.js for sales analytics'],
    },
  },
  {
    title: 'AttendancePro',
    slug: 'attendancepro',
    tag: 'Fullstack',
    status: 'shipped',
    description:
      'A full-stack attendance tracking system built for a university professor — employee CRUD with image uploads, attendance status tracking, PDF report generation, and a dirty-state sticky save bar.',
    stack: 'React + Tailwind v4 · Express (ESM) · PostgreSQL · Docker Compose',
    tech: ['React', 'Vite', 'Tailwind', 'Express', 'PostgreSQL', 'Docker'],
    featured: true,
    caseStudy: {
      features: [
        { title: 'Employee records', detail: 'CRUD workflows include image uploads.' },
        { title: 'Attendance tracking', detail: 'Employee attendance status can be recorded and reviewed.' },
        { title: 'PDF reports', detail: 'Attendance reports can be generated as PDFs.' },
        { title: 'Unsaved changes', detail: 'A sticky save bar makes pending edits visible.' },
      ],
      flow: [
        { label: 'Interface', name: 'React + Tailwind v4', detail: 'Employee and attendance screens' },
        { label: 'Application', name: 'Express', detail: 'API built with ES modules' },
        { label: 'Data', name: 'PostgreSQL', detail: 'Application database' },
        { label: 'Local services', name: 'Docker Compose', detail: 'Development environment' },
      ],
      supporting: ['Vite'],
    },
  },
  {
    title: 'Hosting Automation Platform',
    slug: 'hosting-automation-platform',
    tag: 'DevOps',
    status: 'shipped',
    description:
      'An integrated hosting platform using FOSSBilling and ISPConfig with automated provisioning, email notifications, and client management — cut manual setup time by 80%.',
    stack: 'Bare-metal VPS · Apache · MySQL · ISPConfig automation hooks',
    tech: ['PHP', 'ISPConfig', 'MySQL', 'Apache', 'FOSSBilling'],
    featured: false,
    caseStudy: {
      features: [
        { title: 'Automated provisioning', detail: 'ISPConfig hooks automate hosting service setup.' },
        { title: 'Client management', detail: 'FOSSBilling handles hosting clients.' },
        { title: 'Email notifications', detail: 'Hosting events can trigger client notifications.' },
      ],
      flow: [
        { label: 'Billing and clients', name: 'FOSSBilling', detail: 'Hosting platform' },
        { label: 'Provisioning', name: 'ISPConfig hooks', detail: 'Automated service setup' },
        { label: 'Server', name: 'Apache + MySQL', detail: 'Bare-metal VPS stack' },
      ],
      supporting: ['PHP'],
      outcome: { value: '80%', label: 'less manual setup time' },
    },
  },
  {
    title: 'Edulink',
    slug: 'edulink',
    tag: 'Frontend',
    status: 'shipped',
    description:
      'A collaborative platform for college students to connect and share academic resources — resource sharing, discussion forums, and event notifications.',
    stack: 'Netlify · GitHub Actions CI · CDN-backed assets',
    tech: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
    github: 'https://github.com/IsthatAyus/Edulink',
    live: 'https://edulinkk.netlify.app/',
    featured: false,
    caseStudy: {
      features: [
        { title: 'Resource sharing', detail: 'College students can share academic resources.' },
        { title: 'Discussion forums', detail: 'Students have forums for collaboration.' },
        { title: 'Event notifications', detail: 'Events can be shared through notifications.' },
      ],
      flow: [
        { label: 'Frontend', name: 'HTML + CSS + JavaScript', detail: 'Student collaboration site' },
        { label: 'Build checks', name: 'GitHub Actions', detail: 'Continuous integration' },
        { label: 'Hosting', name: 'Netlify', detail: 'CDN-backed assets' },
      ],
      supporting: [],
    },
  },
  {
    title: 'Starlight Collector',
    slug: 'starlight-collector',
    tag: 'Game',
    status: 'shipped',
    description:
      'A 2D game built with Java Swing to learn MVC architecture and OOP design patterns — dynamic gameplay loops and smooth frame-based animation.',
    stack: 'Cross-platform JAR · GitHub Releases',
    tech: ['Java', 'Swing', 'MVC', 'OOP'],
    github: 'https://github.com/PritamTheCoder/Starlight_Collector',
    featured: false,
    caseStudy: {
      features: [
        { title: '2D gameplay', detail: 'The game is built with Java Swing.' },
        { title: 'MVC and OOP', detail: 'The project explores MVC architecture and object-oriented design.' },
        { title: 'Game loops and animation', detail: 'Gameplay uses dynamic loops and frame-based animation.' },
        { title: 'JAR release', detail: 'The game is distributed as a cross-platform JAR.' },
      ],
      flow: [
        { label: 'Game', name: 'Java + Swing', detail: '2D desktop game' },
        { label: 'Structure', name: 'MVC + OOP', detail: 'Application design' },
        { label: 'Release', name: 'JAR', detail: 'Distributed through GitHub Releases' },
      ],
      supporting: [],
    },
  },
];

// ─── Skills ──────────────────────────────────────────────────────────────
export const skillGroups = [
  { category: 'Cloud', items: ['AWS', 'GCP', 'DigitalOcean'] },
  { category: 'Containers', items: ['Docker', 'Kubernetes', 'Helm'] },
  { category: 'CI / CD', items: ['GitHub Actions', 'Jenkins', 'ArgoCD'] },
  { category: 'Infrastructure as Code', items: ['Terraform', 'Ansible', 'Pulumi'] },
  { category: 'Monitoring', items: ['Prometheus', 'Grafana', 'Loki'] },
  { category: 'Frontend', items: ['React', 'Vite', 'Tailwind'] },
  { category: 'Backend & Data', items: ['Node.js', 'Express', 'PostgreSQL'] },
  { category: 'Version Control', items: ['Git', 'GitHub', 'GitLab'] },
];

// ─── Nav / pipeline sections ─────────────────────────────────────────────
export const navItems = ['about', 'experience', 'projects', 'skills', 'contact'];
