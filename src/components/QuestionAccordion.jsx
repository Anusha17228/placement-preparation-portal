import { useState } from "react";
import { FiChevronDown, FiBookmark } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { toggleBookmark, isBookmarked } from "../utils/bookmarks";

export default function QuestionAccordion({ questions, category = "Practice" }) {
  const { user } = useAuth();
  const [openIndex, setOpenIndex] = useState(null);
  const [revealed, setRevealed] = useState({});
  const [, forceUpdate] = useState(0);

  const toggleOpen = (i) => setOpenIndex(openIndex === i ? null : i);
  const reveal = (i) => setRevealed((prev) => ({ ...prev, [i]: true }));

  const handleBookmark = (q, i) => {
    toggleBookmark(user.id, { id: `${category}-${q.q.slice(0, 40)}-${i}`, type: category, question: q.q, explanation: q.explanation });
    forceUpdate((n) => n + 1);
  };

  if (!questions || questions.length === 0) {
    return <p className="muted">No questions available for this topic yet.</p>;
  }

  return (
    <div className="accordion">
      {questions.map((q, i) => (
        <div key={i} className={"accordion-item" + (openIndex === i ? " open" : "")}>
          <div className="accordion-header-row">
            <button className="accordion-header" onClick={() => toggleOpen(i)}>
              <span>Q{i + 1}. {q.q}</span>
              <FiChevronDown className="chevron" />
            </button>
            <button
              className={"bookmark-btn" + (isBookmarked(user.id, `${category}-${q.q.slice(0, 40)}-${i}`) ? " active" : "")}
              onClick={() => handleBookmark(q, i)}
              aria-label="Bookmark"
              title="Bookmark this question"
            >
              <FiBookmark />
            </button>
          </div>
          {openIndex === i && (
            <div className="accordion-body">
              <div className="option-list">
                {q.options.map((opt, oi) => (
                  <div
                    key={oi}
                    className={
                      "option-item" +
                      (revealed[i] && oi === q.answer ? " correct" : "")
                    }
                  >
                    {opt}
                  </div>
                ))}
              </div>
              {!revealed[i] ? (
                <button className="btn-secondary sm" onClick={() => reveal(i)}>Show Answer</button>
              ) : (
                <div className="explanation-box">
                  <strong>Explanation:</strong> {q.explanation}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
