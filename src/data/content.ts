/**
 * Single source of truth for the portfolio.
 * Content follows the uploaded résumé, SADANAND_DEV_RESUME (3).pdf.
 */

export const site = {
  name: "Sadanand Konapur",
  shortName: "Sadanand",
  // Must be the live domain exactly as it serves pages (sadanandk.in redirects to www),
  // or Search Console rejects sitemap URLs and canonical tags point elsewhere.
  url: "https://www.sadanandk.in",
  resumeWebsite: "https://sadanandk.in",
  email: "koonapursadanand@gmail.com",
  phone: "[removed]",
  phoneDisplay: "[removed]",
  location: "Hyderabad, India",
  role: "Full Stack Developer",
  avatar: "" as string,
  resumePath: "/resume.pdf",
  resumeDownloadPath: "/resume-download",
  resumePage: "/resume",
  socials: {
    github: "https://github.com/sadanandkonapur",
    linkedin: "https://linkedin.com/in/sadanandkonapur",
    email: "mailto:koonapursadanand@gmail.com",
  },
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Résumé", href: "/resume" },
  { label: "Contact", href: "/contact" },
] as const;

export const summary =
  "Full Stack Developer with hands-on experience building web applications, REST API integrations, analytics dashboards, and AI-powered solutions. Skilled in Python, JavaScript, Next.js, React, and modern web technologies, with experience integrating third-party APIs, automating workflows, and developing LLM-based conversational applications.";

export const hero = {
  name: site.name,
  roles: [
    "Full Stack Developer",
    "Next.js & React Developer",
    "AI-Powered Applications",
  ] as const,
  pitch:
    "I build web applications, REST API integrations, analytics dashboards, and AI-powered solutions with Python, JavaScript, Next.js, and React.",
  status: "Open to internships & entry-level roles | India + US remote",
  ctas: {
    primary: { label: "View Projects", href: "/projects" },
    secondary: { label: "View Resume", href: site.resumePage },
  },
  metaLeft: ["FULL STACK / NEXT.JS / AI APPLICATIONS", "OPEN TO INTERNSHIPS & ENTRY-LEVEL"],
  metaRight: ["BASED IN HYDERABAD", "INDIA + US REMOTE"],
} as const;

export const about = {
  headline: "About",
  body: [
    "I’m a Full Stack Developer and a B.Tech Computer Science Engineering (AI & ML) student at Marri Laxman Reddy Institute of Technology and Management in Hyderabad.",
    summary,
    "At BBetter, I work as a Full Stack Developer Intern on Next.js analytics dashboards, Meta Ads, Shopify, and Google Ads integrations, n8n workflows, and a headless CMS website.",
    "I focus on building user-centric software and solving real-world business problems.",
  ],
  facts: [
    {
      title: "Role",
      detail: "Full Stack Developer",
    },
    {
      title: "Education",
      detail:
        "B.Tech, Computer Science Engineering (AI & ML), MLRITM, Hyderabad — 2023 to Apr 2027",
    },
    {
      title: "Currently",
      detail: "Full Stack Developer Intern at BBetter, Aug 2026 – Present",
    },
    {
      title: "Focus",
      detail:
        "Web applications, REST API integrations, analytics dashboards, and LLM-based conversational applications",
    },
  ],
} as const;

export type ExperienceItem = {
  org: string;
  role: string;
  location: string;
  period: string;
  bullets?: string[];
};

export const experience: ExperienceItem[] = [
  {
    org: "BBetter",
    role: "Full Stack Developer Intern",
    location: "Hyderabad, India",
    period: "Aug 2026 – Present",
    bullets: [
      "Developed a Next.js analytics dashboard integrated with Meta Ads API to monitor CPC, CPM, frequency, and ROAS with week-over-week campaign comparisons.",
      "Integrated Meta Ads and Shopify Admin APIs using UTM attribution to compare advertising performance with actual store revenue; extended integration to Google Ads.",
      "Built n8n workflows to retrieve Meta Ads campaign data and synchronize it with Google Sheets for dashboard reporting.",
      "Developed a headless CMS website using Next.js and WordPress REST API with Custom Post Types for dynamic content management.",
      "Automated agent-wise conversion and revenue analytics using Google Apps Script and Google Sheets; resolved Shopify storefront integration issues using Shopify CLI.",
    ],
  },
  {
    org: "AWS Cloud Club, MLRITM",
    role: "Core Member",
    location: "Hyderabad, India",
    period: "Nov 2025 – Present",
    bullets: [
      "Support AWS fundamentals workshops and hands-on technical sessions to promote cloud computing awareness.",
    ],
  },
  {
    org: "GeeksforGeeks Campus Chapter, MLRITM",
    role: "Logistics Team Member",
    location: "Hyderabad, India",
    period: "2024 – Present",
    bullets: [
      "Coordinate technical events, coding contests, and DSA practice sessions with student teams.",
    ],
  },
];

export type Project = {
  id: string;
  category: string;
  summary: string;
  title: string;
  description: string;
  bullets?: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  status?: string;
};

export const projects: Project[] = [
  {
    id: "hiredesk",
    category: "AI-powered recruitment",
    summary:
      "A recruitment platform with recruiter and hiring-team dashboards, in development.",
    title: "HireDesk – AI-Powered Recruitment Management Platform",
    description:
      "HireDesk is a recruitment management platform in development. It has separate recruiter and hiring-team dashboards for job postings, candidate applications, and recruitment tracking.",
    bullets: [
      "Developing a recruitment platform with separate recruiter and hiring-team dashboards for job postings, candidate applications, and recruitment tracking.",
      "Designing AI-assisted resume parsing and candidate-job matching for applicant evaluation, shortlisting, interview scheduling, and role-based recruitment workflows.",
    ],
    tags: ["Next.js", "React", "TypeScript", "Supabase", "AI/LLMs"],
    liveUrl: "https://hiredesk-amber.vercel.app/",
    featured: true,
    status: "In development",
  },
  {
    id: "voice",
    category: "Conversational AI",
    summary:
      "A Python voice assistant for spoken questions and AI-generated responses.",
    title: "AI Voice Assistant",
    description:
      "A Python-based voice assistant that lets users communicate naturally with AI through voice and receive AI-generated responses, simulating basic customer-care conversations.",
    bullets: [
      "Built a Python-based voice assistant enabling users to communicate naturally with AI through voice and receive AI-generated responses, simulating basic customer-care conversations.",
      "Integrated speech input and LLM-powered response generation using LangChain for interactive question-and-answer conversations and basic customer queries.",
      "Developed the core conversational prototype; cloud deployment is currently pending.",
    ],
    tags: ["Python", "LangChain", "LLMs", "Speech Recognition"],
    featured: true,
    status: "Prototype · cloud deployment pending",
  },
];

export const skills = [
  {
    group: "Programming Languages",
    items: ["Python", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    group: "Web Technologies",
    items: ["Next.js", "React", "WordPress REST API", "Headless CMS"],
  },
  {
    group: "APIs and Integration",
    items: [
      "REST APIs",
      "Meta Ads API",
      "Shopify Admin API",
      "Google Ads",
      "UTM Attribution",
    ],
  },
  {
    group: "AI and Machine Learning",
    items: [
      "LangChain",
      "LLM Integration",
      "AI Agents",
      "Speech Recognition",
    ],
  },
  {
    group: "Databases",
    items: ["SQL", "MongoDB", "Supabase"],
  },
  {
    group: "Tools and Platforms",
    items: [
      "Git",
      "GitHub",
      "AWS Fundamentals",
      "n8n",
      "Google Apps Script",
      "Google Sheets",
      "Shopify CLI",
    ],
  },
] as const;

export const education = [
  {
    degree: "B.Tech, Computer Science Engineering (AI & ML)",
    school:
      "Marri Laxman Reddy Institute of Technology and Management, Hyderabad, India",
    period: "2023 – Apr 2027",
  },
  {
    degree: "Diploma in Engineering",
    school: "Sri Sangameshwara Government Polytechnic, Hyderabad, India",
    period: "2021 – 2024",
  },
] as const;

export const contact = {
  headline: "Let’s work together",
  subcopy:
    "Open to internships, entry-level roles, and full stack or AI application opportunities.",
  email: site.email,
  phone: site.phone,
  phoneDisplay: site.phoneDisplay,
  linkedin: site.socials.linkedin,
  github: site.socials.github,
} as const;

export const recruiterFacts = [
  { label: "Role", value: "Full Stack Developer" },
  { label: "Current position", value: "Full Stack Developer Intern at BBetter" },
  { label: "Location", value: "Hyderabad, India" },
  { label: "Education", value: "B.Tech CSE (AI & ML), graduating Apr 2027" },
  { label: "Availability", value: "Open to internships and entry-level roles" },
] as const;

export const faqs = [
  {
    question: "Who is Sadanand Konapur?",
    answer:
      "Sadanand Konapur is a Full Stack Developer based in Hyderabad, India. He builds web applications, REST API integrations, analytics dashboards, and AI-powered solutions with Python, JavaScript, Next.js, and React.",
  },
  {
    question: "What is Sadanand Konapur’s current role?",
    answer:
      "He is a Full Stack Developer Intern at BBetter in Hyderabad, India, from August 2026 to the present. He develops Next.js analytics dashboards, integrates advertising and Shopify APIs, builds n8n workflows, and develops a headless CMS website.",
  },
  {
    question: "What projects has Sadanand Konapur built?",
    answer:
      "His résumé lists HireDesk, an AI-powered recruitment management platform in development using Next.js, React, TypeScript, Supabase, and AI/LLMs, and an AI Voice Assistant built with Python, LangChain, LLMs, and speech recognition. At BBetter he built attribution and ads dashboards.",
  },
  {
    question: "What technologies does Sadanand Konapur use?",
    answer:
      "His skills include Python, JavaScript, TypeScript, HTML, CSS, Next.js, React, REST APIs, LangChain, LLM integration, AI agents, SQL, MongoDB, Supabase, Git, GitHub, and AWS Fundamentals.",
  },
  {
    question: "What is Sadanand Konapur studying?",
    answer:
      "He is studying for a B.Tech in Computer Science Engineering (AI & ML) at Marri Laxman Reddy Institute of Technology and Management in Hyderabad, from 2023 to April 2027. He also completed a Diploma in Engineering at Sri Sangameshwara Government Polytechnic from 2021 to 2024.",
  },
  {
    question: "Is Sadanand Konapur open to new roles?",
    answer:
      "Yes. He is open to internships and entry-level roles in India and for US remote work. Recruiters can email koonapursadanand@gmail.com or call [removed].",
  },
  {
    question: "How can a recruiter contact Sadanand Konapur or download his résumé?",
    answer:
      "Email koonapursadanand@gmail.com, call [removed], or connect on LinkedIn at linkedin.com/in/sadanandkonapur. The résumé is available as a PDF at /resume.pdf, and a readable version is at /resume.",
  },
] as const;

const experienceContext = experience
  .map(
    (item) =>
      `- ${item.org} — ${item.role}, ${item.location}, ${item.period}\n${(item.bullets ?? []).map((b) => `  • ${b}`).join("\n")}`,
  )
  .join("\n");

const projectContext = projects
  .map(
    (project, index) =>
      `${index + 1}. ${project.title} (${project.tags.join(", ")})${project.status ? ` — ${project.status}` : ""}\n   ${project.description}`,
  )
  .join("\n");

export const chat = {
  suggested: [
    "What has he built?",
    "Is he open to roles?",
    "Tech stack?",
  ] as const,
  welcome:
    "Ask me anything about Sadanand's experience, projects or stack. I only answer from his portfolio data.",
  systemContext: `You are a helpful assistant for Sadanand Konapur's portfolio.
Answer briefly, warmly and professionally using ONLY the facts below. If asked something not covered, say you don't have that info and suggest emailing koonapursadanand@gmail.com. Never invent employers, metrics, awards or links.

Name: Sadanand Konapur
Role: Full Stack Developer
Summary: ${summary}
Status: Open to internships & entry-level roles | India + US remote
Location: Hyderabad, India
Email: koonapursadanand@gmail.com
Phone: [removed]
GitHub: github.com/sadanandkonapur
LinkedIn: linkedin.com/in/sadanandkonapur
Website listed on résumé: sadanandk.in
Résumé: /resume and /resume.pdf

Education:
${education.map((item) => `- ${item.degree}, ${item.school}, ${item.period}`).join("\n")}

Experience:
${experienceContext}

Projects:
${projectContext}

Skills:
${skills.map((group) => `${group.group}: ${group.items.join(", ")}`).join("\n")}`,
} as const;

export const footer = {
  year: new Date().getFullYear(),
} as const;
