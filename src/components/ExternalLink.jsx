import { trackEvent } from "../utils/analytics.js";

// A link that opens in a new tab. Give `event` (and `eventParams`) to count its clicks.
const ExternalLink = ({ event, eventParams, onClick, ...props }) => {
  const handleClick = (clickEvent) => {
    onClick?.(clickEvent);
    if (event) trackEvent(event, eventParams);
  };

  return <a target="_blank" rel="noopener noreferrer" onClick={handleClick} {...props} />;
};

export default ExternalLink;
