import { useEffect } from "react";

// The line down the left of the page is lit down to where the visitor is reading, and each node
// ([data-node]) lights up when the light reaches it. Scroll progress also drifts the sky.

const READING_LINE = 0.4; // how far down the view the light travels

export const useTrail = (mainRef, enabled) => {
  useEffect(() => {
    if (!enabled) return;
    const main = mainRef.current;
    const journey = main.querySelector(".journey");
    const trail = journey.querySelector(".trail");
    const sky = document.querySelector(".space-background");
    let nodes = [];
    let length = 0;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const scrollable = main.scrollHeight - main.clientHeight;
      const { scrollTop, clientHeight } = main;
      // It starts at the very top, settles on the reading line, and runs on to the last node as
      // the page runs out. Both ends move at twice the scroll speed.
      const reading = scrollTop + Math.min(scrollTop, clientHeight * READING_LINE);
      // within a pixel counts as the end, as scroll positions can be fractional
      const remaining = scrollable - scrollTop;
      const ending = length - (remaining < 1.5 ? 0 : remaining) * 2;
      const lit = scrollable > 0 ? Math.min(length, Math.max(reading, ending)) : length;
      trail.style.setProperty("--lit", `${lit}px`);
      sky?.style.setProperty("--journey", (scrollTop / Math.max(scrollable, 1)).toFixed(4));
      journey.toggleAttribute("data-at-start", scrollTop === 0);
      nodes.forEach(({ node, y }) => node.toggleAttribute("data-lit", y <= lit + 1));
    };

    const measure = () => {
      const { top, height } = trail.getBoundingClientRect();
      length = height;
      nodes = [...journey.querySelectorAll("[data-node]")].map((node) => {
        const box = node.getBoundingClientRect();
        return { node, y: box.top + box.height / 2 - top };
      });
      draw();
    };

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(journey);
    observer.observe(main);
    main.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      main.removeEventListener("scroll", handleScroll);
    };
  }, [enabled, mainRef]);
};
