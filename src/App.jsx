import ContextProvider from "./contexts/ContextProvider.jsx";
import { useApplicationContext } from "./hooks/useApplicationContext.js";
import Header from "./components/Header.jsx";
import SpaceBackground from "./components/SpaceBackground.jsx";
import Footer from "./components/Footer.jsx";
import MainContent from "./components/MainContent.jsx";

// First stop for keyboard users: jumps past the header to the section being read. It moves focus
// itself, because the History-API router would otherwise treat the #fragment as navigation.
const SkipLink = () => {
  const { activeSection } = useApplicationContext();

  return (
    <a
      className="skip-link"
      href="#main"
      onClick={(event) => {
        event.preventDefault();
        document.getElementById(activeSection ?? "main")?.focus({ preventScroll: true });
      }}
    >
      skip to content
    </a>
  );
};

// `initialPath` is only passed by the prerender; in the browser the page comes from the URL.
const App = ({ initialPath }) => (
  <ContextProvider initialPath={initialPath}>
    <div className="app">
      <SkipLink />
      <SpaceBackground />
      <Header />
      <MainContent />
      <Footer />
    </div>
  </ContextProvider>
);

export default App;
