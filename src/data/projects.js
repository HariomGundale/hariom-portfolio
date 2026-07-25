/**
 * Project data. `liveUrl` is intentionally null until a project is actually
 * deployed — never point it at the GitHub repo, that's what `githubUrl` is
 * for. Deploy on Vercel/Render/Netlify and fill it in.
 */
export const projects = [
  {
    id: "portfolio",
    slug: "portfolio",
    title: "This Portfolio",
    summary:
      "Personal site built to be a working full-stack sample: a real Next.js App Router codebase with a live serverless API route, not just static pages.",
    problem:
      "Needed a portfolio that could also serve as proof of backend ability — most student portfolios are frontend-only, so I wanted at least one real server-side integration rather than a static contact 'form' that goes nowhere.",
    myRole:
      "Designed and built the entire codebase solo: routing, component architecture, the contact API route, and the design system.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Resend API"],
    features: [
      "App Router with per-page metadata, sitemap, and robots.txt",
      "Working contact form backed by a serverless API route (Resend email delivery)",
      "Reusable component system (buttons, cards, section layout) instead of one-off styling per page",
    ],
    challenges:
      "Keeping the contact form functional end-to-end (client validation, API route, third-party email delivery, and user-facing success/error states) instead of a form that only looks real.",
    whatIWouldImprove:
      "Add a project-view analytics counter and swap in real screenshots/case studies as I ship more substantial projects.",
    backend: true,
    database: false,
    auth: false,
    responsive: true,
    deployment: true,
    status: "live",
    liveUrl: "https://hariomportfolio21.vercel.app",
    githubUrl: "https://github.com/HariomGundale/Portfolio",
  },
  {
    id: "movie-info-app",
    slug: "movie-info-app",
    title: "Movie Info App",
    summary:
      "A React app for searching movies and viewing details — title, year, plot, rating — pulled live from the OMDb API.",
    problem:
      "Wanted hands-on practice consuming a third-party REST API and managing async state (loading, empty, error) cleanly in React, without a UI library doing it for me.",
    myRole: "Solo build — UI, API integration, and state handling.",
    techStack: ["React", "Fetch/Axios", "OMDb API", "CSS"],
    features: [
      "Live search against the OMDb API with debounced input",
      "Loading, empty, and error states handled explicitly rather than left blank",
      "Responsive results grid",
    ],
    challenges:
      "Handling the OMDb API's inconsistent response shape (missing poster URLs, missing fields on older titles) without the UI breaking.",
    whatIWouldImprove:
      "Add pagination, a 'save to watchlist' feature backed by local storage, and proper request cancellation to stop race conditions on fast typing.",
    backend: false,
    database: false,
    auth: false,
    responsive: true,
    deployment: false,
    status: "in-progress",
    liveUrl: null,
    githubUrl: "https://github.com/HariomGundale/Movie-Info-app",
  },
  {
    id: "real-estate-website",
    slug: "real-estate-website",
    title: "Real Estate Website",
    summary:
      "A multi-section marketing site for a real estate business — listings, testimonials, and navigation — built with React and Vite.",
    problem:
      "Practiced building a full multi-page marketing site (not just a single component) with a component structure that could plausibly hand off to a real client.",
    myRole: "Solo build — layout, componentization, and responsive styling.",
    techStack: ["React", "Vite", "CSS", "JavaScript (ES6+)"],
    features: [
      "Property listing grid with card components",
      "Testimonials and navigation sections",
      "Fully responsive layout across breakpoints",
    ],
    challenges:
      "Structuring shared layout (nav/footer) across multiple routes cleanly with React Router instead of duplicating markup per page.",
    whatIWouldImprove:
      "Connect it to a real backend (property data from an API or database) instead of static content, and add filtering/search over listings.",
    backend: false,
    database: false,
    auth: false,
    responsive: true,
    deployment: false,
    status: "in-progress",
    liveUrl: null,
    githubUrl: "https://github.com/HariomGundale/Real-Estate",
  },
  {
    id: "to-do-list",
    slug: "to-do-list",
    title: "To-Do List",
    summary:
      "A task manager built to nail down core React fundamentals: component state, lists, and routing.",
    problem:
      "Wanted a small, complete project to practice component composition and state management before moving to larger apps.",
    myRole: "Solo build.",
    techStack: ["React", "React Router DOM", "JavaScript (ES6+)", "CSS"],
    features: [
      "Add, complete, and delete tasks",
      "Client-side routing between views",
      "Responsive layout",
    ],
    challenges:
      "Keeping task state in sync across routed views without prop-drilling turning into a mess.",
    whatIWouldImprove:
      "Persist tasks with a real backend + database instead of resetting on refresh — this is the natural next project to add backend/database badges to.",
    backend: false,
    database: false,
    auth: false,
    responsive: true,
    deployment: false,
    status: "in-progress",
    liveUrl: null,
    githubUrl: "https://github.com/HariomGundale/To-do-list",
  },
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}

export default projects;