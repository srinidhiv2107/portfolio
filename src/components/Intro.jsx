import { useCallback, useEffect, useRef, useState } from "react";
import Logo from "./Logo.jsx";
import "../styles/Intro.scss";

const INTRO_TEXT = "welcome to my space";
const LETTERS = INTRO_TEXT.split("");
const SCRAMBLE_CHARS = "@#$%^&*<>?";
const SCRAMBLE_CYCLES = 3; // random characters each letter shows before it resolves
const LETTER_DELAY = 55; // ms between letters starting, left to right
const SCRAMBLE_SPEED = 90; // ms per scramble frame
const HOLD_DURATION = 600; // ms the finished text stays still
const EXIT_DURATION = 1400; // ms over which the letters leave
const CURTAIN_DELAY = 0.6; // fraction of EXIT_DURATION after which the dark curtain fades in
const FADE_TO_APP = 200; // ms from the curtain being solid to handing over to the site
const SKIP_DURATION = 350; // ms for the quick fade when the visitor skips

const STAR_COUNT = 180;

const randomChar = () => SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];

// Random order for the letters to leave in
const shuffled = (items) => {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
};

// Drifting stars on a canvas. `accelerating` makes them rush upward (the exit).
const Starfield = ({ accelerating }) => {
  const canvasRef = useRef(null);
  const acceleratingRef = useRef(false);

  useEffect(() => {
    acceleratingRef.current = accelerating;
  }, [accelerating]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;

    // Backing store at device resolution, drawing in CSS pixels
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.fillStyle = "#02030e";
      ctx.fillRect(0, 0, width, height);
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.2,
      speed: Math.random() * 0.18 + 0.04,
      opacity: Math.random() * 0.6 + 0.2,
      twinkleOffset: Math.random() * Math.PI * 2,
    }));

    let t = 0;
    let frame;

    const draw = () => {
      const boost = acceleratingRef.current ? 18 : 1;

      // A translucent fill instead of a clear leaves a short trail behind each star
      ctx.fillStyle = "rgba(2, 3, 14, 0.35)";
      ctx.fillRect(0, 0, width, height);

      for (const star of stars) {
        const twinkle = 0.5 + 0.5 * Math.sin(t * 0.02 + star.twinkleOffset);
        const alpha = star.opacity * (acceleratingRef.current ? 1 : twinkle);

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 220, 255, ${alpha})`;
        ctx.fill();

        star.y -= star.speed * boost;
        if (star.y < -2) {
          star.y = height + 2;
          star.x = Math.random() * width;
        }
      }

      t++;
      frame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="intro__starfield" aria-hidden="true" />;
};

// The welcome screen: the text decodes letter by letter, holds, then the letters leave in a
// random order while the stars speed up and a dark curtain fades in. The visitor can skip it at
// any time (button or Escape). onComplete fires when it is time to show the site.
//
// Phases: entering, holding, exiting, skipping, done.
const Intro = ({ onComplete }) => {
  const [display, setDisplay] = useState(LETTERS.map(() => ({ char: " ", state: "pending" })));
  const [phase, setPhase] = useState("entering");
  const [curtainVisible, setCurtainVisible] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const patchLetter = useCallback(
    (index, patch) =>
      setDisplay((previous) =>
        previous.map((item, i) => (i === index ? { ...item, ...patch } : item)),
      ),
    [],
  );

  const skip = useCallback(
    () => setPhase((current) => (current === "done" ? current : "skipping")),
    [],
  );

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") skip();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [skip]);

  // Each letter flickers through random characters, then settles on the real one
  useEffect(() => {
    if (phase !== "entering") return;
    const timers = [];

    LETTERS.forEach((target, index) => {
      if (target === " ") {
        timers.push(
          setTimeout(() => patchLetter(index, { state: "resolved" }), index * LETTER_DELAY),
        );
        return;
      }

      timers.push(
        setTimeout(() => {
          let cycle = 0;
          patchLetter(index, { char: randomChar(), state: "scrambling" });
          const interval = setInterval(() => {
            cycle++;
            if (cycle >= SCRAMBLE_CYCLES) {
              clearInterval(interval);
              patchLetter(index, { char: target, state: "resolved" });
            } else {
              patchLetter(index, { char: randomChar() });
            }
          }, SCRAMBLE_SPEED);
          timers.push(interval);
        }, index * LETTER_DELAY),
      );
    });

    const entryTime = LETTERS.length * LETTER_DELAY + SCRAMBLE_CYCLES * SCRAMBLE_SPEED + 100;
    timers.push(setTimeout(() => setPhase("holding"), entryTime));

    // clearTimeout also clears the intervals
    return () => timers.forEach(clearTimeout);
  }, [phase, patchLetter]);

  useEffect(() => {
    if (phase !== "holding") return;
    const timer = setTimeout(() => setPhase("exiting"), HOLD_DURATION);
    return () => clearTimeout(timer);
  }, [phase]);

  // The letters flip away in random order, the curtain fades in, then the site takes over
  useEffect(() => {
    if (phase !== "exiting") return;
    const timers = [];

    const order = shuffled(LETTERS.flatMap((char, i) => (char === " " ? [] : [i])));
    const stagger = EXIT_DURATION / order.length;
    order.forEach((index, position) => {
      timers.push(
        setTimeout(
          () => {
            patchLetter(index, { state: "exiting" });
            timers.push(setTimeout(() => patchLetter(index, { state: "gone" }), 650));
          },
          position * stagger * 0.9,
        ),
      );
    });

    timers.push(setTimeout(() => setCurtainVisible(true), EXIT_DURATION * CURTAIN_DELAY));
    timers.push(setTimeout(() => setPhase("done"), EXIT_DURATION + FADE_TO_APP));

    return () => timers.forEach(clearTimeout);
  }, [phase, patchLetter]);

  useEffect(() => {
    if (phase !== "skipping") return;
    const timer = setTimeout(() => setPhase("done"), SKIP_DURATION);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "done") onCompleteRef.current?.();
  }, [phase]);

  if (phase === "done") return null;

  const leaving = phase === "exiting" || phase === "skipping";

  return (
    <div className="intro" role="dialog" aria-modal="true" aria-label="welcome">
      <Starfield accelerating={leaving} />

      <Logo
        weight="display"
        className={`logo--blink intro__mark${leaving ? " intro__mark--leaving" : ""}`}
      />

      <p className="visually-hidden">{INTRO_TEXT}</p>
      <div className="intro__text-row" aria-hidden="true">
        {display.map((item, i) => {
          const isSpace = LETTERS[i] === " ";
          const classes = [
            "intro__letter",
            isSpace && "intro__letter--space",
            item.state === "scrambling" && "intro__letter--scrambling",
            ["resolved", "exiting", "gone"].includes(item.state) && "intro__letter--resolved",
            item.state === "exiting" && "intro__letter--exiting",
            item.state === "gone" && "intro__letter--gone",
          ];
          return (
            <span key={i} className={classes.filter(Boolean).join(" ")}>
              {isSpace ? "\u00A0" : item.char}
            </span>
          );
        })}
      </div>

      <button type="button" className="intro__skip" onClick={skip}>
        skip intro
      </button>

      <div
        className={`intro__curtain${curtainVisible || phase === "skipping" ? " intro__curtain--visible" : ""}${
          phase === "skipping" ? " intro__curtain--quick" : ""
        }`}
      />
    </div>
  );
};

export default Intro;
