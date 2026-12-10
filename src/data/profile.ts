/*
 * Single source for the portfolio's personal content.
 * Edit here; the pages only render it.
 */

export const profile = {
  name: "Noor Ramadah Sulaiman",
  title: "Software Developer",
  location: "Selangor, Malaysia",
  email: "ramadahsulaiman@gmail.com",
  linkedin: "https://linkedin.com/in/ramadah",
  github: "https://github.com/ramadahsulaiman",
  yearsOfExperience: 7,
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
};

export const experience: Experience[] = [
  {
    role: "System Developer & System Analyst",
    company: "Opensoft Technologies Sdn. Bhd.",
    location: "Putrajaya",
    period: "Jan 2022 – Present",
    highlights: [
      "Develop, maintain and enhance web-based applications for government clients using PHP, Yii2 and Laravel.",
      "Investigate user-reported issues, identify root causes and deliver fixes or workarounds.",
      "Conducted more than 30 UAT sessions with clients, from test preparation to defect follow-up.",
      "Maintain system documentation, troubleshooting guides and knowledge base articles.",
    ],
  },
  {
    role: "Junior Developer & System Support",
    company: "Opensoft Technologies Sdn. Bhd.",
    location: "Puchong",
    period: "Feb 2020 – Dec 2021",
    highlights: [
      "Assisted with application changes, testing and troubleshooting in existing systems.",
      "Used GitLab for source control, branching and collaboration in an Agile team.",
      "Resolved about 70% of reported technical issues at first contact, reducing escalations.",
    ],
  },
  {
    role: "System Developer Intern",
    company: "Opensoft Technologies Sdn. Bhd.",
    location: "Puchong",
    period: "Aug 2019 – Feb 2020",
    highlights: [
      "Supported data entry automation with validation and verification checks.",
      "Gained hands-on experience with production systems and team-based development.",
    ],
  },
];

export type Project = {
  name: string;
  /** Client work: the sector. Personal work: e.g. "Personal Project · Notion". */
  sector: string;
  period: string;
  description: string;
  tags: string[];
  /** Public URL to view the project. Personal projects only. */
  link?: string;
  /** Button text for `link`. Defaults to "View project". */
  linkLabel?: string;
};

/** Tech stack of this website, shown in the footer and the portfolio card. */
export const siteStack = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS 4",
  "Motion",
  "Vercel",
];

export const siteRepo = "https://github.com/ramadahsulaiman/nr-mada-portfolio";

/*
 * Personal projects: built on my own time, safe to name and link.
 * To add one, copy an entry, fill it in and set `link`.
 */
export const personalProjects: Project[] = [
  {
    name: "NR.MADA Portfolio",
    sector: "Personal Project · Next.js",
    period: "2026",
    description:
      "This website. Designed and built from scratch with the Next.js App Router, React Compiler and Tailwind CSS, with smooth page transitions and automatic deployment to Vercel on every push to GitHub.",
    tags: siteStack,
    link: siteRepo,
    linkLabel: "View code",
  },
  {
    name: "Pengurus Resit Pelepasan Cukai Malaysia",
    sector: "Personal Project · Notion",
    period: "2025 – Present",
    description:
      "No-code Notion workspace to record and track yearly income tax reliefs, receipts and claim categories based on LHDN guidelines, making e-Filing preparation faster and more organised.",
    tags: ["Notion", "No-Code", "Personal Finance", "Tax Planning"],
    link: "https://foul-hamburger-b1d.notion.site/template-Pengurus-Resit-Pelepasan-Cukai-Malaysia-202x-b95f92e248e94b85a2ced57c40666b93",
  },
];

/*
 * Client projects are under NDA: describe them by type of system and
 * sector only. No client names, no project names, no links.
 */
export const clientProjects: Project[] = [
  {
    name: "Facility Booking & Access Control System",
    sector: "Local Government",
    period: "2026 – Present",
    description:
      "Online booking system integrated with Dahua turnstile gates for facility entry, including QR code generation and validation, and troubleshooting of booking and access issues.",
    tags: ["Booking", "QR Code", "Dahua Turnstile", "Access Control"],
  },
  {
    name: "AI Chatbot Application",
    sector: "Local Government",
    period: "2026 – Present",
    description:
      "Development and implementation of an AI-based chatbot for public enquiries, covering development, testing and ongoing improvements.",
    tags: ["AI", "Chatbot", "Testing"],
  },
  {
    name: "Subsidy Scheme Management System",
    sector: "Federal Government",
    period: "2024 – Present",
    description:
      "Application development, maintenance and support for a system that manages a national price subsidy programme.",
    tags: ["Development", "Maintenance", "Support"],
  },
  {
    name: "Housing Quarters Management System",
    sector: "Local Government",
    period: "2023 – Present",
    description:
      "Web-based system for managing staff quarters: development, maintenance, system improvements and user issue resolution.",
    tags: ["Web App", "Enhancement", "Troubleshooting"],
  },
  {
    name: "Registration & Records Management System",
    sector: "Government Agency",
    period: "2019 – Present",
    description:
      "Long-running maintenance and support of an application and records management system, including enhancements and issue investigation.",
    tags: ["Maintenance", "Enhancement", "Issue Investigation"],
  },
  {
    name: "Trust Fund Account Management System",
    sector: "Federal Government",
    period: "2020 – 2022",
    description:
      "Contributed to system development, technical support and maintenance during the project period.",
    tags: ["Development", "Technical Support"],
  },
];

export const skillGroups: { label: string; items: string[] }[] = [
  {
    label: "Programming",
    items: ["PHP", "JavaScript", "HTML5", "CSS3", "C#", "C++"],
  },
  { label: "Frameworks", items: ["Yii2", "Laravel", "Bootstrap"] },
  { label: "Databases", items: ["MySQL", "Oracle", "SQL"] },
  {
    label: "Development",
    items: [
      "Web Application Development",
      "Application Maintenance",
      "System Enhancement",
      "Bug Fixing",
      "Troubleshooting",
      "API Integration",
      "Code Debugging",
      "Dahua Turnstile Integration",
    ],
  },
  {
    label: "Testing",
    items: [
      "Functional Testing",
      "Regression Testing",
      "UAT",
      "Test Case Preparation",
      "Defect Investigation",
    ],
  },
  { label: "Tools", items: ["GitLab", "Visual Studio Code", "Laragon"] },
  {
    label: "Methods",
    items: ["SDLC", "Agile / Scrum", "Version Control", "Requirement Analysis"],
  },
];

export const education = [
  {
    title: "Bachelor of Computer Science (Hons.) – Netcentric Computing",
    school: "Universiti Teknologi MARA (UiTM), Perlis",
    period: "2016 – 2019",
  },
  {
    title: "Pure Science Matriculation",
    school: "Penang Matriculation College",
    period: "2015 – 2016",
  },
  {
    title: "SPM – Pure Science",
    school: "Sek. Berasrama Penuh Integrasi Gopeng, Perak",
    period: "2010 – 2014",
  },
];

export const certifications = [
  { title: "ISTQB® Foundation Level CTFL – Course Completion", issuer: "Udemy", date: "Apr 2024" },
  { title: "Technical Support Fundamentals", issuer: "Google", date: "Mar 2024" },
  { title: "Information Technology Fundamentals", issuer: "IBM", date: "Aug 2025" },
  { title: "Generative AI via Rakyat Digital Portal", issuer: "Ministry of Digital Malaysia", date: "Dec 2025" },
];

export const languages = [
  { name: "Bahasa Malaysia", level: "Native" },
  { name: "English", level: "Proficient" },
];
