import type {
  PersonalInfo,
  Stat,
  SocialLink,
  NavLink,
  Experience,
  SkillsData,
  SoftSkill,
  Service,
  Domain,
  Testimonial,
  Highlight,
} from "@/types"

export const personalInfo: PersonalInfo = {
  name: "Tarun Khemchandani",
  firstName: "Tarun",
  pronouns: "He/Him",
  title: "Pre-Sales Business Analyst",
  titles: [
    "Pre-Sales Business Analyst",
    "IT Sales & Strategy Specialist",
    "Requirement Engineering Expert",
    "Client Consulting Professional",
  ],
  tagline: "I turn unclear client ideas into structured, buildable solutions.",
  subTagline:
    "Bridging business vision with technical execution — from first conversation to successful delivery.",
  about: `I work at the intersection of clients, business, and technology. With 3.2+ years of experience across IT Sales, Business Analysis, and Game Development, my journey from development to consulting gives me a rare ability to understand not just what a client asks — but what they actually need. I help companies convert enquiries into clear project plans and successful deliveries by combining analytical thinking with client-facing communication skills.`,
  location: "Ahmedabad, Gujarat, India",
  email: "tarunkhemchandani7@gmail.com",
  phone: "+91 7600666926",
  linkedin: "https://linkedin.com/in/tarunkhemchandani",
  availableFor: "Pre-Sales BA | Client-Facing BA | Product Consultant",
  university: "Ganpat University (2020–2023)",
  followers: "4,331",
  connections: "500+",
  yearsExperience: "3.2+",
  profileImage: "/images/tarun.jpg",
  resumeLink: "/resume-tarun.pdf",
}

export const stats: Stat[] = [
  { label: "Years Experience", value: 3, suffix: ".2+" },
  { label: "LinkedIn Followers", value: 4331, suffix: "" },
  { label: "Connections", value: 500, suffix: "+" },
  { label: "Projects Delivered", value: 15, suffix: "+" },
]

export const socialLinks: SocialLink[] = [
  {
    platform: "LinkedIn",
    url: "https://linkedin.com/in/tarunkhemchandani",
    icon: "linkedin",
  },
  {
    platform: "Email",
    url: "mailto:tarunkhemchandani7@gmail.com",
    icon: "mail",
  },
  { platform: "Phone", url: "tel:+917600666926", icon: "phone" },
]

export const navLinks: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
]

export const experiences: Experience[] = [
  {
    id: 1,
    role: "Pre Sales Executive",
    company: "Aloqa",
    type: "Full-time",
    location: "Ahmedabad, Gujarat, India",
    mode: "On-site",
    startDate: "Jan 2026",
    endDate: "Present",
    duration: "3 months",
    isCurrent: true,
    shortDesc: "Pre-sales consulting and client solution positioning at Aloqa.",
    description:
      "Working as a Pre-Sales Executive at Aloqa, handling early-stage client discussions, solution scoping, and proposal preparation. Bridging client expectations with technical feasibility across multiple product domains.",
    responsibilities: [
      "Interact directly with founders, decision-makers, and stakeholders",
      "Understand business problems and convert them into functional requirements",
      "Prepare proposals and solution documents tailored to client needs",
      "Support sales teams with solution mapping, demos, and deal progression",
      "Coordinate with developers to ensure scope clarity and feasibility",
      "Qualify leads and assist in client acquisition pipeline",
    ],
    skills: [
      "Pre-Sales Consulting",
      "Solution Mapping",
      "Client Communication",
      "Lead Qualification",
      "Proposal Writing",
    ],
    color: "#1E3A5F",
    accentColor: "#F59E0B",
  },
  {
    id: 2,
    role: "Business Development Executive",
    company: "Curebits Techlabs",
    type: "Full-time",
    location: "Ahmedabad, Gujarat, India",
    mode: "On-site",
    startDate: "May 2025",
    endDate: "Feb 2026",
    duration: "10 months",
    isCurrent: false,
    shortDesc: "IT sales, lead generation, and client acquisition specialist.",
    description:
      "Served as a Business Development Executive with focus on IT sales and client acquisition. Specialized in lead generation, client communication, requirement understanding, and building long-term business relationships. Worked closely with technical teams to align client needs with effective digital solutions.",
    responsibilities: [
      "Generated and qualified leads through LinkedIn and targeted outreach",
      "Prepared proposals, quotations, and project briefs for prospects",
      "Coordinated with internal technical teams to align client requirements",
      "Supported deal closure documentation and contract finalization",
      "Built and maintained long-term client relationships",
      "Contributed to consistent business growth through strategic sales activities",
    ],
    skills: [
      "Lead Generation",
      "IT Sales",
      "Client Acquisition",
      "Proposal Writing",
      "CRM",
      "Zoho",
    ],
    color: "#0F4C81",
    accentColor: "#F59E0B",
  },
  {
    id: 3,
    role: "Jr. Business Analyst",
    company: "Curebits Techlabs",
    type: "Full-time",
    location: "Ahmedabad, Gujarat, India",
    mode: "On-site",
    startDate: "Mar 2025",
    endDate: "Feb 2026",
    duration: "1 year",
    isCurrent: false,
    shortDesc:
      "Requirement engineering and stakeholder management for IT projects.",
    description:
      "Worked as a Jr. Business Analyst collaborating with stakeholders to gather, analyze, and document business requirements for IT projects. Leveraged data analytics and CRM tools to drive client engagement and deliver strategic growth solutions, enhancing project efficiency.",
    responsibilities: [
      "Assisted Senior BA in requirement elicitation and functional analysis",
      "Prepared FRD and SRS documents for functional and non-functional requirements",
      "Designed user flows and patient workflows using Lucidchart (SleepLyfe project)",
      "Performed manual QA testing and validated features before client delivery",
      "Documented change requests and enhancement requirements",
      "Coordinated with development and QA teams during Agile sprint cycles",
      "Delivered one live client demo for DNA Log healthcare application",
    ],
    skills: [
      "FRD",
      "SRS",
      "User Stories",
      "Lucidchart",
      "Manual QA",
      "Agile",
      "JIRA",
      "Stakeholder Management",
    ],
    color: "#1A3A5C",
    accentColor: "#F59E0B",
  },
  {
    id: 4,
    role: "BDE Intern",
    company: "WebCreta Technologies Pvt Ltd",
    type: "Internship",
    location: "Ahmedabad, Gujarat, India",
    mode: "On-site",
    startDate: "May 2024",
    endDate: "Aug 2024",
    duration: "4 months",
    isCurrent: false,
    shortDesc: "Sales, freelancing, and lead generation internship.",
    description:
      "Gained foundational experience in business development and IT sales at WebCreta Technologies. Focused on lead generation, proposal preparation, and coordinating with internal teams.",
    responsibilities: [
      "Generated leads through LinkedIn and email outreach campaigns",
      "Prepared proposals, quotations, and project briefs",
      "Coordinated with internal teams to align client requirements",
      "Supported deal closure documentation",
      "Learned IT product positioning and competitive market analysis",
    ],
    skills: [
      "Lead Generation",
      "LinkedIn Outreach",
      "Email Campaigns",
      "Proposal Writing",
      "Sales",
    ],
    color: "#2D4A6B",
    accentColor: "#F59E0B",
  },
  {
    id: 5,
    role: "Unity Game Developer",
    company: "Devstree IT Services Pvt. Ltd.",
    type: "Full-time",
    location: "Ahmedabad, Gujarat, India",
    mode: "On-site",
    startDate: "Jan 2023",
    endDate: "Feb 2024",
    duration: "1 year 2 months",
    isCurrent: false,
    shortDesc: "Unity3D game development — the technical foundation.",
    description:
      "Started career as a Unity Developer, building a strong technical foundation that now empowers better client conversations and technical feasibility assessments. This experience uniquely differentiates Tarun as a BA who understands the development process from the inside.",
    responsibilities: [
      "Developed game mechanics and interactive features using Unity3D and C#",
      "Collaborated with design teams on UI/UX implementation within games",
      "Participated in full SDLC from concept to deployment",
      "Gained deep understanding of software development lifecycle",
      "Built technical vocabulary used daily in client-BA-developer communication",
    ],
    skills: ["Unity3D", "C#", "Game Development", "SDLC", "Team Collaboration"],
    color: "#3D5A7A",
    accentColor: "#F59E0B",
  },
]

export const coreSkills: SkillsData = {
  businessAnalysis: [
    { name: "Requirement Gathering", level: 92, icon: "🎯" },
    { name: "FRD & SRS Documentation", level: 90, icon: "📄" },
    { name: "Use Cases & User Stories", level: 88, icon: "📋" },
    { name: "Gap Analysis", level: 85, icon: "🔍" },
    { name: "Process & Workflow Mapping", level: 87, icon: "🗺️" },
    { name: "Change Request Handling", level: 83, icon: "🔄" },
  ],
  salesAndBD: [
    { name: "Lead Generation", level: 90, icon: "🚀" },
    { name: "Pre-Sales Consulting", level: 88, icon: "💼" },
    { name: "Client Communication", level: 95, icon: "🤝" },
    { name: "Solution Positioning", level: 85, icon: "📊" },
    { name: "Proposal Writing", level: 87, icon: "✍️" },
    { name: "Deal Progression", level: 82, icon: "📈" },
  ],
  toolsMethodologies: [
    { name: "Agile / Scrum", level: 85, icon: "⚡" },
    { name: "JIRA", level: 82, icon: "🔧" },
    { name: "Trello", level: 88, icon: "📌" },
    { name: "Lucidchart", level: 85, icon: "✏️" },
    { name: "Zoho CRM", level: 80, icon: "📱" },
    { name: "Power BI (Basic)", level: 65, icon: "📉" },
  ],
  technical: [
    { name: "Manual QA Testing", level: 75, icon: "🧪" },
    { name: "UAT Support", level: 78, icon: "✅" },
    { name: "SQL / MySQL (Basic)", level: 60, icon: "🗄️" },
    { name: "HTML / CSS (Basic)", level: 65, icon: "🌐" },
    { name: "Unity3D / C#", level: 70, icon: "🎮" },
    { name: "Tableau (Basic)", level: 60, icon: "📊" },
  ],
}

export const softSkills: SoftSkill[] = [
  {
    skill: "Stakeholder Engagement",
    desc: "Directly interacting with founders, CXOs and decision-makers",
  },
  {
    skill: "Analytical Thinking",
    desc: "Breaking complex problems into structured, actionable requirements",
  },
  {
    skill: "Client Relationship Management",
    desc: "Building trust from first call to project closure",
  },
  {
    skill: "Documentation Excellence",
    desc: "BRD, FRD, SRS, user stories — clear, concise, buildable",
  },
  {
    skill: "Project Workflow Coordination",
    desc: "Bridging dev teams and client expectations seamlessly",
  },
  {
    skill: "Non-Technical Communication",
    desc: "Explaining technical concepts to business stakeholders",
  },
]

export const services: Service[] = [
  {
    id: 1,
    number: "01",
    title: "Pre-Sales Consulting",
    description:
      "From first inquiry to signed contract — I help structure client ideas into clear project scopes, prepare winning proposals, and position the right solution for every client.",
    tags: [
      "Requirement Scoping",
      "Proposal Writing",
      "Solution Mapping",
      "Client Demos",
    ],
    icon: "handshake",
    highlight: "Converts leads into clients",
  },
  {
    id: 2,
    number: "02",
    title: "Business Requirements Engineering",
    description:
      "I translate vague ideas into structured FRD, SRS, and BRD documents that development teams can actually build from — reducing rework, confusion, and missed expectations.",
    tags: ["FRD", "SRS", "BRD", "User Stories", "Use Cases"],
    icon: "file-text",
    highlight: "Zero ambiguity in delivery",
  },
  {
    id: 3,
    number: "03",
    title: "Workflow & Process Mapping",
    description:
      "Visual workflow modeling using Lucidchart to map business processes, user journeys, and system interactions. Makes scope crystal clear for all stakeholders.",
    tags: ["Lucidchart", "User Flows", "Process Diagrams", "BPMN"],
    icon: "git-branch",
    highlight: "Clarity for every stakeholder",
  },
  {
    id: 4,
    number: "04",
    title: "Agile BA Support",
    description:
      "Sprint planning, backlog grooming, UAT support, and change request management. I work inside Agile teams to keep scope aligned and delivery on track.",
    tags: ["Agile", "Scrum", "JIRA", "UAT", "Sprint Planning"],
    icon: "zap",
    highlight: "On-time, on-scope delivery",
  },
]

export const domains: Domain[] = [
  { name: "Healthcare IT", icon: "🏥", projects: 3 },
  { name: "ERP Systems", icon: "⚙️", projects: 4 },
  { name: "Digital Platforms", icon: "💻", projects: 5 },
  { name: "Mobile Apps", icon: "📱", projects: 3 },
  { name: "Game Development", icon: "🎮", projects: 8 },
  { name: "E-Commerce", icon: "🛒", projects: 2 },
]

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Senior Developer",
    role: "Tech Lead",
    company: "Curebits Techlabs",
    text: "Tarun's FRD documents were the clearest I have worked with. His ability to capture exact requirements and translate them into developer-friendly stories saved our team countless hours of back-and-forth.",
    rating: 5,
    avatar: "/images/t1.jpg",
  },
  {
    id: 2,
    name: "Product Manager",
    role: "PM",
    company: "Aloqa",
    text: "What sets Tarun apart is his dual understanding — he speaks the client's language and the developer's language fluently. He prevents misunderstandings before they become expensive problems.",
    rating: 5,
    avatar: "/images/t2.jpg",
  },
  {
    id: 3,
    name: "Client",
    role: "Healthcare Startup Founder",
    company: "SleepLyfe Project",
    text: "Tarun took our rough idea and turned it into a complete project plan within days. He asked the right questions, structured everything clearly, and we felt confident moving forward.",
    rating: 5,
    avatar: "/images/t3.jpg",
  },
]

export const highlights: Highlight[] = [
  {
    label: "Live Demo Delivered",
    value: "DNA Log",
    desc: "Healthcare Application",
  },
  {
    label: "Key Project",
    value: "SleepLyfe",
    desc: "Patient Workflow Design",
  },
  {
    label: "Documents Written",
    value: "20+",
    desc: "FRDs, SRS, BRDs, User Stories",
  },
  {
    label: "Domains Served",
    value: "6+",
    desc: "Healthcare, ERP, Digital, Mobile",
  },
]
