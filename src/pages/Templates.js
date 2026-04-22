
import { useLocation, useNavigate } from "react-router-dom";

function Templates() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <h2 style={{ textAlign: "center" }}>No Data Found</h2>;

  const templates = [
    { id: "classic", name: "Classic", description: "Elegant & Timeless" },
    { id: "modern", name: "Modern", description: "Clean & Sleek" },
    { id: "creative", name: "Creative", description: "Vibrant & Fun" },
    { id: "minimalist", name: "Minimalist", description: "Simple & Sharp" },
    { id: "elegant", name: "Elegant", description: "Luxury & Style" },
    { id: "professional", name: "Professional", description: "Corporate & Smart" },
  ];

  const selectTemplate = (template) => {
    navigate("/preview", { state: { ...state, template } });
  };

  return (
    <div className="container templates-page">
      <h2>Select Your Resume Template</h2>
      <div className="template-grid">
        {templates.map((t) => (
          <div
            key={t.id}
            className={`template-card ${t.id}`}
            onClick={() => selectTemplate(t.id)}
          >
            <div className={`template-preview ${t.id}`}>
              <p>{t.name}</p>
            </div>
            <h3>{t.name}</h3>
            <p>{t.description}</p>
            <button>Select</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Templates;
