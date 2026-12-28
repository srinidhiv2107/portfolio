import { useCallback, useSyncExternalStore } from "react";

// Live match state for a CSS media query, e.g. useMediaQuery("(max-width: 900px)")
export const useMediaQuery = (query) => {
  const subscribe = useCallback(
    (onChange) => {
      const mediaQuery = window.matchMedia(query);
      mediaQuery.addEventListener("change", onChange);
      return () => mediaQuery.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false, // no window while prerendering
  );
};
