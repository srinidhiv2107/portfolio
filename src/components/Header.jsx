import { useState } from "react";
import { useApplicationContext } from "../hooks/useApplicationContext.js";
import AppLink from "./AppLink.jsx";
import Logo from "./Logo.jsx";
import NavBar from "./NavBar.jsx";
import "../styles/Header.scss";

// { isStarTrailEnabled, handleStarTrailToggle }
const Header = () => {
  const { activeSection } = useApplicationContext();
  // The brand is the page heading; the 404 view has a heading of its own
  const Brand = activeSection ? "h1" : "div";
  // Re-mounting the mark replays its Morse blink (on hover and keyboard focus)
  const [blinkCount, setBlinkCount] = useState(0);
  const replayBlink = () => setBlinkCount((count) => count + 1);

  return (
    <header className="header">
      <div className="header__content">
        <Brand className="brand">
          <AppLink
            section="about"
            className="brand__link"
            onMouseEnter={replayBlink}
            onFocus={replayBlink}
          >
            <Logo key={blinkCount} className="logo--blink brand__mark" />
            <span className="brand__text">
              <span className="brand__name">srinidhi v</span>{" "}
              <span className="brand__role">software developer</span>
            </span>
          </AppLink>
        </Brand>
        {/*<button*/}
        {/*  className={`header__toggle ${isStarTrailEnabled ? 'active' : ''}`}*/}
        {/*  onClick={() => handleStarTrailToggle(!isStarTrailEnabled)}*/}
        {/*  title={isStarTrailEnabled ? 'Disable star trail' : 'Enable star trail'}*/}
        {/*  data-is-stars-enabled={`${isStarTrailEnabled}`}*/}
        {/*>*/}
        {/*  <span className="header__toggle-text">*/}
        {/*    {isStarTrailEnabled ? 'Disable star trail' : 'Enable star trail'}*/}
        {/*  </span>*/}
        {/*  <span className="header__toggle-icon">✨</span>*/}
        {/*</button>*/}
      </div>
      <NavBar />
    </header>
  );
};

export default Header;
