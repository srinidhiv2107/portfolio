import ReactGA from "react-ga4";

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

const isLocalHost = () =>
  ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname) ||
  window.location.hostname.endsWith(".local");

// Visitors who send Do Not Track or Global Privacy Control are not measured
const hasOptedOut = () => navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true;

let enabled = false;

// Analytics runs only with a measurement ID (a fresh clone or a PR build has none, and react-ga4
// throws without one), never on a local machine, and never for opted-out visitors. Until this is
// called, which only the browser does, every tracker below is a no-op (the prerender never runs it).
export const initializeAnalytics = () => {
  enabled = Boolean(measurementId) && !isLocalHost() && !hasOptedOut();
  if (!enabled) return;
  // The one page view is sent by hand, so that it carries the title of the landing section
  ReactGA.initialize(measurementId, { gtagOptions: { send_page_view: false } });
};

export const trackPageView = ({ title }) => {
  if (!enabled) return;
  ReactGA.event("page_view", { page_location: window.location.href, page_title: title });
};

// Events used: section_view {section}, profile_click {network},
// project_link_click {project_name, link_type}, gallery_open {project_name},
// contact_submit {outcome}
export const trackEvent = (name, params) => {
  if (!enabled) return;
  ReactGA.event(name, params);
};
