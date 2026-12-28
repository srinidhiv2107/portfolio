import { PAGES, NOT_FOUND } from "../constants/site.js";

const trimSlash = (pathname) => pathname.replace(/\/+$/, "") || "/";

export const pathFor = (section) => PAGES.find((page) => page.section === section)?.path;

// The page for a URL path ("/projects" and "/projects/" are the same page)
export const pageFor = (pathname) =>
  PAGES.find((page) => trimSlash(page.path) === trimSlash(pathname)) ?? NOT_FOUND;
