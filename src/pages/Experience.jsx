// import Icon from "../components/Icon.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { useApplicationContext } from "../hooks/useApplicationContext.js";
import { workData, educationData } from "../data/experience.js";
import "../styles/Experience.scss";

const Experience = () => {
  const { navigate, setSkillsView } = useApplicationContext();

  const handleAllSkillsButtonClick = () => {
    setSkillsView("grid"); // the whole stack at once
    navigate("about", "skills");
  };

  const renderTimeline = (type, data) => {
    return (
      <div className="timeline">
        <div className="checkpoint stagger-in" style={{ "--i": 0 }}>
          <div className="checkpoint-header">
            {/* <span className="icon h4" aria-hidden="true">
              {icon}
            </span> */}
            <h3 className="h4">{`${type} commits`}</h3>
          </div>
        </div>
        {type === "education"
          ? data.map((edu, index) => (
              <div
                className="checkpoint stagger-in"
                style={{ "--i": index + 1 }}
                key={`edu-${index}`}
              >
                <div>
                  <h4 className="heading">{edu.school}</h4>
                  <p className="sub-heading">{edu.course}</p>
                  <div className="wrapper">
                    <p className="label">{edu.score}</p>
                    <p className="text">{edu.duration}</p>
                  </div>
                </div>
              </div>
            ))
          : data.map((work, index) => (
              <div
                className="checkpoint stagger-in"
                style={{ "--i": index + 1 }}
                key={`work-${index}`}
              >
                <div>
                  <h4 className="heading">{work.role}</h4>
                  <div className="wrapper">
                    <p className="sub-heading">{work.company}</p>
                    <p className="text">{work.duration}</p>
                  </div>
                  <p className="text">{work?.description}</p>
                  <div className="wrapper" style={{ justifyContent: "flex-start", gap: "0.4rem" }}>
                    {work.company === "thoughtworks" ? (
                      <button
                        type="button"
                        className="all-skills-button"
                        onClick={handleAllSkillsButtonClick}
                      >
                        view my stack
                      </button>
                    ) : (
                      work.skills.map((skill, i) => (
                        <p key={i} className="label">
                          {skill}
                        </p>
                      ))
                    )}
                  </div>
                </div>
              </div>
            ))}
      </div>
    );
  };

  return (
    <>
      <SectionHead>
        <span className="visually-hidden">work </span>experience
        <span className="visually-hidden"> and education of srinidhi v</span>
      </SectionHead>
      <div className="experience-container">
        {renderTimeline("work", workData)}
        {renderTimeline("education", educationData)}
      </div>
    </>
  );
};

export default Experience;
