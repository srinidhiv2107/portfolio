import { useEffect } from "react";

// Entries and cards below the fold hold their entrance (.stagger-in) until they are scrolled to.
export const useReveal = (mainRef, enabled) => {
  useEffect(() => {
    if (!enabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = mainRef.current;

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.dataset.reveal = "in";
          observer.unobserve(target);
        }),
      { root: main },
    );

    const fold = main.getBoundingClientRect().bottom;
    main.querySelectorAll(".stagger-in").forEach((element) => {
      if (element.getBoundingClientRect().top < fold) return;
      element.dataset.reveal = "wait";
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      main.querySelectorAll('[data-reveal="wait"]').forEach((element) => {
        delete element.dataset.reveal;
      });
    };
  }, [enabled, mainRef]);
};
