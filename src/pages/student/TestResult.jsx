import { useParams, useLocation, Link } from "react-router-dom";
import { getResults } from "../../utils/storage";
import { StatCard } from "../../components/UI";

export default function TestResult() {
  const { resultId } = useParams();
  const location = useLocation();
  const result = location.state || getResults().find((r) => r.id === resultId);

  if (!result) {
    return (
      <div className="page">
        <p>Result not found. <Link to="/mock-test">Take a new test</Link>.</p>
      </div>
    );
  }

  const percent = Math.round((result.score / result.total) * 100);

  return (
    <div className="page">
      <h1 className="page-title">{result.testTitle} — Result</h1>

      <div className="stat-grid">
        <StatCard label="Score" value={`${result.score}/${result.total}`} accent="#2563eb" />
        <StatCard label="Percentage" value={`${percent}%`} accent="#16a34a" />
        <StatCard label="Status" value={percent >= 60 ? "Passed" : "Needs Work"} accent={percent >= 60 ? "#16a34a" : "#dc2626"} />
      </div>

      <div className="card">
        <h2>Question Review</h2>
        {result.questions.map((q, i) => {
          const userAnswer = result.answers[q.id];
          const correct = userAnswer === q.answer;
          return (
            <div key={q.id} className="review-item">
              <p><strong>Q{i + 1}.</strong> {q.q}</p>
              <div className="option-list">
                {q.options.map((opt, oi) => {
                  let cls = "option-item";
                  if (oi === q.answer) cls += " correct";
                  else if (oi === userAnswer && !correct) cls += " incorrect";
                  return <div key={oi} className={cls}>{opt}</div>;
                })}
              </div>
              <div className="explanation-box">
                <strong>Explanation:</strong> {q.explanation}
              </div>
            </div>
          );
        })}
      </div>

      <div className="quick-actions">
        <Link to="/mock-test" className="btn-secondary">Take Another Test</Link>
        <Link to="/progress" className="btn-primary">View Progress</Link>
      </div>
    </div>
  );
}
