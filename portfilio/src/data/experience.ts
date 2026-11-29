export interface ExperienceEntry {
  id: string;
  code: string;
  kind: "Internship" | "Open Source & Independent" | "Education";
  title: string;
  organization: string;
  location: string;
  period: string;
  badge?: string;
  summary: string;
  highlights: string[];
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "maincrafts-technology",
    code: "EXP-01",
    kind: "Internship",
    title: "Full Stack Developer Intern",
    organization: "Maincrafts Technology",
    location: "Remote",
    period: "2026",
    summary:
      "Engineered backend services, secure API authorization, and containerized deployment workflows.",
    highlights: [
      "REST API development using Node.js and Express.js.",
      "Implemented JWT authentication and Role-Based Access Control (RBAC).",
      "Enforced request payload integrity with Joi validation schemas.",
      "Optimized MongoDB queries and schema indexing.",
      "Dockerized backend services for cloud deployment.",
    ],
  },
  {
    id: "independent-engineering",
    code: "EXP-02",
    kind: "Open Source & Independent",
    title: "Full Stack & Systems Engineer",
    organization: "GitHub / Independent Projects",
    location: "Remote",
    period: "2024 – Present",
    summary:
      "Architected and shipped full-stack MERN applications, AWS AI pipelines, Docker/Redis labs, and C++ systems projects.",
    highlights: [
      "Shipped production web platforms including AmbuRoute, ApplyHub, E-Waste Passport, S.S. Global Public School, and InterviewCoach AI.",
      "Explored systems engineering primitives with a C++17 epoll Key-Value Store (WAL + LRU) and Dockerized Redis/BullMQ labs.",
      "Published an explainable technical architecture decision engine and AWS Builder article (TechTradeoffs).",
    ],
  },
  {
    id: "gec-lakhisarai",
    code: "EDU-03",
    kind: "Education",
    title: "B.Tech Computer Science & Engineering",
    organization: "Government Engineering College, Lakhisarai",
    location: "Bihar, India",
    period: "2023 – 2027",
    badge: "CGPA: 8.2/10",
    summary:
      "Undergraduate engineering degree grounded in algorithms, operating systems, databases, and software architecture.",
    highlights: [
      "Core coursework: Data Structures & Algorithms, Database Management Systems (DBMS), Operating Systems, Computer Networks, and Object-Oriented Programming.",
    ],
  },
];
