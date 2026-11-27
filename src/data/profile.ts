// Single source of truth for all portfolio content
// (from the old PortfolioSha site and FardousNayeemResume.pdf).
import type { StaticImageData } from "next/image";
import scholarsHubImg from "@/assets/projects/scholarshub.webp";
import umateImg from "@/assets/projects/umate.webp";
import invenManImg from "@/assets/projects/invenman.webp";
import aniflixImg from "@/assets/projects/aniflix.webp";
import bloodAidImg from "@/assets/projects/bloodaid.webp";
import anonChatImg from "@/assets/projects/anonchat.webp";
import cosaImg from "@/assets/projects/cosa.webp";
import gariMdImg from "@/assets/projects/garimd.webp";
import skyPulseImg from "@/assets/projects/sky-pulse.webp";
import aniTasteImg from "@/assets/projects/anitaste.webp";
import clearWayImg from "@/assets/projects/clearway.webp";
import floodFundImg from "@/assets/projects/floodfund.webp";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://fardous-nayeem.vercel.app"
).replace(/\/$/, "");

export const profile = {
  name: "Fardous Nayeem",
  displayName: "FARDOUS NAYEEM",
  firstName: "Fardous",
  // What the chatbot calls him in replies.
  shortName: "Nayeem",
  aliases: ["Fardous", "FardousNayeem", "Fardous Nayeem", "নায়িম", "নাঈম", "ফারদৌস"],
  initials: "FN",
  jobTitle: "Backend Developer",
  tagline: "Backend developer building secure, scalable and reliable software.",
  location: "Dhaka, Bangladesh",
  email: "fardousnayeem35@gmail.com",
  github: "https://github.com/FardousNayeem",
  githubUser: "FardousNayeem",
  linkedin: "https://www.linkedin.com/in/fardous-nayeem/",
  facebook: "https://www.facebook.com/Fardous0Nayeem/",
  reddit: "https://www.reddit.com/user/xXx_Irrelevant_xXx/",
  resumePdf: "/Fardous_Nayeem_Resume.pdf",
  resumeFileName: "Fardous_Nayeem_Resume.pdf",
  description:
    "Fardous Nayeem is a Backend Developer and Computer Science graduate from BRAC University in Dhaka, building secure, scalable systems with Django, Spring Boot, Flutter, React and PostgreSQL.",
  interests: [
    "Full Stack Development",
    "Android Development",
    "Cyber Security",
    "Machine Learning",
  ],
  schools: ["BRAC University", "Rajarbagh Police Line Uchcha Madyamic Bidyalaya"],
  keywords: [
    "Fardous Nayeem",
    "FardousNayeem",
    "Backend Developer",
    "Software Developer",
    "BRAC University",
    "Computer Science graduate",
    "Dhaka",
    "Bangladesh",
    "Django",
    "Spring Boot",
    "Flutter",
    "React",
    "PostgreSQL",
    "Firebase",
    "Portfolio",
  ],
  knowsAbout: [
    "Java", "Python", "JavaScript", "TypeScript", "Dart", "Flutter", "Spring Boot",
    "Django", "Flask", "Express", "Next.js", "React", "PostgreSQL", "SQLite", "MySQL",
    "Firebase", "MongoDB", "Redis", "Docker", "Hugging Face", "LangChain", "PyTorch",
    "Scikit-learn", "REST APIs", "Retrieval-augmented generation",
  ],
};

export const hobbies = [
  { label: "Playing Games", emoji: "🎮" },
  { label: "Reading Historical Fictions", emoji: "📚" },
  { label: "Exploring Tech", emoji: "👨‍💻" },
  { label: "Travelling", emoji: "🌍" },
];

// Grouped as on the resume; used by the chatbot's knowledge file.
export const skillGroups = [
  { group: "Programming Languages", items: ["Java", "Python", "JavaScript", "TypeScript", "Dart", "PHP"] },
  { group: "Frameworks", items: ["Flutter", "Spring Boot", "Django", "Flask", "Express", "Next.js", "React", "Node.js", "Bootstrap", "TailwindCSS", "MaterialUI"] },
  { group: "Databases", items: ["PostgreSQL", "SQLite", "MySQL", "Firebase", "MongoDB", "Redis"] },
  { group: "AI & Data Tools", items: ["Hugging Face", "LangChain", "PyTorch", "Scikit-learn", "Pandas", "Matplotlib", "Power BI"] },
  { group: "Tools", items: ["Git", "Docker", "LM Studio", "Postman", "Linux", "Virtual Machines", "Arduino"] },
  { group: "Development Environment", items: ["EndeavourOS", "Firefox", "VSCodium", "Claude Code", "Codex"] },
];

export type TimelineItem = {
  title: string;
  org: string;
  period: string;
  place?: string;
  detail?: string;
  points?: string[];
};

export const experience: TimelineItem[] = [
  {
    title: "Back End Developer",
    org: "RenderLab",
    period: "June 2025 – Present",
    place: "Dhaka, Bangladesh",
    points: [
      "Built and maintained RESTful APIs with Django and Spring Boot, covering user management, authentication, Nginx-based load balancing, payment integration and core product features.",
      "Designed and refined relational schemas in PostgreSQL with indexing, query optimization and efficient data modeling, and used Firebase for storage and real-time features such as chat and live updates.",
      "Built secure backend systems with authentication, RBAC, session management and rate limiting, and integrated ML-driven features, including retrieval-augmented generation (RAG), into production services.",
      "Collaborated with UI/UX and QA teams to keep the development workflow smooth.",
    ],
  },
  {
    title: "Research & Documentation",
    org: "Mongol Tori",
    period: "Oct 2022 – Dec 2023",
    place: "Dhaka, Bangladesh",
    points: [
      "Produced and documented research for the main rover.",
      "Collected and analyzed performance data from rover sensors to improve autonomous navigation.",
      "Maintained versioned datasets and documented insights for the research team.",
    ],
  },
];

export const education: TimelineItem[] = [
  {
    title: "B.Sc. in Computer Science",
    org: "BRAC University",
    period: "Jun 2021 – Jan 2026",
  },
  {
    title: "Higher Secondary Certificate",
    org: "Rajarbagh Police Line Uchcha Madyamic Bidyalaya",
    period: "Jul 2018 – Dec 2020",
    detail: "GPA: 5.00 / 5.00",
  },
];

export type Project = {
  title: string;
  description: string;
  repo: string;
  tags: string[];
  image: StaticImageData;
  demoLink?: string;
};

export const projects: Project[] = [
  {
    title: "GariMD",
    description:
      "Online appointment system for a car workshop where clients pick a mechanic and book a slot and admins manage the schedule. Rebuilt from a PHP/MySQL original with Django, Next.js and PostgreSQL, with a cleaner architecture, UI and UX.",
    repo: "GariMD",
    tags: ["Django", "Next.js", "PostgreSQL"],
    image: gariMdImg,
  },
  {
    title: "Sky-Pulse",
    description:
      "Real-time spike detection on posts from the Bluesky firehose: finds what people suddenly started talking about, groups related posts into stories and scores how long each story is likely to hold.",
    repo: "Sky-Pulse",
    tags: ["Python", "Streaming", "Data Pipeline"],
    image: skyPulseImg,
  },
  {
    title: "AniTaste",
    description:
      "Anime recommendation site powered by a machine learning model trained on the community recommendation graph.",
    repo: "AniTaste",
    tags: ["Python", "Machine Learning"],
    image: aniTasteImg,
  },
  {
    title: "ClearWay",
    description:
      "Tells you when it is safe to go outside, combining live air-quality station readings with a bias-corrected 24-hour forecast, guidance on the cleanest hours ahead and a daily scorecard that tracks forecast accuracy.",
    repo: "ClearWay",
    tags: ["Python", "Forecasting"],
    image: clearWayImg,
  },
  {
    title: "FloodFund",
    description:
      "Routes flood-relief donations on Ethereum directly to zonal fundraisers in a single transaction, with no custody and no leftover balances: every path that could strand ether reverts.",
    repo: "FloodFund",
    tags: ["Ethereum", "Solidity"],
    image: floodFundImg,
  },
  {
    title: "ScholarsHub",
    description:
      "Full-stack academic portal using React, Spring Boot and PostgreSQL, with secure auth, role-based pages, basic ML-backed features, PDF uploads, and a chat that answers from stored documents.",
    repo: "ScholarsHub",
    tags: ["React", "Spring Boot", "PostgreSQL"],
    image: scholarsHubImg,
    demoLink: "https://drive.google.com/file/d/1gm-bpuC18xEBIVqlYitJoTb7ZRKsKvxV/view?usp=sharing",
  },
  {
    title: "UMate",
    description:
      "Cross-platform study companion built in Flutter and Firebase, offering friend lists, realtime chat, synced notes and simple schedule planning across mobile and desktop.",
    repo: "UMate",
    tags: ["Flutter", "Firebase"],
    image: umateImg,
    demoLink: "https://github.com/FardousNayeem/UMate/releases",
  },
  {
    title: "InvenMan",
    description:
      "Local-first inventory and sales manager built with Flutter and SQLite: stock tracking, direct and installment sales, customer and warranty records, profit calculation and backup/restore on Android, Windows and Linux.",
    repo: "InvenMan",
    tags: ["Flutter", "SQLite"],
    image: invenManImg,
  },
  {
    title: "AniFlix",
    description:
      "Full-stack anime streaming site built with Django and JavaScript, with Google login, profiles, bookmarks, genre pages, event registration, and a merchandise shop with cart, orders and SSLCommerz payments.",
    repo: "AniFlix",
    tags: ["Django", "JavaScript"],
    image: aniflixImg,
  },
  {
    title: "BloodAid",
    description:
      "Flask-based web app for managing blood donation posts and donor lists, with profile pages, campaign views, and encrypted storage of sensitive user data in SQLite.",
    repo: "BloodAid",
    tags: ["Flask", "SQLite"],
    image: bloodAidImg,
    demoLink: "https://bloodaid-2wfk.onrender.com/",
  },
  {
    title: "AnonChat",
    description:
      "Secure chat app built with React and Firebase with anonymous accounts, realtime messaging, and end-to-end encrypted conversations in the browser.",
    repo: "AnonChat",
    tags: ["React", "Firebase", "E2EE"],
    image: anonChatImg,
    demoLink: "https://anon-chat-green.vercel.app",
  },
  {
    title: "COSA",
    description:
      "COSA is a winget wrapper that installs open source apps for various functions on Windows 10 and Windows 11 PCs.",
    repo: "COSA",
    tags: ["Windows", "winget"],
    image: cosaImg,
  },
];

export const repoUrl = (repo: string) => `${profile.github}/${repo}`;

export const navSections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
] as const;
