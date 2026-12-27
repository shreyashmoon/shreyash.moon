export const profile = {
  name: "Shreyash Moon",
  degree: "B.Tech in Computer Science and Engineering",
  email: "shreyashmoon17@gmail.com",
  // Opens Gmail compose in the browser with the receiver pre-filled,
  // instead of relying on a local mail app via mailto:.
  emailComposeUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&to=shreyashmoon17@gmail.com",
  linkedin: "https://www.linkedin.com/in/shreyash-moon-14b3ab2b4/",
  github: "https://github.com/shreyashmoon",
  resume: "/Shreyash_Resume.pdf",
  drive:
    "https://drive.google.com/drive/folders/1KUvGs_gcse-HWg71BEUrKhyf2QVL-2JI?usp=sharing",
};

export const navItems = [
  { label: "About me", href: "#about" },
  { label: "Leadership experience", href: "#leadership" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact me", href: "#contact" },
];

export const leadership = [
  {
    role: "Technical Lead",
    org: "Adhyaaya — College Tech Fest",
    period: "Nov 2024 – Feb 2025",
    points: [
      "Led the technical side of the fest's promotional design and media output.",
      "Created promotional materials — posters, banners and event creatives — used across campus and online.",
      "Produced social media content including posts, stories and reels to build reach for the fest.",
    ],
  },
  {
    role: "Technical Co-lead",
    org: "Computer Science Student Association",
    period: "Jan 2025 – May 2025",
    points: [
      "Co-led technical and creative work for the branch's student association.",
      "Designed and published social media content — posts, stories and reels — for association events and announcements.",
    ],
  },
];

export type Skill = { name: string; mark: string; color: string };
export type SkillGroup = { title: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: [
      { name: "C", mark: "C", color: "#5c8dbc" },
      { name: "C++", mark: "C++", color: "#659ad2" },
      { name: "Python", mark: "Py", color: "#ffd343" },
      { name: "HTML", mark: "</>", color: "#e34f26" },
      { name: "CSS", mark: "#", color: "#38bdf8" },
      { name: "JavaScript", mark: "JS", color: "#f7df1e" },
      { name: "TypeScript", mark: "TS", color: "#3178c6" },
      { name: "SQL / MySQL", mark: "DB", color: "#f29111" },
    ],
  },
  {
    title: "Frameworks",
    skills: [
      { name: "React", mark: "Re", color: "#61dafb" },
      { name: "Node.js", mark: "No", color: "#8cc84b" },
      { name: "Next.js", mark: "N", color: "#e5e7eb" },
    ],
  },
  {
    title: "ML Libraries",
    skills: [
      { name: "Pandas", mark: "Pd", color: "#e70488" },
      { name: "NumPy", mark: "Np", color: "#4dabcf" },
      { name: "Matplotlib", mark: "Mp", color: "#11557c" },
      { name: "PyTorch", mark: "Pt", color: "#ee4c2c" },
      { name: "OpenCV", mark: "Cv", color: "#5c3ee8" },
      { name: "scikit-learn", mark: "Sk", color: "#f7931e" },
      { name: "TensorFlow", mark: "Tf", color: "#ff6f00" },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Supabase", mark: "Sb", color: "#3ecf8e" },
      { name: "REST APIs", mark: "API", color: "#22d3ee" },
      { name: "FastAPI", mark: "Fa", color: "#009688" },
      { name: "Postman", mark: "Pm", color: "#ff6c37" },
    ],
  },
  {
    title: "AI Agents",
    skills: [
      { name: "Claude", mark: "Cl", color: "#d97757" },
      { name: "Antigravity", mark: "Ag", color: "#a78bfa" },
      { name: "Cursor", mark: "Cu", color: "#e5e7eb" },
    ],
  },
];

export type Project = {
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  tryUrl: string;
  githubUrl: string;
};

export const projects: Project[] = [
  {
    name: "SecureHer",
    tagline: "Women's safety, one tap away",
    description:
      "A mobile-first women's-safety web app with an instant SOS, live-location sharing, emergency contacts, evidence recording and a fake incoming call — help, without the fumbling.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    tryUrl: "https://e3akdakl7q2zuspd.vercel.app/",
    githubUrl: "https://github.com/shreyashmoon/SecureHer",
  },
  {
    name: "SkillWeaver",
    tagline: "Portfolios, woven together",
    description:
      "A full-stack portfolio builder with authentication, templates, live preview and device file management, so professionals can showcase work without touching code.",
    tech: ["React", "TypeScript", "Node.js", "Express", "Supabase"],
    tryUrl: "https://skill-weaver.vercel.app/",
    githubUrl: "https://github.com/shreyashmoon/Skill-weaver",
  },
  {
    name: "Quick Side Chat",
    tagline: "Side questions, zero tab chaos",
    description:
      "A lightweight Chrome extension that opens a small, temporary ChatGPT popup over any page — ask the side doubt without derailing your main conversation or cluttering history.",
    tech: ["JavaScript", "Chrome Extensions API", "HTML", "CSS"],
    tryUrl: "https://github.com/shreyashmoon/Quick-side-chat",
    githubUrl: "https://github.com/shreyashmoon/Quick-side-chat",
  },
  {
    name: "D-Shield",
    tagline: "Diabetes risk, explained",
    description:
      "A diabetes-risk prediction app that pairs an ML model with SHAP explanations and performance metrics, so every prediction comes with its reasoning.",
    tech: ["Python", "scikit-learn", "FastAPI", "React"],
    tryUrl: "https://d-shield-diabetes-prediction.vercel.app/",
    githubUrl: "https://github.com/shreyashmoon/D-Shield-DiabetesPrediction",
  },
];

export const designWork = [
  {
    title: "FoodOHolics",
    category: "Event Poster",
    src: "/images/work/foodoholics.jpg",
    alt: "FoodOHolics event poster designed for Adhyaaya tech fest",
  },
  {
    title: "Born Psychos",
    category: "Event Poster",
    src: "/images/work/born-psychos.jpg",
    alt: "Born Psychos pirate-themed event poster for Adhyaaya tech fest",
  },
  {
    title: "Successful Grit",
    category: "Channel Banner",
    src: "/images/work/successful-grit.jpg",
    alt: "Successful Grit channel banner with purple and black branding",
  },
  {
    title: "Adhyaaya '25 — IoT",
    category: "Booklet Cover",
    src: "/images/work/adhyaaya-booklet.jpg",
    alt: "Adhyaaya 2025 booklet cover on the revolution of IoT",
  },
];

export const designTools = [
  {
    name: "Canva",
    logo: "/images/tools/canva.png",
    mark: "C",
    level: 5,
    blurb: "Fast, polished social creatives, posters and promotional material.",
    gradient: "from-[#00c4cc] to-[#7d2ae8]",
  },
  {
    name: "Figma",
    logo: "/images/tools/figma.png",
    mark: "F",
    level: 3.5,
    blurb: "Layouts, UI mockups and design systems before anything is built.",
    gradient: "from-[#f24e1e] via-[#a259ff] to-[#1abcfe]",
  },
  {
    name: "Adobe Photoshop",
    logo: "/images/tools/photoshop.png",
    mark: "Ps",
    level: 5,
    blurb: "Detailed poster work, photo treatment and print-ready artwork.",
    gradient: "from-[#001e36] to-[#31a8ff]",
  },
];
