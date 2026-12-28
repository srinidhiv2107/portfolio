import { useEffect, useRef } from "react";
import { useApplicationContext } from "../hooks/useApplicationContext.js";
import { useSectionScroll } from "../hooks/useSectionScroll.js";
import { useReveal } from "../hooks/useReveal.js";
import { useTrail } from "../hooks/useTrail.js";
import { sections } from "../constants/sections.js";
import { applyHead } from "../utils/documentHead.js";
import Home from "../pages/Home.jsx";
import Experience from "../pages/Experience.jsx";
import Projects from "../pages/Projects.jsx";
import NotFound from "../pages/NotFound.jsx";
// import Resume from "../pages/Resume.jsx";
import "../styles/MainContent.scss";
import "../styles/Trail.scss";

const SECTION_CONTENT = {
  about: Home,
  experience: Experience,
  projects: Projects,
  // resume: Resume,
};

const MainContent = () => {
  const { page, activeSection, scrollRequest, showSection } = useApplicationContext();
  const mainRef = useRef(null);
  const onSite = activeSection !== null; // false on the 404 view

  useEffect(() => {
    applyHead(page);
  }, [page]);

  useSectionScroll(mainRef, { enabled: onSite, activeSection, scrollRequest, showSection });
  useReveal(mainRef, onSite);
  useTrail(mainRef, onSite);

  return (
    <div className="main-content-container">
      <main id="main" className="main-content" ref={mainRef} tabIndex={-1}>
        {onSite ? (
          <div className="journey">
            <div className="trail" aria-hidden="true" />
            {sections.map((id) => {
              const Content = SECTION_CONTENT[id];
              return (
                <section key={id} id={id} className="page-section" aria-label={id} tabIndex={-1}>
                  <Content />
                </section>
              );
            })}
          </div>
        ) : (
          <NotFound />
        )}
      </main>
    </div>
  );
};

export default MainContent;
