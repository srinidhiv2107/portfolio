import { useEffect, useRef, useState } from "react";
import { useApplicationContext } from "../hooks/useApplicationContext.js";
import { useMediaQuery } from "../hooks/useMediaQuery.js";
import Icon from "./Icon.jsx";
import { sections } from "../constants/sections.js";
import AppLink from "./AppLink.jsx";
import "../styles/NavBar.scss";

// Below this width the tabs collapse into the current section plus a dropdown
const COMPACT_QUERY = "(max-width: 900px)";

const NavItem = ({ section, isActive, onNavigate, isTab = false }) => (
  <AppLink
    section={section}
    className={isTab ? "nav-item nav-item--tab" : "nav-item"}
    aria-current={isActive ? "location" : undefined}
    onNavigate={onNavigate}
  >
    <span className="nav-item__label p2">{section}</span>
  </AppLink>
);

const NavBar = () => {
  const { activeSection } = useApplicationContext();
  const isCompact = useMediaQuery(COMPACT_QUERY);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const menuBtnRef = useRef(null);

  // The dropdown only exists in compact mode: leaving it closes the menu
  const [wasCompact, setWasCompact] = useState(isCompact);
  if (wasCompact !== isCompact) {
    setWasCompact(isCompact);
    if (!isCompact) setMenuOpen(false);
  }

  // While the dropdown is open: close on outside click and on Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event) => {
      if (!menuRef.current?.contains(event.target) && !menuBtnRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuBtnRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="nav" aria-label="primary">
        {/* Which of the two shows is decided in CSS, so the prerendered page fits every screen */}
        {sections.map((section) => (
          <NavItem key={section} section={section} isActive={activeSection === section} isTab />
        ))}
        <span className="nav-item nav-item--current">
          {/* keyed, so the name fades in each time the section changes */}
          <span key={activeSection} className="nav-item__label p2">
            {activeSection ?? "404"}
          </span>
        </span>
        <button
          type="button"
          className="nav-menu-btn"
          ref={menuBtnRef}
          aria-label="sections menu"
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={`icon arrow-icon ${menuOpen ? "rotated" : ""}`} aria-hidden="true">
            <Icon name="arrow_drop_down" />
          </span>
        </button>
      </nav>
      <nav
        id="nav-menu"
        className={`nav-menu-container ${menuOpen ? "open" : ""}`}
        aria-label="sections"
        ref={menuRef}
        inert={!menuOpen}
      >
        <div className="nav-menu">
          {sections.map((section) => (
            <NavItem
              key={section}
              section={section}
              isActive={activeSection === section}
              onNavigate={closeMenu}
            />
          ))}
        </div>
      </nav>
    </>
  );
};

export default NavBar;
