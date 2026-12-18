const CONTACT_EMAIL = "reverencewealth005@gmail.com";

export const SITE = {
  name: "Reverence Anietie Etuk",
  firstName: "Reverence",
  handle: "DirectorOfWealth",
  role: "Full-Stack Software Engineer",
  location: "Uyo, Akwa Ibom State, Nigeria",
  shortLocation: "Uyo, NG",
  timeZone: "Africa/Lagos",
  timeZoneLabel: "WAT",
  email: CONTACT_EMAIL,
  availability:
    "Open to full-time software engineering opportunities and freelance engagements",
  availabilityShort: "Full-time opportunities & freelance engagements",
  siteUrl: import.meta.env.VITE_SITE_URL || "https://directorofwealth.vercel.app",
  // TODO: Replace the placeholder résumé PDF with Reverence's current résumé
  // before production release. Do not link a fabricated résumé.
  resumeUrl: import.meta.env.VITE_RESUME_URL || "/resume-placeholder.pdf",
  contactEndpoint:
    import.meta.env.VITE_CONTACT_ENDPOINT ||
    `https://flowform.to/${CONTACT_EMAIL}`,
};

export const NAV = [
  { id: "home", label: "Home", number: "01" },
  {
    id: "background",
    label: "Background",
    number: "02",
    children: [
      { id: "about", label: "About", number: "02" },
      { id: "stack", label: "Stack", number: "03" },
      { id: "experience", label: "Experience", number: "04" },
    ],
  },
  { id: "projects", label: "Projects", number: "05" },
  { id: "contact", label: "Contact", number: "06" },
];

export const BACKGROUND_LINKS = NAV.find((item) => item.id === "background").children;

export const SECTION_IDS = [
  "home",
  "about",
  "stack",
  "experience",
  "projects",
  "contact",
];

export const PROJECTS = [
  {
    id: "01",
    name: "Beacon",
    kicker: "Community safety",
    platform: "Netlify",
    liveUrl: "https://beacon-watch.netlify.app/",
    repoUrl: "https://github.com/DirectorofWealth/Beacon.git",
    image: "/images/project_screenshots/beacon.png",
    summary:
      "Beacon is a community safety platform designed for residents, patrol officers, and estate administrators. It centralises incident reporting, patrol visibility, and targeted emergency notifications to support coordinated neighbourhood safety management.",
    tags: ["Community safety", "Incident reporting", "Patrol dashboard"],
    accent: "gold",
  },
  {
    id: "02",
    name: "Nspire",
    kicker: "Quote discovery",
    platform: "Vercel",
    liveUrl: "https://nspire-zeta.vercel.app/",
    repoUrl: "https://github.com/DirectorofWealth/Nspire.git",
    image: "/images/project_screenshots/nspire.png",
    summary:
      "Nspire is a minimalist quote-discovery application that allows users to browse and highlight selected quotes. Built with React and the DummyJSON API, it provides a focused reading experience with interactive quote-selection features.",
    tags: ["React", "DummyJSON", "Quote discovery"],
    accent: "blue",
  },
  {
    id: "03",
    name: "Haze",
    kicker: "Weather dashboard",
    platform: "Vercel",
    liveUrl: "https://hazze.vercel.app/",
    repoUrl: "https://github.com/DirectorofWealth/Haze.git",
    image: "/images/project_screenshots/haze.png",
    summary:
      "Haze is a weather dashboard that enables users to retrieve current weather information for different locations. It integrates the Open-Meteo geocoding and forecast APIs to display temperature, feels-like temperature, wind speed, humidity, and cloud cover.",
    tags: ["Open-Meteo", "Geocoding", "Forecast API"],
    accent: "emerald",
  },
];

export const STACK_GROUPS = [
  {
    title: "Languages, frontend & backend",
    label: "Build",
    description:
      "JavaScript and Go for application logic, React for interfaces, and Node.js with Express.js for backend services.",
    note: "React is my primary frontend technology. Node.js, Express.js, and Go are areas I am actively developing.",
    icon: "code",
    accent: "gold",
    items: ["JavaScript", "Go", "React", "Node.js", "Express.js"],
  },
  {
    title: "Databases & cloud services",
    label: "Store",
    description:
      "PostgreSQL and MongoDB for relational and document data, with Firebase providing managed backend services.",
    note: "PostgreSQL and Firebase reflect practical project experience.",
    icon: "database",
    accent: "blue",
    items: ["PostgreSQL", "MongoDB", "Firebase"],
  },
  {
    title: "Cloud & deployment",
    label: "Ship",
    description:
      "From a local build to a live URL, covering environments, hosting, and deployment.",
    icon: "cloud",
    accent: "blue",
    items: ["AWS", "Vercel", "Netlify"],
  },
];

export const SOCIALS = [
  {
    label: "GitHub",
    handle: "@DirectorofWealth",
    href: "https://github.com/DirectorofWealth",
    icon: "github",
  },
  {
    label: "X",
    handle: "@DirectofWealth",
    href: "https://x.com/DirectofWealth",
    icon: "x",
  },
  {
    label: "Facebook",
    handle: "Reverence Etuk",
    href: "https://web.facebook.com/wea.lth.567891",
    icon: "facebook",
  },
];

export const EXPERIENCE = [
  {
    id: "01",
    role: "Independent Full-Stack Software Engineer",
    org: "Freelance & personal products",
    period: "Present",
    status: "Current",
    type: "Independent",
    location: "Remote",
    summary:
      "I independently manage the development lifecycle of selected projects, covering requirements analysis, interface development, API integration, data modelling, testing, and deployment.",
    bullets: [
      "Researched, designed, and developed Beacon, a community safety application, from initial requirements through testing and deployment. Integrated an existing backend API originally developed by a Senior Software Engineer and implemented JWT-based authentication and role-based authorisation workflows across resident, patrol-officer, and administrator roles.",
      "Delivered role-specific workflows for incident reporting and status updates, patrol checkpoints, and targeted alerts through a centralised API client.",
      "Developed Nspire, a quote-discovery application using React and the DummyJSON API, featuring interactive quote browsing and a dedicated quote-highlighting functionality.",
      "Developed Haze, a weather dashboard that integrates Open-Meteo’s geocoding and weather forecast APIs to retrieve and display location-specific weather information.",
      // "[Add verified project outcome or measurable impact]",
    ],
    tags: ["React", "REST APIs", "JWT authentication", "PostgreSQL", "Firebase"],
  },
  {
    id: "02",
    role: "Software Engineering Intern",
    org: "Rad5 Tech Hub",
    period: "Completed",
    status: "Completed",
    type: "Internship",
    location: "Uyo, Akwa Ibom State, Nigeria",
    summary:
      "Collaborated with fellow developers on practical software projects while gaining exposure to software development workflows, version control, and collaborative engineering practices.",
    bullets: [],
    tags: ["JavaScript", "Git", "Team collaboration"],
  },
];

export const EDUCATION = {
  degree: "B.Sc. Computer Science — in progress",
  school: "University of Uyo",
  location: "Uyo, Akwa Ibom State, Nigeria",
};

export const NOW = {
  label: "Now",
  date: "December 2026",
  detail:
    "I am currently developing a Go-based service for scheduling recurring jobs, deepening my understanding of database indexing and query optimisation, and exploring full-time opportunities in software engineering.",
};

export const FOCUS = [
  "React interfaces",
  "PostgreSQL and Firebase",
  "API development",
  "Database modelling",
];

export const PROJECT_TYPES = [
  "Full-time opportunity",
  "Freelance engagement",
  "Collaboration",
  "Something else",
];
