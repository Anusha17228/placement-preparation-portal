import { useState } from "react";
import { codingQuestions, codingTopics } from "../../data/codingQuestions";
import { Badge } from "../../components/UI";
import { FiBookmark } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { toggleBookmark, isBookmarked } from "../../utils/bookmarks";

const difficulties = ["Easy", "Medium", "Hard"];

export default function CodingPractice() {
  const { user } = useAuth();
  const [topicFilter, setTopicFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [openId, setOpenId] = useState(null);
  const [, forceUpdate] = useState(0);

  const handleBookmark = (q) => {
    toggleBookmark(user.id, { id: `Coding-${q.id}`, type: "Coding", question: q.title, explanation: q.explanation });
    forceUpdate((n) => n + 1);
  };

  const filtered = codingQuestions.filter(
    (q) =>
      (topicFilter === "All" || q.topic === topicFilter) &&
      (difficultyFilter === "All" || q.difficulty === difficultyFilter)
  );

  const toneFor = (d) => (d === "Easy" ? "success" : d === "Medium" ? "warning" : "danger");

  return (
    <div className="page">
      <h1 className="page-title">Coding Practice</h1>
      <p className="page-subtitle">Topic-wise coding questions frequently asked at top companies.</p>

      <div className="filter-row">
        <select value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)}>
          <option value="All">All Topics</option>
          {codingTopics.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={difficultyFilter} onChange={(e) => setDifficultyFilter(e.target.value)}>
          <option value="All">All Difficulties</option>
          {difficulties.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      <div className="coding-list">
        {filtered.map((q) => (
          <div key={q.id} className="coding-card">
            <button className="coding-card-header" onClick={() => setOpenId(openId === q.id ? null : q.id)}>
              <div>
                <h3>{q.title}</h3>
                <div className="coding-meta">
                  <Badge tone={toneFor(q.difficulty)}>{q.difficulty}</Badge>
                  <span className="muted">{q.topic}</span>
                </div>
              </div>
              <div className="company-tags">
                {q.companies.map((c) => <span key={c} className="company-tag">{c}</span>)}
              </div>
            </button>
            <button
              className={"bookmark-btn floating" + (isBookmarked(user.id, `Coding-${q.id}`) ? " active" : "")}
              onClick={() => handleBookmark(q)}
              aria-label="Bookmark"
              title="Bookmark this question"
            >
              <FiBookmark />
            </button>
            {openId === q.id && (
              <div className="coding-card-body">
                <p>{q.problem}</p>
                <pre className="code-block"><code>{q.solution}</code></pre>
                <div className="explanation-box">
                  <strong>Explanation:</strong> {q.explanation}
                </div>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && <p className="muted">No questions match these filters.</p>}
      </div>
    </div>
  );
}
