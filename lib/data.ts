export const site = {
  name: "Abdullah Khan",
  title: "Full Stack AI Engineer",
  email: "abdullahwork2512@gmail.com",
  phone: "+92 331 5420998",
  // TODO: replace with your real profile links
  linkedin: "https://www.linkedin.com/in/iamabdullahkhan",
  github: "https://github.com/Abdullah2512",
  url: "https://abdullahkhan.dev",
  summary:
    "Full Stack AI Engineer with 3+ years of experience building and deploying production web apps, AI agents and multi-agent systems for clients across the UK, US, UAE, Saudi Arabia and Australia.",
};

export const nav = [
  { href: "/", label: "Home" }, { href: "/about", label: "About" }, { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" }, { href: "/playground", label: "Playground" }, { href: "/contact", label: "Contact" },
];

export type Project = { slug: string; name: string; kind: string; summary: string; stack: string[]; points: string[]; from: string; to: string; url?: string; image?: string };
export const projects: Project[] = [
  { slug: "yourhrtoolkit-ai", name: "YourHRToolkit.ai", kind: "Multi-agent HR advice platform", from: "#F6D9B8", to: "#E8A06A",
    summary: "An AI HR advice platform for Australian businesses, with eight specialist agents that support HR teams and managers.",
    url: "https://yourhrtoolkit.ai",
    image: "/project-images/yourhrtoolkit.png",
    stack: ["Next.js", "NestJS", "FastAPI", "LangChain", "Pinecone", "RAG", "AWS"],
    points: ["Developed an eight-agent system covering recruitment, onboarding, probation, underperformance, policies, pay, culture and leadership, using RAG over HR guides and Fair Work content.",
      "Implemented guided document generation for performance plans, written warnings, job advertisements and pay review letters, with white-label, multi-tenant support."] },
  { slug: "hakem-ai", name: "Hakem AI", kind: "AI insurance quote comparison", from: "#EBD9C0", to: "#D9A877",
    summary: "An AI platform for the Saudi market that compares insurance quotes from major insurers and ranks plans by value.",
    image: "/project-images/hakemai.png",
    url: "https://hakem.ai",
    stack: ["Next.js", "Python", "FastAPI", "LLM APIs", "PostgreSQL", "Azure"],
    points: ["Built an AI engine that extracts information from quote documents and evaluates plans on coverage, premiums and overall value.",
      "Developed side-by-side comparisons, reports highlighting premium differences and exclusions, Arabic-language reports and team dashboards."] },
  { slug: "fitforge-ai", name: "FitForge AI", kind: "Adaptive workout progression tracker", from: "#F3E1C7", to: "#EF9D5E",
    summary: "A full-stack fitness platform that tracks workout performance and recommends training adjustments based on progress and recovery.",
    image: "/project-images/fitforge.png",
    url: "https://fitforge.vercel.app",
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "Neon PostgreSQL", "JWT"],
    points: ["Built a rule-based progression engine that adjusts weight and repetition targets using performance and recovery data.",
      "Developed authentication, workout planning, exercise management and session tracking through REST APIs.",
      "Created dashboards for workout history, progress analytics and personalised training recommendations."] },
  { slug: "roamwise-ai", name: "RoamWise AI", kind: "Real-time adaptive travel planner", from: "#E6EBD9", to: "#E3A472",
    summary: "A travel planner that adapts itineraries and routes when activities change or get cancelled.",
    image: "/project-images/roamwise.png",
    stack: ["Next.js", "FastAPI", "Supabase", "AI Agents", "Third-party APIs"],
    points: ["Built an itinerary platform using AI agents and real-time API integrations for scheduling and route optimisation.",
      "Implemented decision logic that recalculates travel plans after cancellations or delays."] },
  { slug: "cardinal-ai", name: "Cardinal AI", kind: "Multi-tenant AI executive assistant", from: "#F1DCC3", to: "#D98E5A",
    summary: "A multi-tenant SaaS executive assistant that manages email, calendars and daily tasks.",
    stack: ["LangGraph", "FastAPI", "pgvector", "Next.js", "Gmail & Outlook OAuth", "AWS"],
    points: ["Developed LangGraph agentic workflows for email triage, reply drafting and meeting scheduling.",
      "Integrated Gmail and Outlook through OAuth and implemented pgvector long-term memory with tenant-level data isolation."] },
  { slug: "swaapty", name: "Swaapty", kind: "Peer-to-peer swap marketplace", from: "#F8E6CF", to: "#E5B07F",
    summary: "A marketplace where people exchange items without money across web, iOS and Android.",
    image: "/project-images/swaapty.png",
    url: "https://swaapty.com",
    stack: ["React", "Next.js", "Node.js", "PostgreSQL", "REST APIs", "Mobile apps"],
    points: ["Developed item listings with photos, estimated values and locations, alongside search across 24 categories.",
      "Implemented in-app messaging and verified user accounts to support safer local exchanges."] },
];

export const experience = [
  { company: "Synexus Soft Tech", role: "Full Stack Developer", period: "Mar 2026 – Sep 2026", points: [
    "Engineered and deployed a full-scale Restaurant Management System covering POS, order processing, inventory and kitchen operations.",
    "Designed and managed PostgreSQL databases with Supabase for inventory tracking, recipe management, supplier purchasing and product costing.",
    "Developed secure REST APIs using Google OAuth 2.0, JWT authentication and role-based access control across administrative modules.",
    "Built responsive, reusable interfaces with React, TypeScript and Tailwind CSS, supported by modular Node.js and Express.js services and CI/CD workflows."] },
  { company: "Ayez Software House", role: "Full Stack Developer", period: "Jun 2025 – Feb 2026", points: [
    "Designed and developed scalable full-stack applications using React, Next.js, Node.js, Python, FastAPI and Django.",
    "Built AI agents and automation workflows using LLM APIs, LangChain, tool calling and Retrieval-Augmented Generation.",
    "Integrated third-party services and AI capabilities while implementing secure authentication, authorisation and optimised PostgreSQL data models.",
    "Containerised and deployed applications using Docker, AWS, Microsoft Azure and Vercel with cross-functional teams."] },
  { company: "Digital Faaz", role: "", period: "Jan 2025 – Jun 2025", points: [] },
  { company: "Python Tech", role: "", period: "Oct 2024 – Dec 2024", points: [] },
  { company: "Soft Tech", role: "", period: "Jul 2024 – Oct 2024", points: [] },
];

export const skills: Record<string, string[]> = {
  Frontend: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Vite"],
  Backend: ["Python", "FastAPI", "Django", "Node.js", "Express.js", "NestJS", "C#", "ASP.NET Core", "REST APIs", "WebSockets"],
  "AI & Machine Learning": ["Generative AI", "LLMs", "RAG", "Vector search", "Embeddings", "Semantic search", "Prompt engineering", "scikit-learn", "NumPy", "Pandas"],
  "AI Agents & Automation": ["Agentic AI", "Multi-agent systems", "LangChain", "LangGraph", "Tool calling", "MCP", "Workflow automation"],
  Databases: ["PostgreSQL", "pgvector", "MongoDB", "Redis", "Pinecone", "Supabase", "SQL Server", "SQLAlchemy"],
  "Security & Integration": ["JWT", "OAuth 2.0", "RBAC", "Google OAuth", "Microsoft OAuth", "API integration"],
  "Cloud & DevOps": ["AWS (EC2, S3, Lambda, RDS)", "Microsoft Azure", "Azure OpenAI", "Docker", "Vercel", "CI/CD", "GitHub Actions", "Linux"],
  "Tools & Engineering": ["Git", "GitHub", "Postman", "Jira", "OOP", "DSA", "System design", "Testing", "Agile/Scrum"],
};
