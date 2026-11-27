
/**
 * SINGLE SOURCE OF TRUTH
 * Edit this file to update your portfolio website.
 * Empty string "" = not provided yet.
 * Keep project links empty until they are verified.
 */

// ==============================
// TYPES
// ==============================

export type Category = "Full Stack" | "Frontend" | "AI/ML";

export interface Project {
  id: string;
  title: string;
  status: string;
  categories: Category[];
  summary: string;
  details: string;
  stack: string[];
  features: string[];
  note?: string;
  repo: string;
  demo: string;
}

export type Level = "confident" | "familiar";

export type ExpStatus =
  | "Completed"
  | "Offer received"
  | "Ongoing"
  | "To be confirmed";

// ==============================
// PROFILE
// ==============================

export const profile = {
  name: "Abhishek Vijay Badiger",
  initials: "AB",

  headline: "Final-Year BCA Student | Aspiring Full-Stack Developer",

  summary:
    "Final-year Bachelor of Computer Applications (BCA) student at KLE Society's BCA College, Bailhongal. Interested in full-stack development, software engineering and building practical web applications. Actively seeking software development internships and entry-level opportunities.",

  location: "Bailhongal, Belagavi, Karnataka, India",

  email: "abhishekbadigerwork1234@gmail.com",
  phone: "7676903063",

  github: "https://github.com/abhibadiger123",

  linkedin:
    "https://www.linkedin.com/in/abhishek-badiger-29b582331/",

  resume: "/resume.pdf",
  photo: "/Abhishek.jpeg",
};

// ==============================
// ABOUT
// ==============================

export const about = [
  "I am a final-year BCA student interested in full-stack development and software engineering. I enjoy building practical web applications and working across frontend interfaces, backend logic, APIs and databases.",

  "My technical interests include JavaScript, React, Node.js, Python, PHP, MySQL and MongoDB. Through academic work, internships and personal projects, I continue to strengthen my programming, debugging and problem-solving skills.",

  "I am looking forward to applying my knowledge in real-world projects, learning from experienced developers and growing as a software engineer.",
];

// ==============================
// TECHNICAL SKILLS
// ==============================

export const skills: {
  group: string;
  items: { name: string; level: Level }[];
}[] = [
  {
    group: "Programming Languages",
    items: [
      { name: "Java", level: "familiar" },
      { name: "Python", level: "familiar" },
      { name: "JavaScript", level: "familiar" },
      { name: "PHP", level: "familiar" },
      { name: "SQL", level: "familiar" },
    ],
  },

  {
    group: "Frontend Development",
    items: [
      { name: "HTML5", level: "confident" },
      { name: "CSS3", level: "confident" },
      { name: "React.js", level: "familiar" },
      { name: "Tailwind CSS", level: "familiar" },
    ],
  },

  {
    group: "Backend Development",
    items: [
      { name: "Node.js", level: "familiar" },
      { name: "Express.js", level: "familiar" },
      { name: "REST APIs", level: "familiar" },
    ],
  },

  {
    group: "Databases",
    items: [
      { name: "MySQL", level: "familiar" },
      { name: "MongoDB", level: "familiar" },
    ],
  },

  {
    group: "Developer Tools",
    items: [
      { name: "Git", level: "confident" },
      { name: "GitHub", level: "confident" },
      { name: "VS Code", level: "confident" },
      { name: "Postman", level: "familiar" },
    ],
  },

  {
    group: "Core Computer Science",
    items: [
      { name: "Object-Oriented Programming", level: "familiar" },
      { name: "DBMS", level: "familiar" },
      { name: "Data Structures and Algorithms", level: "familiar" },
      { name: "Debugging", level: "familiar" },
    ],
  },
];

// ==============================
// PROJECTS
// ==============================

export const projects: Project[] = [
  {
    id: "burnin",

    title: "BurnInGuard AI",

    status: "Hackathon Project",

    categories: ["AI/ML", "Full Stack"],

    summary:
      "AI-driven anomaly detection and explainable predictive intelligence for electronic component burn-in screening.",

    details:
      "BurnInGuard AI is a software demonstration that explores how machine learning can identify unusual patterns in electronic component burn-in readings. It combines a web dashboard, backend processing and explainable anomaly detection to help visualize flagged components.",

    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "MySQL",
      "Scikit-learn",
      "SHAP",
      "WebSockets",
    ],

    features: [
      "Component monitoring dashboard",
      "AI-based anomaly detection",
      "Explainable AI predictions",
      "Component-level details",
      "Alerts for unusual readings",
      "Live monitoring demonstration",
    ],

    note:
      "Uses synthetic demonstration data. Not certified or validated for production, industrial or safety-critical use.",

    repo: "https://github.com/abhibadiger123/BurnInGuard-AI.git",
    demo: "https://burninguard-ai.vercel.app/",
    
  },

  {
    id: "resume",

    title: "API Resume Analyzer",

    status: "Full Stack Project",

    categories: ["AI/ML", "Full Stack"],

    summary:
      "AI-assisted application for analyzing resumes through an API-based workflow.",

    details:
      "An AI resume analysis project designed to process resume information through an API and explore automated resume evaluation workflows.",

    stack: [
      "Python",
      "JavaScript",
      "REST APIs",
    ],

    features: [
      "Resume analysis workflow",
      "API-based processing",
      "Resume information extraction",
    ],

    note:
      "Add only verified functionality and performance claims. Live deployment and repository links are not yet provided.",

    repo: "https://github.com/abhibadiger123/APIRESUMEANALYSER.git",
    demo: "",
  },

  {
    id: "rentigo",

    title: "RentiGo",

    status: "In Development",

    categories: ["Full Stack"],

    summary:
      "A multi-role rental platform designed to connect customers, rental agencies and administrators.",

    details:
      "RentiGo is a full-stack rental platform project focused on managing rental services through separate customer, agency and administrator workflows.",

    stack: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
    ],

    features: [
      "Customer management",
      "Rental agency workflows",
      "Administrator dashboard",
      "Rental management functionality",
    ],

    note:
      "The project is under development. Features should be marked complete only after implementation and testing.",

    repo: "",
    demo: "",
  },

  {
    id: "sos",

    title: "Silent SOS",

    status: "Prototype",

    categories: ["Full Stack"],

    summary:
      "An emergency-assistance application concept for discreet location sharing and real-time alerts.",

    details:
      "Silent SOS explores how a web application can support discreet emergency notifications using location sharing, real-time communication and trusted contact workflows.",

    stack: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Leaflet",
      "Nodemailer",
    ],

    features: [
      "Location sharing",
      "Real-time communication",
      "Emergency notification workflow",
      "Trusted contact concept",
    ],

    note:
      "Student prototype, not a verified emergency service. Do not rely on it for actual emergency assistance.",

    repo: "",
    demo: "",
  },

  {
    id: "temp",

    title: "Temperature Converter",

    status: "Completed Internship Project",

    categories: ["Frontend"],

    summary:
      "A temperature conversion web application developed during the SkillCraft internship.",

    details:
      "A frontend application that converts temperature values between commonly used temperature units through a simple user interface.",

    stack: [
      "HTML5",
      "CSS3",
      "JavaScript",
    ],

    features: [
      "Temperature unit conversion",
      "User-friendly interface",
      "JavaScript-based calculations",
    ],

    repo: "",
    demo: "",
  },

  {
    id: "sudoku",

    title: "Sudoku Solver Pro",

    status: "Completed Internship Project",

    categories: ["Frontend"],

    summary:
      "A JavaScript-based Sudoku puzzle-solving application developed during the SkillCraft internship.",

    details:
      "A Sudoku solver project focused on solving number puzzles using programming logic and an interactive frontend.",

    stack: [
      "HTML5",
      "CSS3",
      "JavaScript",
    ],

    features: [
      "Sudoku puzzle interface",
      "Puzzle-solving logic",
      "Interactive user experience",
    ],

    repo: "",
    demo: "",
  },

  {
    id: "scraper",

    title: "Product-Scraper-Pro",

    status: "Completed Internship Project",

    categories: ["Full Stack"],

    summary:
      "A Python-based product data extraction project developed during the SkillCraft internship.",

    details:
      "Product-Scraper-Pro explores automated product information extraction from web pages using Python.",

    stack: [
      "Python",
      "Web Scraping",
    ],

    features: [
      "Product information extraction",
      "Automated data collection",
      "Structured product data processing",
    ],

    repo: "",
    demo: "",
  },
];

// ==============================
// EXPERIENCE / INTERNSHIPS
// ==============================

export const experience: {
  role: string;
  org: string;
  dates: string;
  status: ExpStatus;
  points: string[];
}[] = [
  {
    role: "Software Development Intern",

    org: "SkillCraft",

    dates: "Add verified internship dates",

    status: "Completed",

    points: [
      "Completed a one-month software development internship.",
      "Worked on Temperature Converter, Sudoku Solver Pro and Product-Scraper-Pro projects.",
      "Practised programming, project development and problem-solving.",
      "Received internship recognition and completion documentation.",
    ],
  },
];

// ==============================
// EDUCATION
// ==============================

export const education = [
  {
    title: "Bachelor of Computer Applications (BCA)",

    place:
      "KLE Society's BCA College, Bailhongal (Rani Channamma University, Belagavi)",

    when: "2024 – 2027",

    note: "Final Year | CGPA: 7.76/10",
  },

  {
    title: "Pre-University Course (PUC)",

    place: "Government PU College, Bailhongal",

    when: "2024",

    note: "80%",
  },

  {
    title: "Secondary School Leaving Certificate (SSLC)",

    place: "Morarji Desai Residential School, HaragapurGad",

    when: "2022",

    note: "84.96%",
  },
];

// ==============================
// LEADERSHIP & ACTIVITIES
// ==============================

export const leadership = [
  {
    role: "Joint Secretary",

    org:
      "Rotaract Club of KLE Society's BCA College, Bailhongal",

    note:
      "Contributing to club coordination, student activities and organizational responsibilities.",
  },
];
