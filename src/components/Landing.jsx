import { useNavigate } from "react-router-dom";
import { auth } from "../firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import "./Landing.css"; // make sure we put the styles here

export default function LandingPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Listen for authentication changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleStartClick = () => {
    if (user) {
      navigate("/quiz");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="landing-container">
      <div className="landing-card">
        {/* Header with logo and auth buttons */}
        <div className="header">
          <span className="logo">📖 MyCareerPath</span>
          <div className="auth-buttons">
            <button className="outline-btn" onClick={() => navigate("/login")}>
              Login
            </button>
            <button className="filled-btn" onClick={() => navigate("/signup")}>
              Sign Up
            </button>
          </div>
        </div>

        {/* Title */}
        <h1 className="title">DISCOVER YOUR FUTURE CAREER</h1>

        {/* Intro */}
        <p className="intro">
          Welcome! Answer a few questions to find career paths that match your
          interests, subjects, and skills.
        </p>

        {/* Start Button */}
        <button className="start-btn" onClick={handleStartClick}>
          Start
        </button>

        {/* Favorite Subjects */}
        <h3>What are your favorite subjects?</h3>
        <div className="options">
          <span className="tag pink">Mathematics</span>
          <span className="tag green">English</span>
          <span className="tag yellow">Biology</span>
        </div>

        {/* Enjoy Doing */}
        <h3>What do you enjoy doing?</h3>
        <div className="options">
          <span className="tag yellow">Working with numbers</span>
          <span className="tag pink">Helping others</span>
          <span className="tag purple">Drawing and designing</span>
        </div>
      </div>
    </div>
  );
}
