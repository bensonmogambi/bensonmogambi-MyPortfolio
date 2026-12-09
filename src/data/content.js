/**
 * All site content lives here. Edit this file to update the portfolio:
 * no component changes needed.
 *
 * Anything left as an empty string is hidden on the site rather than
 * shown as a broken link.
 */

export const site = {
  // Used for canonical URLs. Change it if you add a custom domain,
  // and update the same URL in index.html.
  url: "https://bensonmogambi.vercel.app",
};

export const profile = {
  name: "Benson Mogambi",
  title: "Full-stack Software Engineer",
  pitch: "I build web apps that businesses run on every day, with security and compliance built in.",
  location: "Nairobi, Kenya",
  photo: "/benson.webp",
  photoAlt: "Portrait of Benson Mogambi",
};

export const contact = {
  blurb:
    "Open to full-stack roles and freelance projects. Based in Nairobi, happy to work remotely.",
  email: "mogambibenson2@gmail.com",
  linkedin: "https://www.linkedin.com/in/benson-mogambi-a5b201213/",
  github: "https://github.com/bensonmogambi",
  // WhatsApp number in international format, digits only (254 + number without the leading 0).
  whatsapp: "254759194307",
  cv: "https://docs.google.com/document/d/10K49-URUHrRGKA-DudbYYxf4IBRka_W-/edit?usp=sharing",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const about = [
  "I build web applications that real businesses run on every day, from React interfaces to Node.js and MongoDB back ends.",
  "I'm also a cybersecurity trainer, and I'm studying law, so I bring security and compliance thinking to the software I ship.",
];

/** Short "right now" list under the About text. */
export const now = [
  { label: "Teaching", text: "Cybersecurity at GoldenTech College" },
  { label: "Running", text: "Derman POS, in daily production" },
];

/** Line items printed on the thermal receipt in the About section. */
export const receipt = {
  header: "BENSON MOGAMBI",
  subheader: "FULL-STACK / NAIROBI",
  items: [
    { name: "REACT + VITE", code: "UI" },
    { name: "NODE.JS + EXPRESS", code: "API" },
    { name: "PYTHON + DJANGO", code: "API" },
    { name: "MONGODB", code: "DB" },
    { name: "DEXIE.JS / INDEXEDDB", code: "SYNC" },
    { name: "WORKBOX PWA", code: "OFFLINE" },
    { name: "M-PESA DARAJA", code: "PAY" },
    { name: "TOKEN ROTATION", code: "AUTH" },
    { name: "OWASP TOP 10", code: "SEC" },
  ],
  total: "SHIPPED",
  footer: "THANK YOU. COME AGAIN.",
};

export const skills = [
  {
    group: "Front end",
    items: ["React", "TypeScript", "JavaScript", "Vite", "HTML/CSS", "SCSS design tokens", "Tailwind CSS", "Bootstrap", "Chart.js"],
  },
  {
    group: "Back end",
    items: ["Node.js", "Express", "Python", "Django", "MongoDB", "MySQL", "PostgreSQL", "REST APIs", "M-Pesa Daraja API", "Google Maps API", "QuickBooks", "C"],
  },
  {
    group: "Offline and auth",
    items: ["Progressive Web Apps", "Workbox", "Dexie.js (IndexedDB)", "JWT refresh rotation", "Axios interceptors", "Role-based access"],
  },
  {
    group: "Security and more",
    items: ["OWASP Top 10", "Web security", "Ethical hacking", "DVWA", "TryHackMe", "Linux", "Git and GitHub", "PyTest", "Vercel", "Agile/Scrum", "AI/ML integration"],
  },
];

/**
 * Experience timeline. `details` show when a card is expanded.
 * Leave `period` empty if you'd rather not show dates.
 */
export const experience = [
  {
    role: "Cybersecurity Trainer",
    org: "GoldenTech College",
    period: "Mar 2026 – Present",
    summary: "Practical training in networking, Linux, ethical hacking and web security.",
    details: [
      "Deliver hands-on training in networking, Linux, ethical hacking and web security, including the OWASP Top 10, SQL injection and XSS.",
      "Build lab exercises on DVWA and TryHackMe that recreate real attack and defence scenarios.",
      "Assess students through practical projects, CTF-style challenges and penetration test reports.",
      "Mentor students on security tools, career paths and industry best practice.",
    ],
    tags: ["OWASP Top 10", "Linux", "DVWA", "TryHackMe"],
  },
  {
    role: "Full-stack Software Engineer",
    org: "SolfaTech",
    period: "Jul 2021 – Present",
    summary: "Freelance, part-time and remote, for a software agency that supports startups.",
    details: [
      "Built and deployed 15+ custom web applications for startups on the MERN stack.",
      "Designed RESTful APIs and integrated third-party services for scalable business applications.",
      "Delivered with Git-based workflows and agile methods, consistently meeting or beating deadlines.",
    ],
    tags: ["MongoDB", "Express", "React", "Node.js", "REST APIs"],
  },
  {
    role: "Software Engineer",
    org: "Ciriz Digital Services",
    period: "Aug 2023 – Jul 2026",
    summary: "Tech solutions for transport and financial systems in Nairobi.",
    details: [
      "Engineered a Python/Django back end for a bus ticket booking system, cutting 15 seconds from every booking and improving efficiency by 20%.",
      "Integrated the Google Maps API for real-time location tracking and route optimisation.",
      "Implemented Safaricom M-Pesa Daraja payments, reducing transaction failures by 15%.",
      "Automated HR and accounting (QuickBooks) with MySQL, reducing system errors by 25% and streamlining payroll.",
      "Built a receipt system for customer identification and reservation checks, raising satisfaction by 15% and cutting complaints by 10%, tested with PyTest.",
    ],
    tags: ["Python", "Django", "M-Pesa Daraja", "Google Maps API", "MySQL", "PyTest"],
  },
  {
    role: "Software Engineer Intern",
    org: "Kenya National Library Service",
    period: "Nov 2022 – Aug 2023",
    summary: "Digital services for a government institution offering digital and physical libraries.",
    details: [
      "Designed and deployed a book recommendation system, increasing checkouts by 15% and engagement by 25%.",
      "Gamified the children's e-learning platforms, lifting interaction by 40% and site visits by 30%.",
      "Resolved technical issues within an hour on average, cutting downtime by 20%.",
    ],
    tags: ["Recommendation systems", "E-learning", "Support"],
  },
  {
    role: "Machine Learning Engineer",
    org: "Omdena",
    period: "Jan 2023 – Apr 2023",
    summary: "Remote, on a global AI collaboration platform for real-world challenges.",
    details: [
      "Contributed to an AI-driven workout app whose personalised recommendations raised engagement by 35% and cut churn by 20%.",
      "Improved model accuracy through feature engineering, data preprocessing and iterative training.",
      "Worked with an international distributed team through sprint reviews and model evaluation cycles.",
    ],
    tags: ["Python", "Machine learning", "Feature engineering"],
  },
];

export const education = [
  {
    course: "Software Engineering, Full-stack",
    school: "ALX Africa",
    period: "May 2022 – May 2023",
    note: "12-month programme: Python, data structures and algorithms, REST APIs, Linux and system engineering, database architecture and Git.",
    status: "",
  },
  {
    course: "Web Development, Python and Django",
    school: "eMobilis Technology Institute",
    period: "Oct 2024 – Dec 2024",
    note: "Built a CRUD web app with MySQL, a responsive Bootstrap front end and M-Pesa Daraja integration.",
    status: "",
  },
];

/** The featured case study. */
export const featured = {
  name: "Derman POS",
  aka: "PharmaPOS",
  tagline: "A pharmacy point-of-sale and management system in daily production at Derman Pharmacy, Ndwaru branch.",
  demo: "https://derman-pos-app.vercel.app",
  repo: "", // add a GitHub URL if the code is public
  stack: ["React", "Vite", "SCSS design tokens", "Node.js", "Express", "MongoDB", "Dexie.js", "Workbox"],
  problem:
    "A busy pharmacy counter can't stop when the internet does. Cashiers need to keep selling through outages, stay signed in for a whole shift, and print receipts on the spot, while the owner needs trustworthy sales numbers per cashier, per invoice and per item.",
  built: [
    { title: "Offline-first PWA", text: "Sales are written to IndexedDB with Dexie.js and synced when the connection returns. Workbox caches the app shell, so the till loads even with no network." },
    { title: "Silent token rotation", text: "An Axios refresh queue renews access tokens in the background and replays waiting requests, so cashiers are never logged out mid-sale." },
    { title: "Point of sale and inventory", text: "Real-time cart, OTC / RX / DDA drug categories and inventory tracking across 390+ products." },
    { title: "Role-based sales reports", text: "Cashiers see their own sales; admins see everything, per invoice and per item, with daily revenue dashboards." },
    { title: "Thermal receipt printing", text: "Every sale closes with a printed thermal receipt at the counter." },
    { title: "Live staff leaderboard", text: "A MongoDB aggregation pipeline ranks staff sales in real time." },
    { title: "Token-based design system", text: "SCSS design tokens drive the whole UI, with light and dark themes that switch automatically." },
    { title: "Built to grow", text: "A modular architecture ready for laboratory and general-practice modules." },
  ],
  result:
    "Derman POS runs the counter at Derman Pharmacy's Ndwaru branch every day. Sales continue through internet drops, cashiers stay signed in for the whole shift, and sales reports are ready by role, invoice and item.",
  // How a sale travels through the system (shown as a small diagram).
  flow: ["Sale at the till", "IndexedDB via Dexie.js", "Sync when online", "Express API", "MongoDB"],
};

/**
 * Other projects. Add `live` URLs when you have them.
 */
export const projects = [
  {
    name: "Chama OS",
    description:
      "Digital chama and investment platform for community savings groups: contributions, loans, merry-go-round payouts and governance, with a 5-factor credit score (300–850) for loan decisions, financial dashboards, member voting and diaspora support.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Chart.js", "JWT"],
    live: "",
    repo: "https://github.com/bensonmogambi/Chama-App",
    status: "",
  },
  {
    name: "Zabwina Electricals",
    description:
      "Website for an electrical engineering firm in Kenya, covering tenders, maintenance services and product sales.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive design"],
    live: "",
    repo: "https://github.com/bensonmogambi/Zabwina-Electricals",
    status: "",
  },
  {
    name: "ChainBreak Cycles",
    description:
      "Storefront for a Nairobi bike business selling ex-UK and ex-US spare parts, with a home repair service.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive design"],
    live: "",
    repo: "https://github.com/bensonmogambi/ChainBreaker",
    status: "",
  },
  {
    name: "Ogega Foundation",
    description:
      "Homeschooling and tutoring website with an admin panel for tracking students and follow-ups.",
    tags: ["Admin panel", "Student tracking"],
    live: "",
    repo: "",
    status: "In progress",
  },
];
