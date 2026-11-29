export type ProjectTier = "flagship" | "other";

export interface ScreenshotSlot {
  filename: string;
  label: string;
  dimensions: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  tier: ProjectTier;
  title: string;
  repoName: string;
  subtitle: string;
  category: string;
  status: string;
  clientContext?: string;
  intendedUsers: string;
  personalImplementation: string;
  image?: string;
  screenshotPlaceholder: string;
  screenshotSlots?: ScreenshotSlot[];
  problem: string;
  solution: string;
  architecture: string;
  decisions: string[];
  features: string[];
  stack: string[];
  challenges: string;
  outcomes: string[];
  deployment: string;
  liveUrl?: string;
  repoUrl: string;
}

export const projects: ProjectItem[] = [
  {
    slug: "ss-global-public-school",
    index: "01",
    tier: "flagship",
    title: "S.S. Global Public School",
    repoName: "ss_globle_public_school",
    subtitle:
      "Official school website, administrative dashboard, and educational CMS for a CBSE-affiliated English-medium school.",
    category: "Educational Website & CMS",
    status: "In Real-World Operation",
    clientContext: "CBSE-Affiliated · 3,000+ Enrolled Students",
    intendedUsers:
      "School administrators and staff manage notices, events, and records through the admin dashboard; parents, students, and prospective families use the public website.",
    personalImplementation:
      "Designed and built the complete website, administrative dashboard, Express REST API, MongoDB Atlas database, Cloudinary media uploads, security middleware, and on-page SEO.",
    screenshotPlaceholder:
      "Screenshots of the S.S. Global Public School public portal and admin dashboard.",
    image: "/school.png",
    screenshotSlots: [
      {
        filename: "/school.png",
        label: "Public School Website",
        dimensions: "1440×900",
      },
      {
        filename: "/school_dashboard.png",
        label: "Administrative Dashboard",
        dimensions: "1440×900",
      },
      {
        filename: "/school-phone-view.png",
        label: "Mobile View",
        dimensions: "390×844",
      },
    ],
    problem:
      "S.S. Global Public School, a CBSE-affiliated English-medium institution with more than 3,000 enrolled students, needed a clear public website and an internal system to replace manual notice sharing and scattered records.",
    solution:
      "Built a responsive school website paired with an administrative dashboard and educational CMS so school staff can publish notices, manage events and galleries, and update academic content without developer help.",
    architecture:
      "React 18 and Tailwind CSS frontend connected to a Node.js and Express REST API, MongoDB Atlas database, Cloudinary media delivery, and Docker Compose setup.",
    decisions: [
      "Separated the public school website from the protected administrative dashboard using role-based access control and dual-method login.",
      "Built a staff-friendly CMS so administrators—not the 3,000+ students—manage notices, galleries, and academic pages directly.",
      "Implemented on-page SEO fundamentals and clean page structure to support strong search visibility.",
    ],
    features: [
      "Public CBSE school website with on-page SEO",
      "Administrative dashboard for school staff",
      "Student, teacher, and staff directory management",
      "Dynamic noticeboard, events, and photo gallery",
      "Academic syllabus and content management",
      "Security middleware (rate limiting, Helmet, input validation)",
    ],
    stack: [
      "React 18",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Cloudinary",
      "JWT RBAC",
      "Docker",
    ],
    challenges:
      "Keeping administrative tools strictly protected while ensuring public pages and school media load quickly for parents on mobile networks.",
    outcomes: [
      "Used in real-world operations by S.S. Global Public School.",
      "Supports an institution with more than 3,000 enrolled students through a dedicated staff admin dashboard.",
      "Achieved strong search visibility following on-page SEO optimization.",
    ],
    deployment: "Vercel · MongoDB Atlas · Cloudinary",
    liveUrl: "https://ss-globle-public-school.vercel.app/",
    repoUrl: "https://github.com/Sanesh764/ss_globle_public_school",
  },
  {
    slug: "amburoute",
    index: "02",
    tier: "flagship",
    title: "AmbuRoute",
    repoName: "LifeLane",
    subtitle:
      "Emergency ambulance routing and real-time road awareness platform connecting drivers and nearby motorists.",
    category: "Real-Time Web Application",
    status: "Live Demo",
    intendedUsers:
      "Authorized ambulance drivers (route dispatch and nearby hospital lookup) and public motorists (live corridor alerts and road-condition updates).",
    personalImplementation:
      "Built the React 19 and Leaflet map interface, Express 5 REST and Socket.io backend, Google OAuth 2.0 login, Web Push notifications, and cloud deployment.",
    screenshotPlaceholder:
      "Screenshot of the AmbuRoute corridor map and dispatch interface.",
    image: "/amburoute.png",
    screenshotSlots: [
      {
        filename: "/amburoute.png",
        label: "Emergency Corridor & Map View",
        dimensions: "1440×900",
      },
    ],
    problem:
      "Ambulances lose valuable time in traffic when nearby drivers are unaware of approaching emergency routes and dispatchers lack a unified view of nearby trauma centers.",
    solution:
      "Created a dual-role web platform where ambulance drivers activate live routes and locate nearby trauma centers, while public users see active corridors and receive route alerts.",
    architecture:
      "React 19 and Leaflet frontend communicating over REST and Socket.io with a Node.js 20 and Express 5 backend, MongoDB Atlas, Google OAuth 2.0, Web Push (VAPID), and Docker.",
    decisions: [
      "Separated public user views from driver dispatch controls using role-based JWT permissions.",
      "Used OpenStreetMap Overpass queries to locate nearby trauma centers dynamically around a trip origin.",
      "Combined Socket.io live updates with Web Push notifications so corridor alerts reach users quickly.",
    ],
    features: [
      "Interactive live emergency corridor map",
      "Driver dispatch cockpit and trauma-center lookup",
      "Google OAuth 2.0 sign-in",
      "Real-time Socket.io updates and Web Push alerts",
    ],
    stack: [
      "React 19",
      "Leaflet Maps",
      "Node.js 20",
      "Express 5",
      "Socket.io",
      "MongoDB Atlas",
      "Google OAuth 2.0",
      "Docker",
    ],
    challenges:
      "Delivering low-latency live route updates to public map subscribers while keeping driver dispatch controls strictly isolated.",
    outcomes: [
      "Deployed as a working live application on AWS Amplify with Dockerized backend configuration.",
    ],
    deployment: "AWS Amplify · Render / Docker",
    liveUrl: "https://main.d37a0y0p7v19sh.amplifyapp.com/",
    repoUrl: "https://github.com/Sanesh764/LifeLane",
  },
  {
    slug: "applyhub",
    index: "03",
    tier: "flagship",
    title: "ApplyHub",
    repoName: "APPLYHUB",
    subtitle:
      "AI-powered job aggregator, ATS resume compatibility analyzer, and application tracker.",
    category: "AI-Enabled Web Application",
    status: "Live Application",
    intendedUsers:
      "Job seekers and students searching across multiple job boards and checking how well their resume matches a job description.",
    personalImplementation:
      "Built the React 19 and Recharts frontend, Express 5 API, parallel multi-provider job aggregation, PDF/DOCX resume parsing, and multi-LLM AI fallback routing.",
    screenshotPlaceholder:
      "Screenshot of the ApplyHub job feed and ATS compatibility view.",
    image: "/applyhub.png",
    screenshotSlots: [
      {
        filename: "/applyhub.png",
        label: "ApplyHub Job Search & ATS Workspace",
        dimensions: "1440×900",
      },
    ],
    problem:
      "Job seekers waste hours checking separate job boards and rarely get clear feedback on why their resume misses key role requirements.",
    solution:
      "Built a single workspace that gathers listings from 15+ job sources, scores resume compatibility against job descriptions, and tracks application progress.",
    architecture:
      "React 19, Vite 8, and Recharts frontend connected to Node.js 20, Express 5, and MongoDB, orchestrating AI analysis across NVIDIA NIM, DeepSeek V3, Google Gemini, and OpenAI.",
    decisions: [
      "Added a multi-provider AI fallback chain so resume analysis continues working even if one AI provider rate-limits.",
      "Implemented server-side PDF and DOCX resume parsing with pdf-parse and mammoth.",
      "Added rate limiting, Helmet security headers, and schema validation with Zod.",
    ],
    features: [
      "Job aggregation across 15+ sources",
      "PDF and DOCX resume parsing with ATS compatibility scoring",
      "Multi-provider AI fallback routing",
      "Application status tracker and analytics charts",
    ],
    stack: [
      "React 19",
      "Tailwind CSS",
      "Recharts",
      "Node.js 20",
      "Express 5",
      "MongoDB",
      "NVIDIA NIM",
      "Gemini",
      "OpenAI",
    ],
    challenges:
      "Standardizing inconsistent job listings from 15+ external sources and keeping AI feedback reliable across multiple LLM providers.",
    outcomes: [
      "Deployed live on AWS Amplify with multi-LLM orchestration.",
    ],
    deployment: "AWS Amplify · Node.js API",
    liveUrl: "https://main.ddzv29gajckkr.amplifyapp.com",
    repoUrl: "https://github.com/Sanesh764/APPLYHUB",
  },
  {
    slug: "e-waste-passport",
    index: "04",
    tier: "flagship",
    title: "E-Waste Passport",
    repoName: "Energy_recycle",
    subtitle:
      "Device lifecycle tracking platform following electronics from owner handoff to verified recycling.",
    category: "Cloud & Backend System",
    status: "Live Application",
    intendedUsers:
      "Device owners arranging responsible electronics disposal and recycling operators recording lifecycle outcomes.",
    personalImplementation:
      "Developed the React 18 interface, Express API, MongoDB Atlas models, Redis 7 caching, AWS S3 presigned uploads, AWS Bedrock integration, and 186 automated tests.",
    screenshotPlaceholder:
      "Screenshot of the E-Waste Passport device tracking interface.",
    image: "/E-recycle.png",
    screenshotSlots: [
      {
        filename: "/E-recycle.png",
        label: "E-Waste Passport Interface",
        dimensions: "1440×900",
      },
    ],
    problem:
      "Used electronics often lack transparent tracking from the moment an owner hands off a device to its final recycling or refurbishment outcome.",
    solution:
      "Created a digital passport for each device so handoffs, inspection stages, and final recycling outcomes are recorded in one traceable workflow.",
    architecture:
      "React 18 and Vite frontend backed by Node.js 20, Express, MongoDB Atlas, Redis 7 caching, AWS S3 presigned uploads, AWS Bedrock, Docker, and Kubernetes configs.",
    decisions: [
      "Added Redis 7 caching to keep frequent device passport lookups fast.",
      "Used AWS S3 presigned URLs so device photos upload directly and securely to cloud storage.",
      "Backed core workflows with 186 automated tests in the repository.",
    ],
    features: [
      "Unique digital lifecycle passport per device",
      "Redis 7 caching for fast status checks",
      "Secure AWS S3 presigned media uploads",
      "Dockerized backend with Kubernetes configuration",
    ],
    stack: [
      "React 18",
      "Node.js 20",
      "Express.js",
      "MongoDB Atlas",
      "Redis 7",
      "AWS S3",
      "AWS Bedrock",
      "Docker",
    ],
    challenges:
      "Keeping cached Redis passport records synchronized with MongoDB writes across multi-step recycling handoffs.",
    outcomes: [
      "186 automated tests passing in the repository; deployed live on AWS Amplify and Vercel.",
    ],
    deployment: "AWS Amplify / Vercel · Docker",
    liveUrl: "https://main.d298fn45tbafnm.amplifyapp.com/",
    repoUrl: "https://github.com/Sanesh764/Energy_recycle",
  },
  {
    slug: "interviewcoach-ai",
    index: "05",
    tier: "flagship",
    title: "InterviewCoach AI",
    repoName: "interviewCoach",
    subtitle:
      "Voice-enabled mock interview platform grounded in the candidate's resume and target job description.",
    category: "AI & Cloud Application",
    status: "Live Application",
    intendedUsers:
      "Students, fresh graduates, and job applicants practicing spoken technical and behavioral interviews.",
    personalImplementation:
      "Built the React 19 interface, Express backend, MongoDB Atlas persistence, resume/JD parser, and AWS integration (Bedrock, S3, Transcribe, and Polly).",
    screenshotPlaceholder:
      "Screenshot of the InterviewCoach AI mock interview interface.",
    image: "/interview-coach.png",
    screenshotSlots: [
      {
        filename: "/interview-coach.png",
        label: "InterviewCoach AI Workspace",
        dimensions: "1440×900",
      },
    ],
    problem:
      "Generic interview question lists do not reflect a candidate's actual resume or let them practice answering out loud under realistic follow-up questions.",
    solution:
      "Built an adaptive interview platform that reads the candidate's resume and job description, records spoken answers, transcribes them, and provides structured AI feedback.",
    architecture:
      "React 19 and Vite 8 frontend with Express and MongoDB Atlas coordinating Amazon Bedrock Runtime v3, private AWS S3 storage, AWS Transcribe, and AWS Polly.",
    decisions: [
      "Built a multi-model Bedrock fallback router so interview sessions remain reliable under model throttling.",
      "Stored recorded audio in private AWS S3 buckets accessed via presigned URLs.",
      "Grounded follow-up questions directly in parsed resume and job description content.",
    ],
    features: [
      "Resume and job description context grounding (PDF/DOCX)",
      "Spoken answer recording with AWS Transcribe & Polly",
      "Adaptive follow-up questions and answer evaluation",
    ],
    stack: [
      "React 19",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "AWS Bedrock",
      "AWS S3",
      "AWS Transcribe",
      "AWS Polly",
    ],
    challenges:
      "Coordinating audio upload, speech-to-text transcription, AI evaluation, and voice playback with minimal waiting time.",
    outcomes: [
      "Deployed live on AWS Amplify integrated with AWS AI and storage services.",
    ],
    deployment: "AWS Amplify · AWS (ap-south-1)",
    liveUrl: "https://main.dtbg5crek6pby.amplifyapp.com/",
    repoUrl: "https://github.com/Sanesh764/interviewCoach",
  },
  // Secondary Engineering Proof
  {
    slug: "thread-safe-kv-store",
    index: "06",
    tier: "other",
    title: "Thread-Safe Persistent KV Store",
    repoName: "Thread-Safe",
    subtitle: "Lightweight key-value database server written in modern C++17.",
    category: "Systems Engineering",
    status: "Completed",
    intendedUsers: "Developers exploring storage engine and networking fundamentals.",
    personalImplementation:
      "Implemented the C++17 epoll TCP server, Write-Ahead Log (WAL) durability, and LRU cache from scratch.",
    screenshotPlaceholder: "Command-line TCP server binary.",
    problem:
      "Understanding how networked key-value stores handle concurrent connections, crash durability, and memory eviction.",
    solution:
      "Built a compact TCP key-value server in C++17 with Linux epoll, Write-Ahead Logging, and an LRU cache.",
    architecture: "Linux epoll event-driven TCP server with WAL and LRU eviction.",
    decisions: ["Built from first principles in C++17 with a Makefile build."],
    features: ["epoll TCP multiplexing", "WAL durability", "LRU eviction"],
    stack: ["C++17", "Linux epoll", "TCP Sockets", "WAL", "LRU Cache"],
    challenges: "Keeping concurrent client operations thread-safe and durable.",
    outcomes: ["Completed working C++17 server binary."],
    deployment: "Linux / WSL Binary",
    repoUrl: "https://github.com/Sanesh764/Thread-Safe",
  },
  {
    slug: "tech-tradeoffs",
    index: "07",
    tier: "other",
    title: "Tech Tradeoffs",
    repoName: "TechTradeoffs",
    subtitle: "Constraint-based decision support API for comparing technical architectures.",
    category: "Backend & Architecture",
    status: "Completed",
    intendedUsers: "Developers and technical leads weighing stack options.",
    personalImplementation:
      "Built the Express decision engine, Zod schemas, Swagger docs, Jest tests, and accompanying AWS Builder article.",
    screenshotPlaceholder: "REST API with Swagger OpenAPI documentation.",
    problem:
      "Teams comparing technical options often get generic opinions that ignore budget, timeline, and traffic constraints.",
    solution:
      "Built an Express API that evaluates weighted project constraints and explains trade-offs transparently.",
    architecture: "Express REST API with Zod validation, Helmet, and Swagger UI.",
    decisions: ["Documented trade-off scoring in ARCHITECTURE.md."],
    features: ["Constraint-driven scoring", "Swagger UI", "Jest test suite"],
    stack: ["Node.js", "Express.js", "Zod", "Swagger", "Jest"],
    challenges: "Designing clear scoring rules across varied stack choices.",
    outcomes: ["Published an accompanying AWS Builder article."],
    deployment: "Node.js API · AWS Builder Article",
    liveUrl:
      "https://builder.aws.com/content/38C1FJP1ggNl6cOHdPu10tivlgZ/building-an-explainable-decision-engine-for-technical-trade-offs-using-nodejs",
    repoUrl: "https://github.com/Sanesh764/TechTradeoffs",
  },
  {
    slug: "github-engine-cli",
    index: "08",
    tier: "other",
    title: "GitHub Engine & Custom Git CLI",
    repoName: "Github_clone",
    subtitle: "Repository hosting web app paired with a Node.js Git-like CLI backed by AWS S3.",
    category: "Cloud & CLI Tooling",
    status: "Completed",
    intendedUsers: "Developers exploring version control internals and S3 storage.",
    personalImplementation:
      "Built the Node.js CLI, Express API, AWS S3 blob storage, and React dashboard.",
    screenshotPlaceholder: "Repository dashboard and CLI tool.",
    problem:
      "Understanding how version control tools track file snapshots and sync them to remote cloud storage.",
    solution:
      "Built a Node.js CLI supporting add, commit, push, pull, and revert operations synced with AWS S3 and a web dashboard.",
    architecture: "React + Express + MongoDB + AWS S3 + Socket.io.",
    decisions: ["Stored immutable file blobs in AWS S3."],
    features: ["Custom Git CLI", "AWS S3 blob storage", "Issue tracker"],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "AWS S3"],
    challenges: "Implementing commit restoration and diff tracking in the CLI.",
    outcomes: ["Completed full-stack repository and CLI workflow."],
    deployment: "AWS S3 / Node.js CLI",
    repoUrl: "https://github.com/Sanesh764/Github_clone",
  },
  {
    slug: "ai-chatbot-nim",
    index: "09",
    tier: "other",
    title: "AI Chatbot",
    repoName: "chatbot",
    subtitle: "Full-stack AI chatbot with user accounts and saved conversation history.",
    category: "AI & Full Stack",
    status: "Live Application",
    intendedUsers: "Users needing persistent, multi-turn AI conversations.",
    personalImplementation:
      "Built the React frontend, Express JWT API, MongoDB session store, and Gemini/OpenAI integration.",
    screenshotPlaceholder: "Conversational AI web interface.",
    problem: "Providing multi-user AI chat with isolated, saved conversation threads.",
    solution:
      "Built a React, Express, and MongoDB chatbot integrating Gemini and OpenAI APIs with JWT authentication.",
    architecture: "React SPA + Express REST API + MongoDB + Cloudinary.",
    decisions: ["Isolated conversation threads per authenticated user."],
    features: ["Multi-turn AI chat", "JWT authentication", "Session history"],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "OpenAI", "Gemini"],
    challenges: "Keeping async AI responses smooth in the chat interface.",
    outcomes: ["Deployed live on Vercel."],
    deployment: "Vercel",
    liveUrl: "https://chatbot-two-theta.vercel.app",
    repoUrl: "https://github.com/Sanesh764/chatbot",
  },
  {
    slug: "wanderlust",
    index: "10",
    tier: "other",
    title: "Wanderlust Vacation Rental",
    repoName: "wanderlust",
    subtitle: "Rental listing and review platform with interactive maps and image uploads.",
    category: "Full Stack Web App",
    status: "Live Application",
    intendedUsers: "Travelers browsing stays and hosts managing property listings.",
    personalImplementation:
      "Built Express MVC routes, EJS templates, Passport.js sessions, Cloudinary uploads, and Mapbox geocoding.",
    screenshotPlaceholder: "Property listings and Mapbox map view.",
    problem: "Combining property listings, user reviews, and interactive map locations.",
    solution:
      "Built an Express and EJS web app with Passport.js authentication, Joi validation, Cloudinary media, and Mapbox maps.",
    architecture: "Server-rendered Express MVC + MongoDB Atlas.",
    decisions: ["Used Joi validation middleware and Passport.js sessions."],
    features: ["Listings & reviews", "Mapbox maps", "Cloudinary uploads"],
    stack: ["Node.js", "Express.js", "EJS", "MongoDB", "Passport.js", "Mapbox"],
    challenges: "Syncing server-side geocoded locations with Mapbox map markers.",
    outcomes: ["Deployed live on Render."],
    deployment: "Render",
    liveUrl: "https://wanderlust-4c1x.onrender.com/listings",
    repoUrl: "https://github.com/Sanesh764/wanderlust",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
