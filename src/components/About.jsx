import { useEffect, useState } from "react";
import { useApplicationContext } from "../hooks/useApplicationContext.js";
import { PROFILES } from "../constants/site.js";
import ExternalLink from "./ExternalLink.jsx";
import { readStored, writeStored } from "../utils/storage.js";
import "../styles/About.scss";

const About = () => {
  const { username, setUsername } = useApplicationContext();
  const [draft, setDraft] = useState(null); // what is being typed; null while not editing
  const [glowing, setGlowing] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const seenBubble = readStored("seenBubble");
    const storedUsername = readStored("username");
    if (seenBubble && storedUsername) {
      setUsername(storedUsername);
    }
  }, [setUsername]);

  useEffect(() => {
    const trigger = setTimeout(() => {
      setGlowing(true);
    }, 10);

    const reset = setTimeout(() => {
      setGlowing(false);
    }, 1300);

    return () => {
      clearTimeout(trigger);
      clearTimeout(reset);
    };
  }, [username]);

  const handleOnBlur = () => {
    const value = (draft ?? "").trim();
    if (value !== "") {
      writeStored("username", value);
      setUsername(value);
    }
    setDraft(null);
  };

  return (
    <div className="about">
      <h2 className="h4">about me</h2>
      <div className="about-content">
        <div className={`about-content-body ${isExpanded ? "expanded" : ""}`}>
          <p>
            hello
            {username && (
              <>
                {" "}
                <input
                  id="username"
                  type="text"
                  value={draft ?? username}
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={handleOnBlur}
                  className={`username-field ${glowing ? "glow" : ""}`}
                  autoComplete="off"
                />
              </>
            )}
            , i'm <strong>srinidhi v</strong>, a computer science graduate from nie mysuru '25. i'm
            from mysuru, karnataka, and currently working at thoughtworks as an application
            developer.
          </p>
          <p>
            i've always enjoyed figuring things out and solving problems. for me, coding feels a bit
            like a game. there's a certain satisfaction in finally cracking a problem you've been
            stuck on for hours. i also spend some time solving problems on{" "}
            <ExternalLink
              href={PROFILES.leetcode}
              className="profile-link"
              event="profile_click"
              eventParams={{ network: "leetcode" }}
            >
              leetcode
            </ExternalLink>{" "}
            and{" "}
            <ExternalLink
              href={PROFILES.hackerrank}
              className="profile-link"
              event="profile_click"
              eventParams={{ network: "hackerrank" }}
            >
              hackerrank
            </ExternalLink>
            . i enjoy building things for the web, particularly the blend of design and engineering.
            i'm into frontend development and thoughtful interfaces, though i enjoy working on the
            backend just as much. (sometimes css chaos does make backend look very appealing!)
          </p>
          <p>
            outside of tech, i enjoy drawing, playing badminton, and occasionally overthinking a
            chess position. i'm also fond of south indian cinema and the marvel cinematic universe,
            with robert downey jr.'s portrayal of iron man remaining one of my favourites. and with
            ai getting better by the day, perhaps we're slowly entering the jarvis age after all!
          </p>
          <p>
            that's a little about me. i'm usually curious about something, learning something, or
            trying to build something. thanks for stopping by!
          </p>
        </div>

        <button
          type="button"
          className="read-more-btn"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
        >
          {isExpanded ? "read less ↑" : "read more ↓"}
        </button>
      </div>
    </div>
  );
};

export default About;
