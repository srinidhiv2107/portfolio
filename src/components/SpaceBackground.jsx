import "../styles/SpaceBackground.scss";

// Small seeded generator (mulberry32). The sky is the same in the prerendered page and in the
// browser, so hydration matches and the stars stay put when React re-renders.
const seededRandom = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const random = seededRandom(2107);

const makeStars = (count, className) =>
  Array.from({ length: count }, (_, i) => (
    <div
      key={i}
      className={className}
      style={{
        left: `${(random() * 100).toFixed(2)}%`,
        top: `${(random() * 100).toFixed(2)}%`,
        animationDelay: `${(random() * 3).toFixed(2)}s`,
        animationDuration: `${(2 + random() * 3).toFixed(2)}s`,
      }}
    />
  ));

const smallStars = makeStars(80, "star star-small");
const mediumStars = makeStars(40, "star star-medium");
const largeStars = makeStars(20, "star star-large");

const SpaceBackground = () => (
  <div className="space-background">
    <div className="stars-small">{smallStars}</div>
    <div className="stars-medium">{mediumStars}</div>
    <div className="stars-large">{largeStars}</div>
  </div>
);

export default SpaceBackground;
