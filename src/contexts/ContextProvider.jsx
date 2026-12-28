import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AppContext } from "./AppContext.js";
import { pageFor, pathFor } from "../utils/routes.js";
import { trackEvent } from "../utils/analytics.js";

const currentPage = () => pageFor(window.location.pathname);

// Holds the visitor name, the skills layout and where the visitor is. The sections share one page and each has a URL
// of its own: the prerender passes `initialPath`, the browser reads it from the address bar.
// navigate() adds a history entry and asks the page to scroll there; scrolling by hand only
// rewrites the address (showSection).
const ContextProvider = ({ children, initialPath }) => {
  const [username, setUsername] = useState("");
  const [skillsView, setSkillsView] = useState(null); // "scroll" | "grid"; null: not chosen yet
  const [page, setPage] = useState(() => pageFor(initialPath ?? window.location.pathname));
  const [scrollRequest, setScrollRequest] = useState(null); // { id } of the element to scroll to
  const seenSections = useRef(new Set());

  // Analytics counts each section once per visit
  useEffect(() => {
    if (!page.section || seenSections.current.has(page.section)) return;
    seenSections.current.add(page.section);
    trackEvent("section_view", { section: page.section });
  }, [page]);

  useEffect(() => {
    const handlePopState = () => {
      const target = currentPage();
      setPage(target);
      setScrollRequest({ id: target.section });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // `anchor` is an element inside the section, when the section's top is not the place to land
  const navigate = useCallback((section, anchor = section) => {
    const target = pageFor(pathFor(section));
    if (currentPage() !== target) window.history.pushState(null, "", target.path);
    setPage(target);
    setScrollRequest({ id: anchor });
  }, []);

  const showSection = useCallback((section) => {
    const target = pageFor(pathFor(section));
    if (currentPage() === target) return;
    window.history.replaceState(null, "", target.path);
    setPage(target);
  }, []);

  const contextValues = useMemo(
    () => ({
      username,
      setUsername,
      skillsView,
      setSkillsView,
      page,
      activeSection: page.section,
      scrollRequest,
      navigate,
      showSection,
    }),
    [username, skillsView, page, scrollRequest, navigate, showSection],
  );

  return <AppContext.Provider value={contextValues}>{children}</AppContext.Provider>;
};

export default ContextProvider;
