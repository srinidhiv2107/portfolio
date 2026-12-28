import { useState, useEffect, useRef } from "react";
import { useApplicationContext } from "../hooks/useApplicationContext.js";
import { readStored, writeStored } from "../utils/storage.js";
import "../styles/Photo.scss";

const ASK_NAME_AFTER = 6000; // ms on the home page

const Photo = ({ photoSrc, alt }) => {
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const photoRef = useRef(null);
  const [showBubble, setShowBubble] = useState(false);
  const { username, setUsername } = useApplicationContext();

  // A prerendered photo can finish loading before React attaches onLoad
  useEffect(() => {
    if (photoRef.current?.complete) setPhotoLoaded(true);
  }, []);

  // The speech bubble asks for a name once; "skip" or "done" means it is not shown again
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!readStored("seenBubble")) setShowBubble(true);
    }, ASK_NAME_AFTER);
    return () => clearTimeout(timer);
  }, []);

  const closeBubble = () => {
    writeStored("seenBubble", "true");
    setShowBubble(false);
  };

  const saveName = () => {
    const value = username.trim();
    if (!value) return;
    writeStored("username", value);
    closeBubble();
  };

  return (
    <div className={`space-photo-holder ${showBubble ? "asking" : ""}`}>
      {showBubble && (
        <div className="speech-bubble" role="group" aria-labelledby="speech-text">
          <p className="speech-text" id="speech-text">
            hello! what should i call you?
          </p>
          <input
            type="text"
            placeholder="enter your name"
            aria-labelledby="speech-text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="speech-input"
          />
          <div className="speech-actions">
            <button type="button" onClick={closeBubble}>
              skip
            </button>
            <button type="button" onClick={saveName}>
              done
            </button>
          </div>
        </div>
      )}

      <div className={`photo-frame ${photoLoaded ? "loaded" : ""}`}>
        {!photoLoaded && <div className="photo-frame-shimmer" />}

        <img
          ref={photoRef}
          src={photoSrc}
          alt={alt}
          width="480"
          height="854"
          fetchPriority="high"
          decoding="async"
          className="photo"
          onLoad={() => setPhotoLoaded(true)}
        />
      </div>

      {/* orbits */}
      <div className="orbit-container">
        <div className="orbit orbit-1">
          <div className="particle particle-1"></div>
          <div className="particle particle-2"></div>
          <div className="particle particle-3"></div>
          <div className="particle particle-4"></div>
        </div>
        <div className="orbit orbit-2">
          <div className="particle particle-1"></div>
          <div className="particle particle-2"></div>
          <div className="particle particle-3"></div>
          <div className="particle particle-4"></div>
        </div>
        <div className="orbit orbit-3">
          <div className="particle particle-1"></div>
          <div className="particle particle-2"></div>
          <div className="particle particle-3"></div>
          <div className="particle particle-4"></div>
        </div>
      </div>
    </div>
  );
};

export default Photo;
