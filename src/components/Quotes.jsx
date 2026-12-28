import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import { quotes } from "../data/quotes.js";
import { useMediaQuery } from "../hooks/useMediaQuery.js";
import "../styles/Quotes.scss";

const TYPE_SPEED = 50; // ms per typed character
const ERASE_SPEED = 25; // ms per erased character
const RESUME_AFTER = 2000; // ms without hovering, touching or scrolling before the line moves on
const holdFor = (quote) => Math.max(3000, quote.length * 80); // ms a finished quote stays

// A flag that is raised by visitor input and drops RESUME_AFTER ms after the input ends.
// raise(true) holds it until release() (hovering, touching, focus); raise() lets it lapse on its own.
const useIdleFlag = () => {
  const [on, setOn] = useState(false);
  const timer = useRef(null);
  const release = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(false), RESUME_AFTER);
  }, []);
  const raise = useCallback(
    (hold = false) => {
      clearTimeout(timer.current);
      setOn(true);
      if (!hold) release();
    },
    [release],
  );
  useEffect(() => () => clearTimeout(timer.current), []);
  return [on, raise, release];
};

// The left edge only fades once older words have slid out of view
const fadeLeftEdge = (viewport) => viewport.toggleAttribute("data-faded", viewport.scrollLeft > 1);

// One quote on one line. It is typed out with the caret on the right, and when it is longer
// than the box the older words slide left (the visitor can scroll back to read them). The next
// quote waits while the visitor hovers, touches, focuses or scrolls the line, and the line stops
// following the caret while the visitor is scrolling it.
const QuoteLine = () => {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [erasing, setErasing] = useState(false);
  const [reading, holdReading, releaseReading] = useIdleFlag();
  const [scrolling, raiseScrolling] = useIdleFlag();
  const viewportRef = useRef(null);
  const wasScrolling = useRef(false);

  const quote = quotes[index];
  const shown = reducedMotion ? quote : quote.slice(0, typed);

  const waiting = reading || scrolling;
  // Typing, holding, erasing, next quote
  useEffect(() => {
    if (reducedMotion) {
      if (waiting) return;
      const timer = setTimeout(() => setIndex((i) => (i + 1) % quotes.length), holdFor(quote));
      return () => clearTimeout(timer);
    }

    let timer;
    if (!erasing) {
      if (typed < quote.length) timer = setTimeout(() => setTyped(typed + 1), TYPE_SPEED);
      else if (!waiting) timer = setTimeout(() => setErasing(true), holdFor(quote));
    } else if (typed > 0) {
      timer = setTimeout(() => setTyped(typed - 1), ERASE_SPEED);
    } else {
      timer = setTimeout(() => {
        setIndex((i) => (i + 1) % quotes.length);
        setErasing(false);
      }, 400);
    }
    return () => clearTimeout(timer);
  }, [reducedMotion, waiting, erasing, typed, quote]);

  // Keep the caret in view unless the visitor is reading earlier words; glide back once they stop
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!reducedMotion && !scrolling) {
      viewport.scrollTo({
        left: viewport.scrollWidth,
        behavior: wasScrolling.current ? "smooth" : "auto",
      });
    }
    wasScrolling.current = scrolling;
    fadeLeftEdge(viewport);
  }, [shown, scrolling, reducedMotion]);

  return (
    <div
      className="quotes-viewport"
      ref={viewportRef}
      role="region"
      aria-label="quote"
      tabIndex={0}
      onPointerEnter={() => holdReading(true)}
      onPointerLeave={releaseReading}
      onTouchStart={() => holdReading(true)}
      onTouchEnd={releaseReading}
      onTouchMove={() => raiseScrolling()}
      onFocus={() => holdReading(true)}
      onBlur={releaseReading}
      onWheel={() => raiseScrolling()}
      onKeyDown={() => raiseScrolling()}
      onScroll={(event) => fadeLeftEdge(event.currentTarget)}
    >
      <span className="visually-hidden">{quote}</span>
      <p className="quotes-text" aria-hidden="true">
        <span key={reducedMotion ? index : undefined}>{shown}</span>
        <span className="quotes-caret" />
      </p>
    </div>
  );
};

const Quotes = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="quotes">
      <button
        type="button"
        className="quotes-label"
        aria-expanded={open}
        aria-controls="quotes-panel"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className={`icon arrow-icon ${open ? "rotated" : ""}`} aria-hidden="true">
          <Icon name="arrow_drop_down" />
        </span>
        <span className="quotes-label__text p2">quotes</span>
      </button>
      <div
        id="quotes-panel"
        className={`quotes-display ${open ? "open" : ""}`}
        data-quotes-open={`${open}`}
        inert={!open}
      >
        <div className="quotes-display-content">
          <div className="quotes-display-content-line"></div>
          {open && <QuoteLine />}
        </div>
      </div>
    </div>
  );
};

export default Quotes;
