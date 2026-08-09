import { useState, useEffect, useMemo, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { companyTestPatterns, getQuestionsForCompanyTest } from "../../data/companyTestPatterns";
import { aptitudeQuestions } from "../../data/aptitudeQuestions";
import { csQuestions } from "../../data/csQuestions";
import { useAuth } from "../../context/AuthContext";
import { saveResult } from "../../utils/storage";
import { recordActivity } from "../../utils/streaks";
import { FiClock } from "react-icons/fi";

export default function TakeCompanyTest() {
  const { patternId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const pattern = companyTestPatterns.find((p) => p.id === patternId);

  const questions = useMemo(
    () => (pattern ? getQuestionsForCompanyTest(pattern, aptitudeQuestions, csQuestions) : []),
    [patternId]
  );
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(pattern?.duration || 0);
  const submittedRef = useRef(false);

  useEffect(() => {
    if (!pattern) return;
    if (timeLeft <= 0) { handleSubmit(); return; }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, pattern]);

  if (!pattern) return <div className="page"><p>Test pattern not found.</p></div>;

  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const selectAnswer = (qId, oi) => setAnswers((prev) => ({ ...prev, [qId]: oi }));

  const handleSubmit = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    let score = 0;
    const breakdown = {};
    questions.forEach((q) => {
      if (!breakdown[q.topic]) breakdown[q.topic] = { correct: 0, total: 0 };
      breakdown[q.topic].total += 1;
      if (answers[q.id] === q.answer) { score += 1; breakdown[q.topic].correct += 1; }
    });
    const result = {
      id: `res_${Date.now()}`,
      userId: user.id,
      testTitle: `${pattern.company} — ${pattern.title}`,
      date: new Date().toISOString(),
      score, total: questions.length, breakdown, questions, answers
    };
    saveResult(result);
    recordActivity(user.id);
    navigate(`/results/${result.id}`, { state: result });
  };

  const q = questions[current];

  return (
    <div className="page test-taking">
      <div className="test-header">
        <h1 className="page-title">{pattern.logo} {pattern.company} — {pattern.title}</h1>
        <div className="timer-chip"><FiClock /> {formatTime(timeLeft)}</div>
      </div>
      <div className="test-progress-row">Question {current + 1} of {questions.length}</div>

      {q && (
        <div className="card question-card">
          <span className="badge badge-default">{q.sectionLabel}</span>
          <h3>{q.q}</h3>
          <div className="option-list">
            {q.options.map((opt, oi) => (
              <button key={oi} className={"option-select" + (answers[q.id] === oi ? " selected" : "")} onClick={() => selectAnswer(q.id, oi)}>
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="test-nav">
        <button className="btn-secondary" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>Previous</button>
        {current < questions.length - 1 ? (
          <button className="btn-secondary" onClick={() => setCurrent((c) => c + 1)}>Next</button>
        ) : (
          <button className="btn-primary" onClick={handleSubmit}>Submit Test</button>
        )}
      </div>

      <div className="question-dots">
        {questions.map((qq, i) => (
          <button key={qq.id} className={"dot" + (i === current ? " active" : "") + (answers[qq.id] !== undefined ? " answered" : "")} onClick={() => setCurrent(i)}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
