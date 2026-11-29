export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  role: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    code: "SYS-01",
    title: "Programming",
    role: "Core languages for systems, DSA, and full-stack logic",
    items: ["C", "C++", "JavaScript", "Python", "SQL"],
  },
  {
    id: "frontend",
    code: "UI-02",
    title: "Frontend",
    role: "Responsive interfaces, state management, and styling",
    items: ["React", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  },
  {
    id: "backend",
    code: "API-03",
    title: "Backend",
    role: "RESTful services, real-time sockets, and auth middleware",
    items: [
      "Node.js",
      "Express.js",
      "Socket.io",
      "REST APIs",
      "JWT",
      "Passport.js",
    ],
  },
  {
    id: "database",
    code: "DATA-04",
    title: "Database",
    role: "Document schemas, indexing, and relational persistence",
    items: ["MongoDB", "MongoDB Atlas", "Mongoose", "MySQL"],
  },
  {
    id: "cloud",
    code: "CLD-05",
    title: "Cloud",
    role: "Compute, object storage, managed hosting, and media CDNs",
    items: ["AWS EC2", "AWS S3", "AWS Amplify", "Cloudinary"],
  },
  {
    id: "devops",
    code: "OPS-06",
    title: "DevOps",
    role: "Containerization, reverse proxies, and CI/CD pipelines",
    items: [
      "Docker",
      "Nginx",
      "PM2",
      "Railway",
      "Render",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    id: "ai",
    code: "AI-07",
    title: "AI",
    role: "LLM API integration and structured prompt orchestration",
    items: ["NVIDIA NIM API", "OpenAI API", "Prompt Engineering"],
  },
  {
    id: "tools",
    code: "DEV-08",
    title: "Tools",
    role: "Version control, build tooling, mapping, and workspace",
    items: ["Git", "Vite", "VS Code", "Mapbox SDK"],
  },
];
