export interface VerifiedCertificate {
  id: string;
  title: string;
  org: string;
  date: string;
  category: "Course Completion" | "Job Simulation" | "Participation";
  imageUrl: string;
  credentialId?: string;
  verifyUrl?: string;
}

/**
 * Selected verified credentials backed by inspected image assets in `public/certificates/`.
 * Clearly labeled by credential type (Course Completion, Job Simulation, Participation).
 */
export const verifiedCertificates: VerifiedCertificate[] = [
  {
    id: "openai-applied-ai-foundations",
    title: "Applied AI Foundations",
    org: "OpenAI Academy",
    date: "June 19, 2026",
    category: "Course Completion",
    imageUrl: "/certificates/openai-applied-ai-foundations.png",
    credentialId: "csja1f8bju",
  },
  {
    id: "openai-ai-foundations",
    title: "AI Foundations",
    org: "OpenAI Academy",
    date: "June 18, 2026",
    category: "Course Completion",
    imageUrl: "/certificates/openai-ai-foundations.png",
    credentialId: "hbwp81wv1p",
    verifyUrl: "https://academy.openai.com/public/certificate/hbwp81wv1p",
  },
  {
    id: "aws-solutions-architecture-sim",
    title: "Solutions Architecture Job Simulation",
    org: "AWS (via Forage)",
    date: "January 7, 2026",
    category: "Job Simulation",
    imageUrl: "/certificates/aws-solutions-architecture-sim.jpeg",
    credentialId: "LSf9JXry8SMJZN98B",
  },
  {
    id: "wells-fargo-swe-sim",
    title: "Software Engineering Job Simulation",
    org: "Wells Fargo (via Forage)",
    date: "June 12, 2026",
    category: "Job Simulation",
    imageUrl: "/certificates/wells-fargo-swe-sim.jpeg",
    credentialId: "DRL7XFjRBkcqSgTiB",
  },
  {
    id: "iiit-bhagalpur-codestorm-26",
    title: "CodeStorm | Enyugma'26",
    org: "IIIT Bhagalpur (via Unstop)",
    date: "2026",
    category: "Participation",
    imageUrl: "/certificates/iiit-bhagalpur-codestorm-26.jpeg",
  },
  {
    id: "deloitte-data-analytics-sim",
    title: "Data Analytics Job Simulation",
    org: "Deloitte (via Forage)",
    date: "June 12, 2026",
    category: "Job Simulation",
    imageUrl: "/certificates/deloitte-data-analytics-sim.jpeg",
    credentialId: "RmEnX6vbjHR4EBHbt",
  },
];
