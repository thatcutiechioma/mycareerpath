// src/components/Quiz.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import "./Quiz.css";

export default function Quiz() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [answers, setAnswers] = useState({ subject: "", interest: "", skill: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (!u) {
        navigate("/login");
      } else {
        setUser(u);
      }
    });
    return unsubscribe;
  }, [navigate]);

  const handleChange = (field, value) =>
    setAnswers((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!answers.subject || !answers.interest || !answers.skill) {
      alert("Please answer all questions.");
      return;
    }

    setLoading(true);

    // simple career matching logic (expand later)
    let careers = [];
    if (answers.subject === "Mathematics" && answers.skill === "Problem-solving") {
      careers = ["Engineer", "Data Analyst"];
    } else if (answers.subject === "Biology" && answers.interest === "Helping others") {
      careers = ["Doctor", "Nurse"];
    } else if (answers.subject === "English" && answers.skill === "Communication") {
      careers = ["Journalist", "Teacher"];
    } else {
      careers = ["Researcher", "Entrepreneur"];
    }

    // Navigate immediately to results so it feels instant
    navigate("/results", { state: { careers } });

    // Save in background (no long waiting)
    try {
      await addDoc(collection(db, "quizResults"), {
        uid: user?.uid,
        answers,
        careers,
        createdAt: serverTimestamp(),
      });
      console.log("Quiz results saved successfully.");
    } catch (err) {
      console.error("Error saving quiz:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="quiz-page">
      <div className="landing-card">
        <h1>Career Quiz</h1>
        <form onSubmit={handleSubmit}>
          <label>1. What is your favorite subject?</label>
          <select
            value={answers.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
          >
            <option value="">Select</option>
            <option>Mathematics</option>
            <option>English</option>
            <option>Biology</option>
          </select>

          <label>2. What do you enjoy doing?</label>
          <select
            value={answers.interest}
            onChange={(e) => handleChange("interest", e.target.value)}
          >
            <option value="">Select</option>
            <option>Helping others</option>
            <option>Working with numbers</option>
            <option>Drawing and designing</option>
          </select>

          <label>3. Which skill do you have?</label>
          <select
            value={answers.skill}
            onChange={(e) => handleChange("skill", e.target.value)}
          >
            <option value="">Select</option>
            <option>Problem-solving</option>
            <option>Communication</option>
            <option>Creativity</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}
