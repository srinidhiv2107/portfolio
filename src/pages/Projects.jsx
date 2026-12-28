import { useState } from "react";
import Icon from "../components/Icon.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { projectsData } from "../data/projects.js";
import Gallery from "../components/Gallery.jsx";
import ExternalLink from "../components/ExternalLink.jsx";
import { trackEvent } from "../utils/analytics.js";
import "../styles/Projects.scss";

const Projects = () => {
  const [galleryIndex, setGalleryIndex] = useState(null);

  const onViewGallery = (index) => {
    setGalleryIndex(index);
    trackEvent("gallery_open", { project_name: projectsData[index].name });
  };

  const renderProject = (projectData, index) => {
    return (
      <article key={index} className="project-grid-item stagger-in" style={{ "--i": index }}>
        <div className="project-title">
          <h3 className="title">{projectData.name}</h3>
        </div>
        <div className="project-data">
          <div className="wrapper" style={{ justifyContent: "space-between" }}>
            <button
              type="button"
              className="project-cta-gallery"
              onClick={() => onViewGallery(index)}
              disabled={!projectData.images || projectData.images.length === 0}
            >
              <span className="icon" aria-hidden="true">
                <Icon name="photo_library" />
              </span>
              screenshots
            </button>
            {projectData?.link && (
              <ExternalLink
                href={projectData.link}
                className="project-cta-link"
                event="project_link_click"
                eventParams={{
                  project_name: projectData.name,
                  link_type: projectData.linkName === "view source" ? "code" : "live",
                }}
              >
                {projectData.linkName}
                <span className="icon" aria-hidden="true">
                  {projectData.linkName === "view source" ? (
                    <Icon name="call_made" />
                  ) : (
                    <Icon name="language" />
                  )}
                </span>
              </ExternalLink>
            )}
          </div>
          <p className="text">{projectData.description}</p>
          <div className="wrapper">
            {projectData.techUsed.map((tech, i) => (
              <p key={i} className="label">
                {tech}
              </p>
            ))}
          </div>
        </div>
      </article>
    );
  };

  return (
    <>
      <SectionHead>
        projects<span className="visually-hidden"> by srinidhi v</span>
      </SectionHead>
      <div className="projects-container">
        {galleryIndex !== null && (
          <Gallery
            projects={projectsData}
            index={galleryIndex}
            onSelect={setGalleryIndex}
            onClose={() => setGalleryIndex(null)}
          />
        )}
        <div className="projects-grid">
          {projectsData.map((projectData, index) => renderProject(projectData, index))}
        </div>
      </div>
    </>
  );
};

export default Projects;
