import myPhoto from "../assets/my-photos/my-photo.webp";
import Photo from "../components/Photo.jsx";
import About from "../components/About.jsx";
import Skills from "../components/Skills.jsx";
import "../styles/Home.scss";
import SocialLinks from "../components/SocialLinks.jsx";

const Home = () => {
  return (
    <div className="home-container">
      <div className="photo-links-about-wrapper">
        <div className="photo-links-wrapper">
          <Photo photoSrc={myPhoto} alt="portrait of srinidhi v" />
          <SocialLinks />
        </div>
        <About />
      </div>
      <Skills />
    </div>
  );
};

export default Home;
