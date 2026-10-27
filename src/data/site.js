export const SITE = {
  name: "Reverence Anietie Etuk",
  firstName: "Reverence",
  handle: "DirectorOfWealth",
  role: "Software Engineer",
  location: "Uyo, Akwa Ibom State, Nigeria",
  shortLocation: "Uyo, NG",
  timeZone: "Africa/Lagos",
  timeZoneLabel: "WAT",
  email: "reverencewealth005@gmail.com",
  availability: "Open to Full-Time Roles & Freelance",
  availabilityShort: "Full-time & freelance",
  siteUrl: import.meta.env.VITE_SITE_URL || "https://directorofwealth.vercel.app",
  resumeUrl: import.meta.env.VITE_RESUME_URL || "/resume-placeholder.pdf",
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || "",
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
