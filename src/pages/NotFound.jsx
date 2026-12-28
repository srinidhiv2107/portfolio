import AppLink from "../components/AppLink.jsx";
import "../styles/NotFound.scss";

const NotFound = () => (
  <div className="not-found-container">
    <h1 className="not-found__code h1">404</h1>
    <p className="not-found__text p1">page not found</p>
    <AppLink section="about" className="not-found__link label">
      back to home
    </AppLink>
  </div>
);

export default NotFound;
