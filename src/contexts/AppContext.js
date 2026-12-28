import { createContext } from "react";

// Shared app state (visitor name, current page). Provided by ContextProvider.jsx,
// read with the useApplicationContext hook.
export const AppContext = createContext(null);
