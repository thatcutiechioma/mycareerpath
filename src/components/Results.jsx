import { useLocation, useNavigate } from "react-router-dom";
import "./Results.css";

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const careers = location.state?.careers || [];

  return (
    <div className="results-container">
      <h1>Your Career Matches</h1>
      <p className="subtitle">
        Based on your answers, here are some careers you might enjoy:
      </p>

      <div className="career-grid">
        {careers.map((career, index) => (
          <div className="career-card" key={index}>
            <h3>{career}</h3>
            <p>
              This is a potential career path based on your interests and skills.
            </p>
          </div>
        ))}
      </div>

      <button
        className="retake-btn"
        onClick={() => navigate("/quiz")}
      >
        Take Quiz Again
      </button>
    </div>
  );
}
