import { useLocation } from "react-router-dom";

function Preview() {
  const { state } = useLocation();

  if (!state) return <h2 style={{ textAlign: "center", marginTop: "50px" }}>No Resume Data</h2>;

  // Helper: Template-specific styles
  const templateClasses = {
    classic: "classic-template",
    modern: "modern-template",
    creative: "creative-template",
    minimalist: "minimalist-template",
    elegant: "elegant-template",
    professional: "professional-template",
  };

  return (
    <div className={`container resume ${templateClasses[state.template]}`} id="resume-content">

      {/* HEADER */}
      <div className="resume-header">
        {state.photo && (
          <img
            src={state.photo}
            alt="Profile"
            className="profile-pic"
          />
        )}

        <div className="header-text">
          <h1>{state.name}</h1>
          <p>{state.email}</p>
        </div>
      </div>

      {/* SUMMARY */}
      {state.summary && (
        <div className="resume-section">
          <h3>Professional Summary</h3>
          <p>{state.summary}</p>
        </div>
      )}

      {/* SKILLS */}
      {state.skills && (
        <div className="resume-section">
          <h3>Skills</h3>
          <p>{state.skills}</p>
        </div>
      )}

      {/* EXPERIENCE */}
      {state.experience && (
        <div className="resume-section">
          <h3>Experience</h3>
          <p>{state.experience}</p>
        </div>
      )}

      {/* PROJECTS */}
      {state.projects && (
        <div className="resume-section">
          <h3>Projects</h3>
          <p>{state.projects}</p>
        </div>
      )}

      {/* EDUCATION */}
      {state.education && (
        <div className="resume-section">
          <h3>Education</h3>
          <p>{state.education}</p>
        </div>
      )}

      {/* CERTIFICATIONS */}
      {state.certifications && (
        <div className="resume-section">
          <h3>Certifications</h3>
          <p>{state.certifications}</p>
        </div>
      )}

      {/* DOWNLOAD BUTTON */}
      <button className="no-print" onClick={() => window.print()}>
        Download Resume (PDF)
      </button>
    </div>
  );
}

export default Preview;
