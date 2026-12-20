/**
 * ALL EDITABLE CONTENT LIVES HERE.
 * Update skills, experience, projects, certificates and links in this file only.
 * Leave a link as "" and the button or link is hidden automatically.
 */

export const site = {
  name: "Riya Singla",
  title: "Data Analytics & AI Automation Professional",
  tagline: "Turning data into insights. Transforming processes through automation.",
  location: "Delhi NCR, India",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  rotatingTitles: [
    "Data Analyst",
    "Business Intelligence Professional",
    "AI Automation Enthusiast",
    "Business Problem Solver",
  ],
  intro:
    "I build dashboards, workflows and data solutions that help businesses make better decisions and spend less time on repetitive work.",
  links: {
    resume: "/Riya-Singla-Resume.pdf",
    linkedin: "https://www.linkedin.com/in/riya-singla-963986268/",
    github: "", // add your GitHub profile URL
    email: "riya1singla@gmail.com",
  },
};

export const about = {
  paragraphs: [
    "I work in MIS reporting, ERP data management, Power BI dashboards and data validation. Day to day I use SQL, Python and Excel to turn raw data into reports that people can act on.",
    "I also explore practical uses of AI agents, OCR and workflow tools such as n8n and Zapier to cut repetitive manual work. I like problems where a better process saves real hours for a real team, and I keep learning by building small projects around them.",
  ],
  education: [
    "Bachelor of Computer Applications, Maharshi Dayanand University, Rohtak (2022 to 2025), 75%",
    "Master of Computer Applications, currently pursuing",
  ],
  focus: "Data analytics, business intelligence and AI-assisted automation in a corporate team.",
  achievements: [
    "Runner-up, Digital Poster Competition",
    "Participant, Google Developer Student Club",
  ],
};

export const experience = [
  {
    role: "Data Analyst, MIS Reporting & AI Automation",
    org: "Parishram",
    period: "Jun 2026 to present",
    points: [
      "Maintain and validate business information in ERP systems and Excel reports.",
      "Prepare and update recurring reports, review them for errors and correct them before sharing.",
      "Work on OCR-based document processing to extract information from PDF files and reduce manual data entry.",
      "Test automation workflows on different document formats, find extraction issues and improve output through review.",
      "Coordinate with colleagues on requirements and progress.",
    ],
  },
  {
    role: "Data Analytics Intern, Project RISE",
    org: "EY Global Delivery Services",
    period: "Feb 2026 to Apr 2026 · Project-based training",
    points: [
      "Completed practical training in Advanced Excel, business communication, presentations and workplace practices.",
      "Worked on structured data and reporting activities with a focus on accuracy and clear presentation.",
    ],
  },
  {
    role: "Data Analytics Intern",
    org: "GYPR Pvt. Ltd.",
    period: "Jun 2025 to Feb 2026",
    points: [
      "Supported data cleaning, validation, report preparation and dashboard activities.",
      "Reviewed reporting outputs for accuracy and organised business information.",
      "Assisted with analytical tasks and presenting business insights.",
    ],
  },
];

export const skills: Record<string, string[]> = {
  "Data Analytics": ["SQL", "Python", "Pandas", "NumPy", "Advanced Excel", "Google Sheets", "Reporting", "Data Cleaning", "Data Validation", "Exploratory Data Analysis"],
  "Business Intelligence": ["Power BI", "KPI Reporting", "Dashboard Development"],
  "AI & Automation": ["AI Automation", "Generative AI", "LLMs", "RAG", "AI Agents", "MCP", "Prompt Engineering", "OCR", "n8n", "Zapier", "Google AI Studio", "Lovable", "API Integration", "Hugging Face smolagents", "Ollama"],
  "Web Development": ["HTML", "CSS", "JavaScript", "Bootstrap"],
};

export const categories = ["All", "Data Analytics", "Business Intelligence", "AI Automation", "SaaS Development"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  title: string;
  category: Exclude<Category, "All">;
  status: string;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  impact?: string; // only add verified business impact
  github?: string;
  demo?: string;
  linkedin?: string;
  embed?: string;
  media?: string; // path under /public, for example /images/projects/ocr.png
  roadmap?: { label: string; state: "planned" | "in-progress" | "done" }[];
};

export const projects: Project[] = [
  {
    title: "Intelligent Attendance OCR Automation",
    category: "AI Automation",
    status: "Tested in a work setting",
    summary: "OCR workflow that extracts attendance data from PDFs to support ERP data entry.",
    problem: "Manual extraction of attendance information from documents is time-consuming and needs repeated verification.",
    solution: "An OCR-based workflow that extracts text from PDF documents to support faster processing and ERP data entry. Extraction accuracy is reviewed and unclear documents are tested and refined.",
    features: ["PDF processing", "Image preprocessing", "Text extraction", "Data validation", "Accuracy testing", "Manual verification workflow"],
    stack: ["Python", "OCR"],
  },
  {
    title: "AI-Powered HR Sourcing Bot",
    category: "AI Automation",
    status: "Prototype",
    summary: "Telegram bot that supports candidate sourcing and resume shortlisting.",
    problem: "Recruiters spend time collecting candidate details and reviewing resumes by hand.",
    solution: "A Telegram-based bot that gathers candidate information and processes resumes to support recruitment, using AI tools and structured prompts.",
    features: ["Candidate information collection", "Resume processing", "Automated workflows", "Recruitment support"],
    stack: ["Telegram Bot", "AI tools", "Prompt engineering"],
  },
  {
    title: "AI Research Assistant Agent",
    category: "AI Automation",
    status: "Prototype",
    summary: "Agent that searches the web, analyses results and returns structured insights.",
    problem: "Collecting and summarising research from many sources takes time.",
    solution: "An agent that searches for information, analyses the results and produces structured insights. The same pattern can support HR and recruitment research.",
    features: ["Web search", "Result analysis", "Structured output"],
    stack: ["Python", "Hugging Face smolagents", "Qwen", "Ollama", "Tavily Search API"],
  },
  {
    title: "Datavero GymFlow AI",
    category: "SaaS Development",
    status: "MVP complete. Payments, email and AI assistant are written but not yet tested live.",
    summary: "Gym management and business automation platform.",
    problem: "Gym owners often manage members, payments and renewals manually across several tools.",
    solution: "A platform to manage registrations, memberships, payments and renewals in one place, with an owner dashboard and analytics.",
    features: ["Customer registration", "Membership management", "Owner dashboard", "Payment tracking", "Renewal reminders", "Trial booking", "Role-based access", "Business analytics"],
    stack: ["Web application"],
    roadmap: [
      // Update each state honestly as you build: "planned" | "in-progress" | "done"
      { label: "Customer registration", state: "planned" },
      { label: "Membership management", state: "planned" },
      { label: "Owner dashboard", state: "planned" },
      { label: "Payment tracking", state: "planned" },
      { label: "Renewal reminders", state: "planned" },
      { label: "Trial booking", state: "planned" },
      { label: "Role-based access", state: "planned" },
      { label: "Business analytics", state: "planned" },
      { label: "Testing and launch", state: "planned" },
    ],
  },
  {
    title: "Stakeholder Business Intelligence Dashboard",
    category: "Business Intelligence",
    status: "Case study to be added",
    summary: "KPI reporting dashboard to support stakeholder decisions.",
    problem: "Stakeholders need clear KPIs to make decisions quickly.",
    solution: "A dashboard for business reporting, KPI tracking and data visualisation.",
    features: ["Business reporting", "KPI tracking", "Data visualisation", "Decision support"],
    stack: ["Power BI", "Excel"],
  },
  {
    title: "HR Analytics Dashboard",
    category: "Data Analytics",
    status: "Sample data",
    summary: "Workforce trends and HR KPIs on sample or anonymised data.",
    problem: "HR teams need a clear view of workforce trends.",
    solution: "Analysis of employee data and HR KPIs using sample or anonymised datasets.",
    features: ["Workforce trends", "HR KPIs", "Employee data analysis"],
    stack: ["Excel", "Power BI"],
  },
  {
    title: "Pizza Sales Analytics",
    category: "Business Intelligence",
    status: "Case study to be added",
    summary: "Sales, revenue and product performance analysis.",
    problem: "Which products and periods drive sales and revenue?",
    solution: "Sales performance, revenue and product analysis with trend views.",
    features: ["Revenue analysis", "Product performance", "Business trends"],
    stack: ["SQL", "Power BI"],
  },
  {
    title: "Credit Card Fraud Analytics",
    category: "Data Analytics",
    status: "Public dataset",
    summary: "Exploratory analysis to spot suspicious transaction patterns.",
    problem: "Fraud is rare and hidden inside many normal transactions.",
    solution: "Exploratory data analysis to identify suspicious transaction patterns in a public dataset.",
    features: ["Exploratory data analysis", "Suspicious pattern identification"],
    stack: ["Python", "Pandas"],
  },
];

export const certificates = [
  { name: "BCG Data Science Job Simulation", issuer: "Forage", date: "Mar 2025", id: "vw35HTRZeCQDoxENy", url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/SKZxezskWgmFjRvj9/Tcz8gTtprzAS4xSoK_SKZxezskWgmFjRvj9_cHgXL2cfwL5vf6yKq_1740837946005_completion_certificate.pdf" },
  { name: "Skyscanner Software Engineering Job Simulation", issuer: "Forage", date: "Feb 2025", id: "JsSwwHdkLZuWW7NWy", url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/skoQmxqhtgWmKv2pm/p3xGFkpdot5H8NBih_skoQmxqhtgWmKv2pm_cHgXL2cfwL5vf6yKq_1740599977606_completion_certificate.pdf" },
  { name: "Deloitte Australia Data Analytics Job Simulation", issuer: "Forage", date: "Feb 2025", id: "EnMc7BjySEn6RF5ML", url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_cHgXL2cfwL5vf6yKq_1738601831576_completion_certificate.pdf" },
  { name: "Tata Group Data Visualisation Job Simulation", issuer: "Forage", date: "Feb 2025", id: "6TBsGJvE6N8NAKk9H", url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/MyXvBcppsW2FkNYCX_ifobHAoMjQs9s6bKS_cHgXL2cfwL5vf6yKq_1738597275954_completion_certificate.pdf" },
  { name: "Goldman Sachs Operations Job Simulation", issuer: "Forage", date: "Dec 2024", id: "NGY8SFCFqcyQjcgSM", url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/MBA4MnZTNFEoJZGnk/wNge9cjzNTXD2acrv_MBA4MnZTNFEoJZGnk_cHgXL2cfwL5vf6yKq_1733983097049_completion_certificate.pdf" },
  { name: "Career Essentials in Generative AI", issuer: "Microsoft and LinkedIn", date: "Jun 2024", id: "", url: "https://www.linkedin.com/learning/certificates/9dfb9cb5a4a920f7e3006c11911b499d12519b58eede2d9b674ddf62ab11d6e7/" },
  { name: "Career Essentials in Data Analysis", issuer: "Microsoft and LinkedIn", date: "Jun 2024", id: "", url: "https://www.linkedin.com/learning/certificates/1a93710a1661640f0756158b6d24cf0c13ff8d53c0a7c73bae5a81638e7144a4/" },
  { name: "Generative AI: The Evolution of Thoughtful Online Search", issuer: "LinkedIn Learning", date: "Jun 2024", id: "", url: "https://www.linkedin.com/learning/certificates/12d7207e06a1736fe6e6ca8e418776c9a2022e3d61754678494d212fb920f07a/" },
  { name: "What Is Generative AI?", issuer: "LinkedIn Learning", date: "Jun 2024", id: "", url: "https://www.linkedin.com/learning/certificates/fb7c1be80eafb9a81bf324e47bd54c6c8e5dd20a12935a4a74d84a34d9fa7bfa/" },
  { name: "Learning Data Analytics Part 2: Extending and Applying Core Knowledge", issuer: "LinkedIn Learning", date: "Jun 2024", id: "", url: "https://www.linkedin.com/learning/certificates/2ab962a28256dd18a04ed47c0983b279d44b720780dc24ba81afddaabdb7f8de/" },
  { name: "Learning Data Analytics: 1 Foundations", issuer: "LinkedIn Learning", date: "Jun 2024", id: "", url: "https://www.linkedin.com/learning/certificates/7c42ad8f5f5ea6ecb3f00ced31dc3829f298941edabce117735196da532cab58/" },
  { name: "Introduction to Career Skills in Data Analytics", issuer: "LinkedIn Learning", date: "Jun 2024", id: "", url: "" },
];

export const datavero = {
  heading: "Building Practical Technology Solutions",
  intro:
    "Datavero Technologies is an independent technology initiative that helps small businesses improve operations through analytics and automation.",
  services: [
    ["Business intelligence dashboards", "Clear KPI views for owners and managers."],
    ["Excel and reporting automation", "Replace repeated manual reports."],
    ["AI workflow automation", "Connect tools and automate routine steps."],
    ["Intelligent business assistants", "Assistants that answer from your own data."],
    ["Custom business management solutions", "Simple tools built around how you work."],
    ["Website development", "Clean, fast business websites."],
    ["Data cleaning and reporting", "Tidy datasets and regular reports."],
  ] as [string, string][],
};

export const enquiryTypes = ["Job Opportunity", "Freelance Project", "Business Automation", "Professional Networking", "Other"] as const;
