// Geometry of the mark, shared by <Logo /> and the script that draws the favicon set.
// The mark lives in a 400 x 400 box: a ring in two arcs, a central S, and three dots on the
// horizontal axis (S in Morse).
export const CENTER = 200;
export const RADIUS = 150;

// Stroke widths. The S is the heaviest line, each dot is as wide as the S stroke, and the arcs are
// a little lighter. "display" is the lighter set for large sizes, "favicon" the sturdiest.
export const WEIGHTS = {
  display: { ring: 14, s: 22, dot: 11 },
  ui: { ring: 24, s: 34, dot: 17 },
  favicon: { ring: 28, s: 40, dot: 20 },
};

const SPINE_ANGLE = (21 * Math.PI) / 180;
const round = (value) => +value.toFixed(1);

// One half of the S, drawn from its spine end next to the centre dot. The arch is mirror-symmetric
// (both sides reach 86), the left leg runs down into the spine and the right leg is the free end.
// The other half is this curve turned 180° around the centre.
const sHalf = (reach) => {
  const x = -reach * Math.cos(SPINE_ANGLE);
  const y = -reach * Math.sin(SPINE_ANGLE);
  // the first handle continues along the line through the centre, so the two halves line up
  const hx = x - 26 * Math.cos(SPINE_ANGLE);
  const hy = y - 26 * Math.sin(SPINE_ANGLE);
  return `M${round(x)} ${round(y)} C${round(hx)} ${round(hy)} -86 -34 -86 -58 C-86 -83.4 -47.5 -104 0 -104 C47.5 -104 86 -83.4 86 -58`;
};

export const shapeFor = (weight) => {
  const { ring, s, dot } = WEIGHTS[weight];
  return {
    ring,
    s,
    dot,
    // the arcs are cut flat by two horizontal lines this far above and below the dots' axis
    cut: dot + 10.5,
    // the spine ends keep this far from the centre so the centre dot has room
    curve: sHalf(s / 2 + dot + 12),
  };
};
