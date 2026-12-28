import { useApplicationContext } from "../hooks/useApplicationContext.js";
import { pathFor } from "../utils/routes.js";

// A real link to one of the site's pages. A plain click moves there without a reload; the
// rest (new tab, middle click, copy address, crawlers) uses the href.
const AppLink = ({ section, onClick, onNavigate, ...props }) => {
  const { navigate } = useApplicationContext();

  const handleClick = (event) => {
    onClick?.(event);
    const isPlainClick =
      event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
    if (event.defaultPrevented || !isPlainClick) return;

    event.preventDefault();
    navigate(section);
    onNavigate?.();
  };

  return <a href={pathFor(section)} onClick={handleClick} {...props} />;
};

export default AppLink;
