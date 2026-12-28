import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import Intro from "./components/Intro.jsx";
import "./App.scss";
import { initializeAnalytics, trackPageView } from "./utils/analytics.js";
import { pageFor } from "./utils/routes.js";

initializeAnalytics();
// The page the visitor landed on; later pages are counted as they navigate (ContextProvider)
trackPageView(pageFor(window.location.pathname));

const root = document.getElementById("root");
const site = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The built pages ship prerendered, so the browser hydrates them. The dev server sends an
// empty page, which is rendered from scratch.
const startSite = () => {
  root.inert = false;
  if (root.hasChildNodes()) hydrateRoot(root, site);
  else createRoot(root).render(site);
  document.documentElement.classList.remove("intro-pending");
};

// index.html marks the page "intro-pending" when the welcome intro should play. The intro is its
// own root on top of the page, and the site starts once it has finished.
if (document.documentElement.classList.contains("intro-pending")) {
  // The page underneath must not take focus while the intro covers it
  root.inert = true;
  const introRoot = createRoot(document.getElementById("intro-root"));
  introRoot.render(
    <Intro
      onComplete={() => {
        introRoot.unmount();
        startSite();
      }}
    />,
  );
} else {
  startSite();
}
