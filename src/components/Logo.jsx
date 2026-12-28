import { useId } from "react";
import { CENTER, RADIUS, shapeFor } from "../utils/logoGeometry.js";
import "../styles/Logo.scss";

const SHAPES = { display: shapeFor("display"), ui: shapeFor("ui") };

const UPPER_ARC = `M${CENTER - RADIUS} ${CENTER} A${RADIUS} ${RADIUS} 0 0 1 ${CENTER + RADIUS} ${CENTER}`;
const LOWER_ARC = `M${CENTER - RADIUS} ${CENTER} A${RADIUS} ${RADIUS} 0 0 0 ${CENTER + RADIUS} ${CENTER}`;

// "display" is the lighter mark for large sizes; "ui" is sturdier so it holds up at header size.
// Decorative by default (it sits next to the name); pass `label` to expose it as an image.
const Logo = ({ weight = "ui", className = "", label }) => {
  const id = useId().replace(/:/g, "");
  const { ring, s, dot, cut, curve } = SHAPES[weight];

  return (
    <svg
      className={`logo ${className}`.trim()}
      viewBox="0 0 400 400"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient
          id={`${id}-fade`}
          gradientUnits="userSpaceOnUse"
          x1="40"
          y1="40"
          x2="360"
          y2="360"
        >
          <stop offset="0" className="logo__stop-from" />
          <stop offset="1" className="logo__stop-to" />
        </linearGradient>
        <clipPath id={`${id}-cut`}>
          <rect x="0" y="0" width="400" height={CENTER - cut} />
          <rect x="0" y={CENTER + cut} width="400" height={CENTER - cut} />
        </clipPath>
      </defs>

      <g
        className="logo__ring"
        stroke={`url(#${id}-fade)`}
        strokeWidth={ring}
        clipPath={`url(#${id}-cut)`}
      >
        <path d={UPPER_ARC} />
        <path d={LOWER_ARC} />
      </g>

      <g className="logo__dots">
        <circle className="logo__dot" cx={CENTER - RADIUS} cy={CENTER} r={dot} />
        <circle className="logo__dot logo__dot--core" cx={CENTER} cy={CENTER} r={dot} />
        <circle className="logo__dot" cx={CENTER + RADIUS} cy={CENTER} r={dot} />
      </g>

      <g className="logo__s" transform={`translate(${CENTER} ${CENTER})`} strokeWidth={s}>
        <path d={curve} />
        <path d={curve} transform="rotate(180)" />
      </g>
    </svg>
  );
};

export default Logo;
