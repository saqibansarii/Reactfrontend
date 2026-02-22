export const DATA = {
  name: "John Doe",
  role: "Full-Stack Developer",
  tagline: "I build fast, modern, and scalable web applications.",
  bio1:
    "I'm a full-stack developer with 4+ years of experience crafting web applications from idea to deployment. I care deeply about performance, clean code, and intuitive user experiences.",
  bio2:
    "I work with modern technologies across the entire stack — from pixel-perfect React frontends to robust Node.js backends and cloud infrastructure on AWS.",
  email: "john@example.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",

  stats: [
    { value: "4+",   label: "Years Experience" },
    { value: "30+",  label: "Projects Built" },
    { value: "15",   label: "Happy Clients" },
    { value: "99%",  label: "Uptime Maintained" },
  ],

  skills: [
    { name: "React",        level: 92 },
    { name: "TypeScript",   level: 87 },
    { name: "Node.js",      level: 83 },
    { name: "Tailwind CSS", level: 95 },
    { name: "PostgreSQL",   level: 76 },
    { name: "MongoDB",      level: 78 },
    { name: "AWS",          level: 72 },
    { name: "Docker",       level: 68 },
  ],

  techStack: [
    "React", "Next.js", "TypeScript", "JavaScript",
    "Node.js", "Express", "PostgreSQL", "MongoDB",
    "Tailwind CSS", "Git", "Docker", "AWS",
    "REST APIs", "GraphQL", "Figma",
  ],

  projects: [
    {
      title: "ShopEasy",
      desc: "Full-featured e-commerce platform with cart, Stripe payments, and admin dashboard. Handles 5k+ daily transactions.",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      accent: "#00d4ff",
      year: "2024",
    },
    {
      title: "TaskFlow",
      desc: "Project management tool with drag & drop boards, real-time team collaboration, and Slack integration.",
      tags: ["React", "Firebase", "Tailwind CSS"],
      accent: "#7c3aed",
      year: "2024",
    },
    {
      title: "Geodash",
      desc: "Geospatial analytics dashboard visualizing millions of data points at smooth 60fps using WebGL.",
      tags: ["React", "MapboxGL", "D3.js", "Python"],
      accent: "#10b981",
      year: "2023",
    },
    {
      title: "VaultPay",
      desc: "Fintech micro-payment app processing $2M+ monthly. PCI-compliant with real-time fraud detection.",
      tags: ["Next.js", "Stripe", "PostgreSQL", "AWS"],
      accent: "#f59e0b",
      year: "2023",
    },
    {
      title: "ChatApp",
      desc: "Real-time messaging platform with rooms, file sharing, emoji reactions, and online presence.",
      tags: ["React", "Socket.io", "Express", "Redis"],
      accent: "#ef4444",
      year: "2023",
    },
    {
      title: "BlogCMS",
      desc: "Headless CMS with markdown editor, SEO tools, image CDN, and a public API for any frontend.",
      tags: ["Next.js", "PostgreSQL", "AWS S3"],
      accent: "#ec4899",
      year: "2022",
    },
  ],
};
