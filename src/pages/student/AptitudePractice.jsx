import { useState } from "react";
import { aptitudeTopics, aptitudeQuestions } from "../../data/aptitudeQuestions";
import QuestionAccordion from "../../components/QuestionAccordion";
import { getVideoSearchUrl } from "../../data/videoResources";
import { FiYoutube } from "react-icons/fi";

export default function AptitudePractice() {
  const [activeTopic, setActiveTopic] = useState(aptitudeTopics[0].id);

  return (
    <div className="page">
      <h1 className="page-title">Aptitude Practice</h1>
      <p className="page-subtitle">Sharpen your quant, logical, and verbal skills with topic-wise questions.</p>

      <div className="tab-row">
        {aptitudeTopics.map((t) => (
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

      <QuestionAccordion questions={aptitudeQuestions[activeTopic]} category={`Aptitude-${activeTopic}`} />
    </div>
  );
}
