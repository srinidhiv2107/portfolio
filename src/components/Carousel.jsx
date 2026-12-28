import { useCallback, useEffect, useState } from "react";
import Icon from "./Icon.jsx";
import "../styles/Carousel.scss";

const SWIPE_THRESHOLD = 50; // px a touch must travel to count as a swipe

const Carousel = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState({});

  // Touch/swipe tracking
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const total = images?.length ?? 0;

  const goToPrevious = useCallback(() => {
    setCurrentIndex((index) => (index === 0 ? total - 1 : index - 1));
  }, [total]);

  const goToNext = useCallback(() => {
    setCurrentIndex((index) => (index === total - 1 ? 0 : index + 1));
  }, [total]);

  // Arrow keys. Re-bound when `total` changes, so wrapping always uses the image
  // count of the project on screen (the gallery stays mounted when switching projects).
  useEffect(() => {
    if (total < 2) return;

    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrevious();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goToNext();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [total, goToPrevious, goToNext]);

  // If no images provided, show placeholder
  if (total === 0) {
    return (
      <div className="carousel-placeholder">
        <span>No images available</span>
      </div>
    );
  }

  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    // compare with null: a touch that starts at x = 0 is still a valid touch
    if (touchStart === null || touchEnd === null || total < 2) return;

    const distance = touchStart - touchEnd;
    if (distance > SWIPE_THRESHOLD) goToNext();
    else if (distance < -SWIPE_THRESHOLD) goToPrevious();
  };

  const handleImageLoad = (index) => {
    setImageLoaded((prev) => ({ ...prev, [index]: true }));
  };

  const singleImage = total === 1;

  return (
    <div
      className={`carousel-wrapper ${singleImage ? "single-image" : ""}`}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
      data-current={currentIndex + 1}
      data-total={total}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="carousel-track"
        style={{
          transform: `translateX(-${currentIndex * (100 / total)}%)`,
          width: `${total * 100}%`,
        }}
      >
        {images.map((image, index) => (
          <div
            key={index}
            className="carousel-slide"
            style={{ width: `${100 / total}%` }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${total}`}
            inert={index !== currentIndex}
          >
            <img
              src={image}
              alt={`${title} screenshot`}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              className={`carousel-image ${!imageLoaded[index] ? "loading" : ""}`}
              onLoad={() => handleImageLoad(index)}
              onError={(e) => {
                e.target.style.display = "none";
                console.warn(`Failed to load image: ${image}`);
              }}
            />
          </div>
        ))}
      </div>

      {!singleImage && (
        <>
          <button
            className="carousel-button carousel-button--prev"
            onClick={goToPrevious}
            aria-label="previous image"
            type="button"
          >
            <span className="icon" aria-hidden="true">
              <Icon name="chevron_left" />
            </span>
          </button>

          <button
            className="carousel-button carousel-button--next"
            onClick={goToNext}
            aria-label="next image"
            type="button"
          >
            <span className="icon" aria-hidden="true">
              <Icon name="chevron_right" />
            </span>
          </button>
        </>
      )}

      {/* Dot indicators (kept to a sensible number of images) */}
      {!singleImage && total <= 10 && (
        <div className="carousel-indicators">
          {images.map((_, index) => (
            <button
              key={index}
              className={`carousel-dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`go to image ${index + 1}`}
              aria-current={index === currentIndex}
              type="button"
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Carousel;
