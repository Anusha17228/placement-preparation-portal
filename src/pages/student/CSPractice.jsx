import { useState } from "react";
import { csTopics, csQuestions } from "../../data/csQuestions";
import QuestionAccordion from "../../components/QuestionAccordion";
import { getVideoSearchUrl } from "../../data/videoResources";
import { FiYoutube } from "react-icons/fi";

export default function CSPractice() {
  const [activeTopic, setActiveTopic] = useState(csTopics[0].id);

  return (
    <div className="page">
      <h1 className="page-title">Computer Science Subjects</h1>
      <p className="page-subtitle">Core CS interview questions across DSA, DBMS, OS, Networks, OOP, and SQL.</p>

      <div className="tab-row">
        {csTopics.map((t) => (
          <button
            key={t.id}
            className={"tab-btn" + (activeTopic === t.id ? " active" : "")}
            onClick={() => setActiveTopic(t.id)}
          >
            {t.icon} {t.name}
          </button>
        ))}
      </div>

      <a href={getVideoSearchUrl(activeTopic)} target="_blank" rel="noopener noreferrer" className="video-link">
        <FiYoutube /> Watch video tutorials on this topic
      </a>

      <QuestionAccordion questions={csQuestions[activeTopic]} category={`CS-${activeTopic}`} />
    </div>
  );
}
