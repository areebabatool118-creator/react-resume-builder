import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* HERO SECTION */}
      <div className="hero">
        <h1>Online Resume Builder</h1>
        <p>
          Build a professional resume in minutes.
          Choose templates, add your details and download as PDF.
        </p>
        <button onClick={() => navigate("/form")}>
          Create My Resume
        </button>
      </div>

      {/* FEATURES */}
      <div className="features">
        <div className="feature-card">
          <h3>Easy to Use</h3>
          <p>User-friendly interface for beginners.</p>
        </div>

        <div className="feature-card">
          <h3>Multiple Templates</h3>
          <p>Choose from professional resume templates.</p>
        </div>

        <div className="feature-card">
          <h3>PDF Download</h3>
          <p>Download your resume in PDF format.</p>
        </div>

        <div className="feature-card">
          <h3>Profile Picture</h3>
          <p>Add your photo to make resume more professional.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
