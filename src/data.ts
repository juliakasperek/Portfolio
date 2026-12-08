// All site content lives here. To update the portfolio, edit this file —
// the components read from it and don't need to change.

const base = import.meta.env.BASE_URL
export const img = (file: string) => `${base}img/${file}`

export const profile = {
  name: 'Julia Kasperek',
  role: 'Computer Science Student',
  location: 'London, ON',
  status: 'Open to internships & co-op',
  email: 'julia.kasperek3@gmail.com',
  github: 'https://github.com/juliakasperek',
  githubHandle: 'juliakasperek',
  linkedin: 'https://www.linkedin.com/in/julia-kasperek-538907301/',
  linkedinHandle: 'julia-kasperek',
  bio: "I'm a fourth year Computer Science student at Western University with a Minor in Software Engineering. I build software applications, lead team projects, and develop data-driven solutions — and I care about writing clean, purposeful code.",
  about: [
    'Pursuing an Honours Specialization in Computer Science at Western University has pushed me to think critically, collaborate across teams, and build things that actually work. I love the moment when something you coded comes to life and someone finds it genuinely useful. I\'ve applied that mindset both in the classroom and in a real work environment as a Project Coordinator, where I learned how much communication and organization matter in technical work.',
    "Outside of school I'm fluent in English and Polish, love to travel whenever I can, and spend most of my free time in the gym. I genuinely enjoy being challenged — whether that's a hard problem to debug, a new country to navigate, or a personal best to hit.",
  ],
}

export const funFacts = [
  { emoji: '🇵🇱', label: 'Born in Poland' },
  { emoji: '🗣️', label: 'English + Polish' },
  { emoji: '✈️', label: 'Loves to travel' },
  { emoji: '🏋️‍♀️', label: 'Gym regular' },
]

export type Photo = { src: string; caption: string; alt: string }

export const photos: Photo[] = [
  { src: img('soccer.jpg'), alt: 'Julia with her soccer team', caption: 'Staying active and competitive with my soccer team' },
  { src: img('travel.jpg'), alt: 'Collage of travel photos', caption: 'My own shots · New York, Mexico, Poland, Italy, Nova Scotia & Vatican City' },
  { src: img('yoga.jpg'), alt: 'Yoga club at Western', caption: 'Finding balance with my club at Western' },
  { src: img('half-marathon.jpg'), alt: 'Julia cheering mid-run with friends', caption: 'Training for a half marathon' },
  { src: img('sfp.jpg'), alt: "Julia and Students Fight Parkinson's members holding photo frames at the 5 km walk/run", caption: "Our 5 km walk/run with Students Fight Parkinson's" },
]

export type Education = {
  school: string
  detail: string
  when: string
  where: string
  note?: string
}

export const education: Education[] = [
  {
    school: 'Western University',
    detail: 'Honours Specialization in Computer Science · Minor in Software Engineering',
    when: '2023 – Apr 2027 (expected)',
    where: 'London, ON',
    note: 'Data Structures & Algorithms, Operating Systems, Database Management Systems, Networking, Requirements & Analysis, Software Design & Construction',
  },
  {
    school: 'Cardinal Leger Catholic Secondary School',
    detail: 'Ontario Secondary School Diploma (Honours)',
    when: '2019 – 2023',
    where: 'Brampton, ON',
  },
  {
    school: 'Born & raised in Poland',
    detail: 'Moved to Brampton, ON in 2019',
    when: 'Before 2019',
    where: 'Poland',
    note: 'Growing up between two cultures and languages shaped the way I think, communicate, and approach problems. That adaptability came with me to Canada and has been one of my greatest strengths ever since.',
  },
]

export type Job = {
  title: string
  org: string
  where: string
  when: string
  current?: boolean
  points: string[]
}

export const experience: Job[] = [
  {
    title: 'Cybersecurity Research Contributor',
    org: 'Riipen LevelUp · Dinosty Fossils',
    where: 'Remote',
    when: 'Oct 2026 – Present',
    current: true,
    points: [
      'Collaborating on a 3-student team to develop a structured security and spoofing assessment framework for a proposed Ammolite-based optical authentication system.',
      'Modelling the authentication workflow — enrolment, image capture, storage, comparison, and verification — and identifying assets, trust boundaries, threat actors, and security assumptions.',
      'Building an attack taxonomy of copying, manipulation, replay, and substitution risks, ranked by practical difficulty, required equipment, cost, and security impact.',
      'Developing modular scripts that simulate digital spoofing and image-manipulation attacks on open-license and simulated images, designed to be reused with a future controlled Ammolite dataset.',
    ],
  },
  {
    title: 'IT Intern',
    org: 'GUS Canada',
    where: 'Hybrid',
    when: 'Aug 2026 – Present',
    current: true,
    points: [
      'Building a web application with Lovable and Supabase, deployed on Vercel through a GitHub-based CI/CD pipeline.',
      'Gaining hands-on experience with hardware setup and computer imaging, preparing classroom devices for student use and running readiness checks for exam environments.',
      'Supporting Tier 1 IT operations by troubleshooting technical issues for students and staff and learning enterprise helpdesk workflows.',
      'Building foundational knowledge of enterprise networking and cybersecurity alongside IT professionals across a multi-campus organization.',
    ],
  },
  {
    title: 'Project Lead',
    org: 'Riipen Industry Project',
    where: 'Remote',
    when: 'Aug 2026',
    points: [
      'Led a 5-person cross-functional team through a 30-hour consulting project, coordinating meetings, assigning tasks by role, and keeping the team aligned on deadlines and deliverables.',
      'Evaluated competitors’ digital presence, social media strategy, website experience, and brand positioning to find gaps and opportunities for an early-stage Canadian startup.',
      'Presented a strategic report with three data-informed recommendations — social media expansion, packaging redesign, and e-commerce optimization — tailored to a lean, budget-limited team.',
    ],
  },
  {
    title: 'Project Manager Assistant',
    org: 'Robert Design Group Ltd.',
    where: 'Mississauga, ON',
    when: 'Jun 2026 – Sep 2026',
    points: [
      'Managed end-to-end procurement workflows with daily tracking across multiple concurrent projects, monitoring approvals, outstanding deliverables, and milestones.',
      'Coordinated communication between suppliers, shop teams, clients, and designers to deliver project requirements accurately and on time.',
      'Analyzed architectural and millwork drawings to verify material specifications against project scope and stakeholder requirements.',
    ],
  },
  {
    title: 'Project Lead',
    org: 'Riipen Industry Project',
    where: 'Remote',
    when: 'Mar 2026 – May 2026',
    points: [
      'Led a 4-person team through a 30-hour consulting project for a safety training startup, managing task delegation, timelines, and final deliverables.',
      'Developed three strategic recommendations covering digital presence, association partnerships, and compliance-driven service bundling.',
      'Presented findings in a structured deck with market analysis, revenue modelling, and a phased implementation roadmap.',
    ],
  },
  {
    title: 'Director of Events',
    org: "Students Fight Parkinson's Club, Western University",
    where: 'London, ON',
    when: 'Sep 2025 – Present',
    current: true,
    points: [
      "Planning and running four to six events per semester for a 100+ member organization focused on Parkinson's awareness and fundraising.",
      'Organizing collaborative events with other campus clubs, managing logistics, timelines, and communication between multiple stakeholders.',
    ],
  },
  {
    title: 'Project Coordinator Intern',
    org: 'Robert Design Group Ltd.',
    where: 'Mississauga, ON',
    when: 'May 2025 – Aug 2025',
    points: [
      'Coordinated multiple millwork projects by ordering materials and tracking deliveries and inventory.',
      'Introduced a structured data-tracking process that reduced manual updates and improved project visibility.',
      'Managed communication between suppliers and on-site teams to hit project milestones on time.',
      'Led the painting section in the final month, overseeing workflow and resource allocation.',
    ],
  },
]

export type Project = {
  name: string
  when: string
  blurb: string
  tags: string[]
  link?: string
  // shown instead of a GitHub link when the code can't be shared
  note?: string
  color: 'rose' | 'petal' | 'mauve' | 'stone'
  emoji: string
}

export const projects: Project[] = [
  {
    name: 'AuctionLab',
    when: 'Fall 2026',
    blurb: 'Real-time auction platform that runs the same bidding API on Redis or PostgreSQL, to compare speed, correctness and crash recovery under load. I built the Redis Streams worker that archives bids into SQL.',
    tags: ['Redis', 'PostgreSQL', 'FastAPI', 'React', 'Docker'],
    note: 'Team project · private repo',
    color: 'stone',
    emoji: '🔨',
  },
  {
    name: 'College Website Rebuild',
    when: '2026',
    blurb: 'Rebuilding the public website for the Canadian College of Technology and Business (CCTB) as part of my IT internship: a fresh, modern, mobile-friendly site built page by page with React, TypeScript and Lovable.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Lovable'],
    note: 'Work project · private for now',
    color: 'mauve',
    emoji: '🏫',
  },
  {
    name: 'Workout Tracker',
    when: '2026',
    blurb: 'Full-stack web app for logging gym workouts and cardio. Daily and weekly stats, an interactive calendar, and a weekly schedule planner.',
    tags: ['Python', 'Flask', 'MySQL', 'JavaScript'],
    color: 'rose',
    emoji: '🏋️‍♀️',
  },
  {
    name: 'Spin & Solve',
    when: 'Fall 2025',
    blurb: 'A Wheel of Fortune–inspired word puzzle game in C++ and Qt, with adjustable difficulty, automated scoring logic, and a fully responsive GUI.',
    tags: ['C++', 'Qt', 'OOP', 'Git'],
    link: 'https://github.com/juliakasperek/Spin-Solve',
    color: 'petal',
    emoji: '🎡',
  },
]

export const skills = [
  { name: 'Java', icon: img('java.svg') },
  { name: 'Python', icon: img('python.svg') },
  { name: 'TypeScript', icon: img('typescript.svg') },
  { name: 'JavaScript', icon: img('javascript.svg') },
  { name: 'React', icon: img('react.svg') },
  { name: 'C++', icon: img('cplusplus.svg') },
  { name: 'HTML', icon: img('html5.svg') },
  { name: 'CSS', icon: img('css3.svg') },
  { name: 'MySQL', icon: img('mysql.svg') },
  { name: 'PostgreSQL', icon: img('postgresql.svg') },
  { name: 'Redis', icon: img('redis.svg') },
  { name: 'FastAPI', icon: img('fastapi.svg') },
  { name: 'Flask', icon: img('flask.svg') },
  { name: 'Qt', icon: img('qt.svg') },
  { name: 'Docker', icon: img('docker.svg') },
  { name: 'Supabase', icon: img('supabase.svg') },
  { name: 'Git', icon: img('git.svg') },
  { name: 'GitHub', icon: img('github.svg') },
  { name: 'GitHub Actions', icon: img('github-actions.svg') },
  { name: 'Vercel', icon: img('vercel.svg') },
]

export const marquee = [
  'Software Development',
  'Cybersecurity',
  'Team Leadership',
  'Full-Stack Apps',
  'Clean Code',
  'Project Coordination',
  'Data-Driven Solutions',
]
