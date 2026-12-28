import { useEffect, useLayoutEffect, useRef } from "react";
import Icon from "./Icon.jsx";
import Carousel from "./Carousel.jsx";

// Screenshot viewer on the native <dialog>: the browser traps focus inside it, makes the page
// behind inert and closes it on Escape. Focus goes back to the button that opened it.
const Gallery = ({ projects, index, onSelect, onClose }) => {
  const dialogRef = useRef(null);
  const openerRef = useRef(document.activeElement);
  const project = projects[index];

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector("[data-initial-focus]")?.focus();
  }, []);

  useEffect(() => {
    const opener = openerRef.current;
    return () => opener?.focus?.();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="project-carousel"
      aria-labelledby="gallery-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="project-carousel-content">
        <h2 id="gallery-title" className="project-carousel-title" aria-live="polite">
          {project.name}
        </h2>
        <Carousel key={index} images={project.images} title={project.name} />
        <div className="project-carousel-btns-group">
          <button
            type="button"
            className="project-carousel-btn"
            aria-label="previous project"
            onClick={() => onSelect(index - 1)}
            disabled={index === 0}
          >
            <span className="icon" aria-hidden="true">
              <Icon name="chevron_left" />
            </span>
          </button>
          <button
            type="button"
            className="project-carousel-btn"
            aria-label="next project"
            onClick={() => onSelect(index + 1)}
            disabled={index === projects.length - 1}
          >
            <span className="icon" aria-hidden="true">
              <Icon name="chevron_right" />
            </span>
          </button>
          <button
            type="button"
            className="project-carousel-btn"
            aria-label="close gallery"
            data-initial-focus
            onClick={onClose}
          >
            <span className="icon" aria-hidden="true">
              <Icon name="close" />
            </span>
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default Gallery;
