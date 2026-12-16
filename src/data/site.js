const CONTACT_EMAIL = "reverencewealth005@gmail.com";

export const SITE = {
  name: "Reverence Anietie Etuk",
  firstName: "Reverence",
  handle: "DirectorOfWealth",
  role: "Software Engineer",
  location: "Uyo, Akwa Ibom State, Nigeria",
  shortLocation: "Uyo, NG",
  timeZone: "Africa/Lagos",
  timeZoneLabel: "WAT",
  email: CONTACT_EMAIL,
  availability: "Open to Full-Time Roles & Freelance",
  availabilityShort: "Full-time & freelance",
  siteUrl: import.meta.env.VITE_SITE_URL || "https://directorofwealth.vercel.app",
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
      "A community safety platform connecting residents, patrol officers, and estate administrators. Structured incident reporting, live patrol visibility, and targeted emergency alerts, wrapped in a shared production interface.",
    tags: ["Community safety", "Incident reporting", "Patrol ops"],
    accent: "gold",
  },
  {
    id: "02",
    name: "Nspire",
    kicker: "Quote machine",
    platform: "Vercel",
    liveUrl: "https://nspire-zeta.vercel.app/",
    repoUrl: "https://github.com/DirectorofWealth/Nspire.git",
    image: "/images/project_screenshots/nspire.png",
    summary:
      "Quiet Words, a minimal quote machine for browsing and featuring a curated set of quotes. Built with React and DummyJSON, with a focused reading layout and instant 'feature this quote' interactions.",
    tags: ["React", "DummyJSON", "Editorial UI"],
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
      "A city weather app for discovering conditions anywhere. Search a city to see temperature, feels-like, wind, humidity, and cloud cover in a clean, glanceable layout.",
    tags: ["Weather", "City search", "Open-Meteo"],
    accent: "emerald",
  },
];

export const STACK_GROUPS = [
  {
    title: "Languages & frameworks",
    label: "Build",
    description:
      "The tools I reach for to shape interfaces, APIs, and the layers between them.",
    icon: "code",
    accent: "gold",
    items: ["JavaScript", "React.js", "Node.js", "Express.js", "Go"],
  },
  {
    title: "Databases & BaaS",
    label: "Store",
    description:
      "Data modelling, persistence, and the backend services that keep products moving.",
    icon: "database",
    accent: "blue",
    items: ["PostgreSQL", "MongoDB", "Firebase"],
  },
  {
    title: "Cloud & deployment",
    label: "Ship",
    description:
      "From a local build to a working URL—environments, hosting, and delivery.",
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
    role: "Independent Full-Stack Engineer",
    org: "Freelance & personal products",
    period: "Present",
    status: "Current",
    type: "Independent",
    location: "Remote",
    summary:
      "Independent product work: I scope the build, write the front end and APIs, model the data, and take it to production.",
    bullets: [
      "Built Beacon's incident reporting, patrol dashboard, and alert broadcast flows on React against a REST API with role-aware access.",
      "Built Nspire's quote browsing and feature-one-quote interaction on React and DummyJSON, with a reading layout that keeps the quote first.",
      "Built Haze's city search and weather dashboard on the Open-Meteo geocoding and forecast APIs.",
    ],
    tags: ["React", "Node.js", "Express", "Go", "PostgreSQL", "Firebase", "AWS"],
  },
  {
    id: "02",
    role: "Software Engineering Intern",
    org: "Rad5 Tech Hub",
    period: "Completed",
    status: "Completed",
    type: "Internship",
    location: "Uyo, Nigeria",
    summary:
      "Worked alongside other builders on practical software projects and the production workflows around them.",
    bullets: [
      "Contributed to project work inside a technology hub and learned how features move from a local build to a deployed product.",
    ],
    tags: ["JavaScript", "Git", "Team workflow"],
  },
];

export const EDUCATION = {
  degree: "B.Sc. Computer Science",
  school: "University of Uyo",
  location: "Uyo, Akwa Ibom State, Nigeria",
};

export const NOW = {
  label: "Now",
  date: "December 2026",
  detail:
    "This month I'm shipping a Go service for scheduling recurring jobs, digging into database indexing patterns, and looking for full-time product engineering roles.",
};

export const FOCUS = [
  "Full-stack product engineering",
  "React interfaces",
  "Node & Go APIs",
  "Data modelling",
];

export const PROJECT_TYPES = [
  "Full-time role",
  "Freelance project",
  "Collaboration",
  "Something else",
];
