// Central content file for the portfolio.
// Edit values here to update the site — no need to touch component markup.

export const personal = {
  name: "Jeeva S",
  firstName: "Jeeva",
  role: "Information Technology Student",
  tagline: "Data Analytics | Web Development",
  location: "Karur, Tamil Nadu, India",
  email: "jeevasharish@gmail.com",
  phone: "+91 7010940358",
  // TODO: replace with your real LinkedIn/GitHub profile URLs — the resume only
  // showed link text ("Jeeva's LinkedIn" / "Jeeva's GitHub"), not the actual URLs.
  linkedin: "#",
  github: "#",
  leetcode: "https://leetcode.com/u/jeevasharis/",
  resumeUrl: "/resume/Jeeva-S-Resume.pdf",
  objective:
    "Motivated Information Technology student passionate about data analytics and web development. I'm looking for a chance to sharpen my technical skills and make meaningful contributions to a team.",
  aboutParagraphs: [
    "I'm Jeeva, a final-year B.Tech Information Technology student at Dr. Mahalingam College of Engineering and Technology, Pollachi (Anna University, Chennai), with a 7.2 CGPA through my 5th semester.",
    "I'm drawn to the data side of software — turning raw datasets into dashboards and insights with Python, Power BI, and Tableau — while staying hands-on with web development through projects like a diet-recommendation chatbot and a bus ticket booking system. I got to apply these skills professionally during a data analytics internship at Appin Technology, building interactive dashboards from real datasets.",
    "I communicate clearly, enjoy analytical problem-solving, and pick up new tools quickly. I'm looking for an entry-level opportunity in data analytics or web development where I can keep building and learning.",
  ],
};

export const skills = {
  programming: [
    { name: "Python" },
    { name: "Java" },
  ],
  tools: [
    { name: "Excel" },
    { name: "Power BI" },
    { name: "Tableau" },
    { name: "MySQL" },
    { name: "NumPy" },
    { name: "Pandas" },
  ],
  interests: ["Data Analytics", "Data Science", "Web Development"],
  soft: ["Communication", "Problem Solving", "Adaptability"],
};

export const projects = [
  {
    id: "smart-swiggy-clone",
    title: "Smart Swiggy Clone",
    period: "Sep 2025 – Dec 2025",
    description:
      "A Swiggy-style food ordering interface featuring a built-in diet bot that recommends meals based on the user's body metrics and preferences.",
    features: [
      "Swiggy Diet Bot: a floating chatbot that collects weight, height, and diet type to suggest meals by BMI",
      "Dark/light mode and mood-based food suggestions",
      "Scrollable chat UI with order-page redirection integration",
    ],
    tech: ["JavaScript", "Chatbot Design", "UI/UX"],
    github: "#",
    demo: "",
  },
  {
    id: "bus-ticket-system",
    title: "Bus Ticket Management System",
    period: "May 2024 – Jun 2024",
    description:
      "A software application that automates bus ticket booking end-to-end, covering seat selection, schedule management, payments, and admin control.",
    features: [
      "Seat selection and schedule management",
      "Integrated payments flow",
      "Admin control panel for improved efficiency and user experience",
    ],
    tech: ["Java", "MySQL"],
    github: "#",
    demo: "",
  },
];

export const internship = {
  role: "Data Analytics Intern",
  company: "Appin Technology",
  location: "Coimbatore",
  duration: "June 2025",
  points: [
    "Analyzed datasets using Python (Pandas, NumPy) to extract insights and trends",
    "Created interactive dashboards using Power BI and Tableau for data visualization",
  ],
};

export const education = [
  {
    degree: "Bachelor of Technology — Information Technology",
    school: "Dr. Mahalingam College of Engineering and Technology, Pollachi (Anna University, Chennai)",
    duration: "2023 – 2027",
    detail: "CGPA: 7.2 (through 5th semester)",
  },
  {
    degree: "HSC (Higher Secondary Certificate)",
    school: "Little Angels English Higher Secondary School, Karur",
    duration: "2022 – 2023",
    detail: "ISC Percentage: 79.6%",
  },
  {
    degree: "SSLC",
    school: "Little Angels English Higher Secondary School, Karur",
    duration: "2020 – 2021",
    detail: "ICSE Percentage: 69.83%",
  },
];

export const certifications = [
  {
    title: "Environmental Impact Assessment",
    org: "NPTEL",
    duration: "April 2025",
  },
  {
    title: "DevOps Certification",
    org: "Simplilearn",
    duration: "Aug 2024",
  },
];

export const achievements = [
  "Active Participant — BrainByte, Idea Pitching, Tech Escape (April 2025)",
  "TECHNOFETE'25, Dr. Mahalingam College of Engineering and Technology (April 2025)",
];

export const extracurricular = [
  "Active member of the SMT Club",
  "Active member of the Football team",
];
