export interface Project {
  id: string;
  title: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  challenges: string;
  lessonsLearned: string;
  screenshot?: string;
}

export interface TimelineItem {
  id: string;
  stage: string;
  title: string;
  description: string;
  date?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  date?: string;
  imageUrl: string;
}

export const heroData = {
  name: "Karthik A",
  role: "Software Engineer",
  company: "ThoughtFocus",
  location: "Bengaluru, India",
  experience: "1+ Year",
  subtitle: "Backend & Android Payment Systems",
  resumeUrl: "/resume/Karthik_A_Resume.pdf",
  githubUrl: "https://github.com/karthiksrb",
  linkedinUrl: "https://www.linkedin.com/in/karthik-a-028493297/",
  email: "karthikkathu456@gmail.com", // standard email placeholder
};

export const aboutTimeline: TimelineItem[] = [
  {
    id: "bca",
    stage: "BCA",
    title: "Bachelor of Computer Applications",
    description: "Built the academic foundation in computer science, software development, and database systems."
  },
  {
    id: "mca",
    stage: "MCA",
    title: "Master of Computer Applications",
    description: "Advanced studies in computer applications, system design, and software engineering methodologies."
  },
  {
    id: "academic-projects",
    stage: "Academic Projects",
    title: "Project Development",
    description: "Designed and implemented software systems, including medicinal plant identification and chatbots, applying programming theory to practice."
  },
  {
    id: "thoughtfocus",
    stage: "ThoughtFocus",
    title: "Software Engineer",
    description: "Joined ThoughtFocus, focusing on backend systems and robust enterprise solutions."
  },
  {
    id: "android-pos",
    stage: "Android POS",
    title: "Payment Systems Engineering",
    description: "Engineered and tested secure Android POS applications, EMV Level 2 kernel compliance, and ISO 8583 payment messaging integrations."
  },
  {
    id: "learning-fullstack",
    stage: "Learning Full Stack",
    title: "Expanding Technology Stack",
    description: "Mastering React, Next.js, TypeScript, and modern frontend tools to build comprehensive full-stack systems."
  },
  {
    id: "opportunities",
    stage: "Open to Opportunities",
    title: "Software Engineering Opportunities",
    description: "Actively seeking roles to solve complex systems challenges, build reliable backend systems, or develop payment and full-stack solutions."
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming",
    skills: ["Java", "Kotlin", "C#", "Python", "JavaScript", "TypeScript"]
  },
  {
    category: "Backend",
    skills: [".NET", "ASP.NET", "Spring Boot", "REST APIs"]
  },
  {
    category: "Android",
    skills: ["Android SDK", "Jetpack Compose", "MVVM"]
  },
  {
    category: "Payment",
    skills: ["EMV Level 2", "ISO 8583", "POS", "Certification Testing"]
  },
  {
    category: "Database",
    skills: ["SQL Server", "MySQL", "SQLite"]
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"]
  },
  {
    category: "Cloud & Tools",
    skills: ["AWS", "Git", "GitHub", "Linux", "Docker", "Postman"]
  },
  {
    category: "Testing & Debugging",
    skills: ["Functional Testing", "Regression Testing", "End-to-End Testing", "Production Debugging"]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    company: "ThoughtFocus",
    role: "Software Engineer",
    period: "2025 - Present",
    location: "Bengaluru, India",
    responsibilities: [
      "Designed and developed scalable backend architectures and robust REST APIs.",
      "Engineered secure and optimized Android applications utilizing modern design patterns.",
      "Conducted production debugging and root-cause analysis to resolve system defects.",
      "Executed comprehensive unit, integration, and end-to-end testing cycles.",
      "Collaborated in Agile development workflows to deliver high-quality software sprints.",
      "Analyzed and solved complex systems problems under strict timing and reliability requirements."
    ],
    technologies: ["Java", "Kotlin", ".NET", "ASP.NET", "Spring Boot", "Android SDK", "SQL Server", "Git", "Agile"]
  }
];

export const projectsData: Project[] = [
  {
    id: "chatbot",
    title: "BMSIT Smart Chatbot",
    overview: "An academic smart chatbot system developed to facilitate automated informational queries for BMSIT.",
    problem: "Details coming soon.",
    solution: "Details coming soon.",
    architecture: "Details coming soon.",
    technologies: ["Java", "Python", "Android SDK"],
    githubUrl: "https://github.com/karthiksrb",
    challenges: "Details coming soon.",
    lessonsLearned: "Details coming soon."
  },
  {
    id: "algo-visualizer",
    title: "Algorithm Visualizer",
    overview: "A desktop or web application designed to visually demonstrate the sorting, searching, and pathfinding processes of common algorithms.",
    problem: "Details coming soon.",
    solution: "Details coming soon.",
    architecture: "Details coming soon.",
    technologies: ["Java", "Swing" /* or equivalent */],
    githubUrl: "https://github.com/karthiksrb",
    challenges: "Details coming soon.",
    lessonsLearned: "Details coming soon."
  },
  {
    id: "medicinal-plant",
    title: "Medicinal Plant Identification",
    overview: "A software application leveraging image recognition or features classification to identify medicinal plants and output their properties.",
    problem: "Details coming soon.",
    solution: "Details coming soon.",
    architecture: "Details coming soon.",
    technologies: ["Python", "OpenCV"],
    githubUrl: "https://github.com/karthiksrb",
    challenges: "Details coming soon.",
    lessonsLearned: "Details coming soon."
  },
  {
    id: "lms",
    title: "Learning Management System",
    overview: "A comprehensive platform to manage academic modules, student enrollments, course content, and grading systems.",
    problem: "Details coming soon.",
    solution: "Details coming soon.",
    architecture: "Details coming soon.",
    technologies: [".NET", "ASP.NET", "SQL Server"],
    githubUrl: "https://github.com/karthiksrb",
    challenges: "Details coming soon.",
    lessonsLearned: "Details coming soon."
  }
];

export const certificatesData: Certificate[] = [
  {
    title: "Java Programming Masterclass",
    issuer: "Udemy / Online Provider",
    imageUrl: "/certificates/java_master_class.jpg"
  },
  {
    title: "Python Essentials",
    issuer: "Cisco Networking Academy",
    imageUrl: "/certificates/python_cisco.jpg"
  }
];
