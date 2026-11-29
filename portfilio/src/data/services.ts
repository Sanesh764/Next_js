export interface ServiceOffering {
  id: string;
  index: string;
  title: string;
  inquiryLabel: string;
  audience: string;
  summary: string;
  problemSolved: string;
  deliverables: string[];
  proofTitle: string;
  proofSlug: string;
}

export const serviceOfferings: ServiceOffering[] = [
  {
    id: "business-educational-websites",
    index: "01",
    title: "Business & Educational Websites",
    inquiryLabel: "Business / Educational Website",
    audience: "For schools, colleges, coaching institutes and businesses",
    summary:
      "Professional, mobile-friendly websites paired with an easy-to-use content management system so your staff can publish updates independently.",
    problemSolved:
      "Replaces outdated pages and eliminates waiting on a developer for everyday notices, events, or website edits.",
    deliverables: [
      "Professional business or school website",
      "Mobile-friendly interface",
      "Content management & website administration",
      "SEO fundamentals for strong search visibility",
    ],
    proofTitle: "S.S. Global Public School",
    proofSlug: "ss-global-public-school",
  },
  {
    id: "full-stack-web-applications",
    index: "02",
    title: "Full-Stack Web Applications",
    inquiryLabel: "Full-Stack Web Application",
    audience: "For startups, founders and growing businesses",
    summary:
      "Custom web applications built from frontend to database, complete with user accounts, role permissions, and administrative dashboards.",
    problemSolved:
      "Replaces scattered spreadsheets and manual tracking with one custom system tailored to how your team works.",
    deliverables: [
      "Frontend and backend development",
      "User authentication & role management",
      "Database integration",
      "Custom admin dashboards",
    ],
    proofTitle: "AmbuRoute & E-Waste Passport",
    proofSlug: "amburoute",
  },
  {
    id: "backend-api-development",
    index: "03",
    title: "Backend & API Development",
    inquiryLabel: "Backend & API Development",
    audience: "For agencies, product teams and founders",
    summary:
      "Reliable REST APIs, clean database architecture, and secure authentication layers built to power web and mobile products.",
    problemSolved:
      "Resolves slow queries, insecure endpoints, and missing connections to third-party services.",
    deliverables: [
      "REST APIs & backend business logic",
      "Secure authentication & access control",
      "Database architecture & optimization",
      "Third-party service integrations",
    ],
    proofTitle: "E-Waste Passport",
    proofSlug: "e-waste-passport",
  },
  {
    id: "ai-integration-automation",
    index: "04",
    title: "AI Integration & Automation",
    inquiryLabel: "AI Integration & Automation",
    audience: "For SaaS products, EdTech, HRTech and service teams",
    summary:
      "Practical AI features—such as chatbots, document screening, and LLM-powered workflows—integrated cleanly into your application.",
    problemSolved:
      "Reduces repetitive manual review and helps users get faster answers from your existing data and documents.",
    deliverables: [
      "Chatbot & LLM API integration",
      "AI-assisted document processing",
      "Multi-provider AI fallback reliability",
      "Intelligent application workflows",
    ],
    proofTitle: "ApplyHub & InterviewCoach AI",
    proofSlug: "applyhub",
  },
];
