import { useEffect, useLayoutEffect, useRef } from "react";
import { sections } from "../constants/sections.js";

const SETTLED_AFTER = 150; // ms without a scroll event: a navigation has finished scrolling
const TAKE_OVER = ["wheel", "touchstart", "pointerdown", "keydown"];

// The section being read: the last one whose top has passed a line a third of the way down the
// view, or simply the last once the page is scrolled to its end.
const sectionInView = (main) => {
  if (main.scrollTop > 0 && main.scrollTop + main.clientHeight >= main.scrollHeight - 2) {
    return sections.at(-1);
  }
  const line = main.getBoundingClientRect().top + main.clientHeight / 3;
  const passed = (id) => document.getElementById(id).getBoundingClientRect().top <= line;
  return sections.findLast(passed) ?? sections[0];
};

const scrollTopFor = (main, id) => {
  if (id === sections[0]) return 0;
  const box = document.getElementById(id).getBoundingClientRect();
  const view = main.getBoundingClientRect();
  // A section starts at the top of the view. Something inside one is only brought into view, or
  // starts at the top too if it is taller than the view.
  const offset = sections.includes(id)
    ? box.top - view.top
    : Math.min(box.top - view.top, box.bottom - view.bottom + 16);
  return Math.max(0, main.scrollTop + offset);
};

// Keeps the scrolling page and the address in step, in both directions.
export const useSectionScroll = (
  mainRef,
  { enabled, activeSection, scrollRequest, showSection },
) => {
  const settling = useRef(0); // timer that runs while a navigation is scrolling
  const landed = useRef(false);

  // Opening /experience/ or /projects/. The built pages are already there (see index.html).
  useLayoutEffect(() => {
    if (!enabled || landed.current) return;
    landed.current = true;
    const main = mainRef.current;
    const land = () => (main.scrollTop = scrollTopFor(main, activeSection));
    if (main.scrollTop === 0) land();
    // The web font can change the heights above: settle again once it is in, unless the visitor
    // has moved in the meantime
    const landedAt = main.scrollTop;
    document.fonts.ready.then(() => {
      if (main.scrollTop === landedAt) land();
    });
  }, [enabled, activeSection, mainRef]);

  useEffect(() => {
    if (!enabled || !scrollRequest) return;
    const main = mainRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    clearTimeout(settling.current);
    settling.current = setTimeout(() => (settling.current = 0), SETTLED_AFTER);
    main.scrollTo({
      top: scrollTopFor(main, scrollRequest.id),
      behavior: reduced ? "auto" : "smooth",
    });
    document.getElementById(scrollRequest.id).focus({ preventScroll: true });
  }, [enabled, scrollRequest, mainRef]);

  useEffect(() => {
    if (!enabled) return;
    const main = mainRef.current;
    let frame = 0;

    const update = () => {
      frame = 0;
      showSection(sectionInView(main));
    };
    const handleScroll = () => {
      // Sections that a navigation merely passes by are not where the visitor is
      if (settling.current) {
        clearTimeout(settling.current);
        settling.current = setTimeout(() => (settling.current = 0), SETTLED_AFTER);
        return;
      }
      if (!frame) frame = requestAnimationFrame(update);
    };
    const takeOver = () => {
      clearTimeout(settling.current);
      settling.current = 0;
    };

    main.addEventListener("scroll", handleScroll, { passive: true });
    TAKE_OVER.forEach((type) => main.addEventListener(type, takeOver, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      main.removeEventListener("scroll", handleScroll);
      TAKE_OVER.forEach((type) => main.removeEventListener(type, takeOver));
    };
  }, [enabled, showSection, mainRef]);
};
