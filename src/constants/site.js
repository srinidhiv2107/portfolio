// Facts about the site and its owner. Read by the app, by vite.config.js (head tags, sitemap)
// and by the prerender step, so keep it plain JS with no imports.
export const SITE = {
  url: "https://srinidhiv.dev",
  name: "Srinidhi V",
  role: "Software Developer",
  // Normal sentence case here: this is what search results and link previews show.
  description:
    "Portfolio of Srinidhi V, a software developer at Thoughtworks from Mysuru, India. Explore projects, professional experience, and a passion for problem-solving.",
  image: {
    path: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "Srinidhi V, software developer.",
  },
};

export const PROFILES = {
  linkedin: "https://www.linkedin.com/in/srinidhiv21/",
  github: "https://github.com/srinidhiv2107",
  leetcode: "https://leetcode.com/u/srinidhiV2107/",
  hackerrank: "https://www.hackerrank.com/profile/srinidhi01nov",
};

// Facts for the structured data (JSON-LD).
export const PERSON = {
  description:
    "Software developer at Thoughtworks, based in Mysuru, India. Passionate about problem-solving, building thoughtful software, exploring new technologies, and bringing ideas to life.",
  employer: "Thoughtworks",
  university: "The National Institute of Engineering, Mysuru",
  knowsAbout: [
    "Data Structures and Algorithms",
    "C++",
    "Python",
    "JavaScript",
    "TypeScript",
    "Full-Stack Development",
    "React",
    "Claude Code",
  ],
};

// The sections of the single page, in order; each is a tab. Each also has its own URL, prerendered
// so that it opens the page at that section; search engines are pointed at "/". To add a section,
// add an entry here and its component in MainContent.jsx.
export const PAGES = [
  {
    section: "about",
    path: "/",
    title: `${SITE.name} - ${SITE.role}`,
    description: SITE.description,
  },
  {
    section: "experience",
    path: "/experience/",
    title: `Experience - ${SITE.name}`,
    description:
      "Experience and education of Srinidhi V: software developer at Thoughtworks, former intern at Elementure and Rexsatronix, B.E. in Computer Science, NIE Mysuru.",
  },
  {
    section: "projects",
    path: "/projects/",
    title: `Projects - ${SITE.name}`,
    description:
      "Projects by Srinidhi V: React web apps with Express, Django or Spring Boot backends, each with screenshots plus a live site or the source code.",
  },
];

// Shown for any other URL. GitHub Pages serves the prerendered 404.html for them.
export const NOT_FOUND = {
  section: null,
  path: "/404.html",
  title: `Page not found - ${SITE.name}`,
  description: "This page does not exist. Head back to the portfolio of Srinidhi V.",
  noindex: true,
};
