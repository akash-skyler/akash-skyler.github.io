
export const portfolio = {
  name: "Akash Mahendrakar",
  firstName: "Akash",

  role: "Python Backend Developer",
  secondaryRole: "AI Application Engineer",

  location: "Bengaluru, India",
  availability: "Open to opportunities in Dubai / UAE",

  introduction:
    "I build backend systems, intelligent applications and reliable APIs using Python and modern engineering tools.",

  summary:
    "Python Backend Developer with nearly 2 years of experience building enterprise backend systems, REST APIs and automation solutions. Experienced with FastAPI, Redis, SQL, GenAI workflows and AI-assisted development. Focused on building scalable, maintainable software and exploring practical AI applications.",

  social: {
    github: "https://github.com/akash-skyler",
    linkedin: "https://www.linkedin.com/in/akashmahe",
    email: "",
  },
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const skills = [
  {
    category: "Backend Engineering",
    items: [
      "Python",
      "FastAPI",
      "REST APIs",
      "Pydantic",
      "Microservices",
      "Background Jobs",
    ],
  },
  {
    category: "Data & Storage",
    items: [
      "Redis",
      "PostgreSQL",
      "SQL Server",
      "SQLite",
      "Pandas",
      "ETL",
    ],
  },
  {
    category: "AI & Automation",
    items: [
      "Generative AI",
      "RAG",
      "LLM API Integration",
      "MCP",
      "Prompt Engineering",
      "Workflow Automation",
    ],
  },
  {
    category: "Tools & Infrastructure",
    items: [
      "Git",
      "GitLab",
      "GitHub",
      "Docker",
      "Linux",
      "AWS",
      "Postman",
      "Swagger / OpenAPI",
    ],
  },
];

export const experience = [
  {
    company: "Tata Consultancy Services",
    role: "Python Developer",
    period: "December 2024 – Present",
    location: "India",
    description:
      "Working on enterprise backend development and automation for client projects.",

    highlights: [
      "Developed and maintained 100+ REST API endpoints using Python and FastAPI.",
      "Contributed to API performance improvements, including a reported 30% reduction in response latency.",
      "Built Redis-based job queue workflows for processing millions of project and item records, with parallel execution and job lifecycle tracking.",
      "Developed data processing and ETL automation using Python and Pandas, reducing manual processing effort.",
      "Worked with SQL databases, Linux cron jobs and backend integrations.",
      "Contributed to a RAG-based GenAI chatbot backend and MCP integrations for developer workflows.",
      "Used AI-assisted development tools including GitHub Copilot, Kiro and Claude.",
    ],
  },
];

export const projects = [
  {
    title: "AI Scanner",
    category: "Mobile Application",
    description:
      "An AI-assisted document scanning application focused on capturing, managing and working with digital documents.",
    technologies: ["Flutter / Android", "AI-assisted Development"],
    status: "In Development",
    featured: true,
  },
  {
    title: "Face Recognition Attendance System",
    category: "Computer Vision",
    description:
      "A face recognition-based attendance application built to explore automated identification and attendance workflows.",
    technologies: ["Python", "OpenCV", "FastAPI"],
    status: "Personal Project",
    featured: false,
  },
];

export const achievements = [
  {
    title: "TCS Star of the Month",
    description:
      "Recognised for contribution and performance at Tata Consultancy Services.",
  },
  {
    title: "GE Client Appreciation",
    description:
      "Received appreciation from the client for project contributions.",
  },
  {
    title: "Gemini Certified Student",
    description:
      "Google for Education certification in Generative AI.",
  },
];

export const education = [
  {
    qualification: "Master of Computer Applications",
    institution: "Karnataka State Open University",
    period: "Pursuing",
  },
  {
    qualification: "Bachelor of Computer Applications",
    institution: "Karnataka University, Dharwad",
    period: "Completed",
    score: "86.2%",
  },
];
