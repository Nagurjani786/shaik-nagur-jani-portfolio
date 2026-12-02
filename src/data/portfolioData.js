// ============================================================
// portfolioData.js — ALL content for the portfolio lives here.
// Components only read from this file.
// ============================================================

export const personalInfo = {
  name: "SHAIK NAGUR JANI",
  brandName: "SHAIK NAGUR JANI",
  role: "Java Full Stack Engineer",
  city: "Narasaraopet, India",
  timezone: "Asia/Kolkata", // IANA timezone used by the live clock in the HUD
  email: "nagurjanishaik779@gmail.com",
  phone: "8106559861",
  availability:
    "Open to Full-Time Opportunities and Internship Roles | Available for Immediate Joining | Interested in Software Development, Java Full Stack, and Backend Engineering.",
};

export const academy = {
  name: "TAP Academy",
  url: "https://thetapacademy.com/",
};

export const socialLinks = {
  github: "https://github.com/Nagurjani786",
  linkedin: "https://www.linkedin.com/in/nagur-jani-shaik-76212b318/",
  instagram: "",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const heroContent = {
  eyebrow: "PORTFOLIO — 2026",
  intro:
    "I design and develop scalable, reliable web applications using Java, Spring Boot, React, and MySQL—from backend architecture to seamless user experiences.",
  statusLines: [
    "Building with Java & Spring Boot",
    "Developing Full Stack Applications",
    "Continuously Learning & Growing",
  ],
  ctaPrimary: { label: "View projects", href: "#projects" },
  ctaSecondary: { label: "Get in touch", href: "#contact" },
};

export const aboutContent = {
  label: "01 / About",
  heading: "Engineering scalable apps, end to end.",
  paragraph:
    "I am a passionate Software Developer focused on building scalable and user-friendly web applications, sharpening my skills in the placement training program at TAP Academy. I have hands-on experience with Java, Spring Boot, React, MySQL, and REST API development through practical projects. I enjoy solving problems, learning new technologies, and turning rough ideas into real-world applications while seeking full-time software engineering and internship opportunities.",
  stats: [
    { value: 4, suffix: "+", label: "Projects Built" },
    { value: 8, suffix: "+", label: "Core Technologies" },
    { value: 2025, suffix: "", label: "Software Engineering Graduate" },
  ],
};

export const skillGroups = [
  { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "React"] },
  { title: "Backend", items: ["Java", "Spring Boot", "JDBC", "Hibernate"] },
  { title: "Database", items: ["MySQL", "SQL"] },
  { title: "Tools", items: ["Git", "GitHub", "Maven", "Postman", "Eclipse"] },
];

export const projects = [
  {
    id: "project-1",
    number: "01",
    title: "Fashion Store",
    description:
      "Full-stack e-commerce application with product browsing, filtering, and order management.",
    tags: ["JAVA","JDBC","MYSQL", "SERVLETS","JAVASCRIPT"],
    year: "2026",
    liveUrl: "",
    githubUrl: "https://github.com/Nagurjani786/FashionStore",
  },
  {
    id: "project-2",
    number: "02",
    title: "Wanderly AI Planner",
    description:
      "AI-powered travel planning application that generates personalized travel recommendations.",
    tags: ["React", "Vite", "Google Gemini API"],
    year: "2026",
    liveUrl: "https://wanderly-ai-planner.netlify.app/",
    githubUrl: "https://github.com/Nagurjani786/wanderly-ai-travel-planner",
  },
  {
    id: "project-3",
    number: "03",
    title: "Food Delivery Web Application",
    description:
      "Food ordering application with an interactive interface and restaurant browsing.",
    tags: ["React", "JavaScript", "CSS"],
    year: "2026",
    liveUrl: "https://my-food-app-project.netlify.app/",
    githubUrl: "https://github.com/Nagurjani786/FoodApp",
  },
  {
    id: "project-4",
    number: "04",
    title: "Movie Ticket Booking Application",
    description:
      "Movie discovery and ticket booking interface integrated with TMDB API.",
    tags: ["React", "JavaScript", "TMDB API"],
    year: "2026",
    liveUrl: "https://my-movie-app-website.netlify.app/",
    githubUrl: "https://github.com/Nagurjani786/myCinemasApp",
  },
];

export const experience = [
  {
    period: "JUNE 2025 — DECEMBER 2025",
    role: "Java Developer Intern",
    org: "TAP Academy",
    description:
      "Full-stack Java development, data structures, AI, and interview preparation.",
  },
  {
    period: "2025",
    role: "B.Tech Graduate",
    org: "Tirumala Engineering College",
    description:
      "Completed undergraduate education and developed a foundation in technical problem-solving.",
  },
  {
  period: "2019 — 2021",
  role: "Intermediate (MPC)",
  org: "Vagdevi Junior College",
  description:
    "Completed Intermediate education with a focus on Mathematics, Physics, and Chemistry (MPC).",
},
{
  period: "2018 — 2019",
  role: "Secondary School Certificate (SSC)",
  org: "Sri Rama Krishna High School",
  description:
    "Completed secondary education, building a strong foundation in mathematics, science, and general academics.",
},
];

export const contactContent = {
  label: "04 / Contact",
  heading: "Let's build something.",
  note: "Have a role, a project or a question? Send a message — I reply within a day.",
};

export const footerContent = {
  tagline: "Designed & built by hand.",
};

// EmailJS — values come from .env.local (variables must start with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
