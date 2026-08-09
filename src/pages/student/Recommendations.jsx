import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getResultsForUser } from "../../utils/storage";
import { computeTopicStats, getRecommendations } from "../../utils/analytics";

export default function Recommendations() {
  const { user } = useAuth();
  const results = getResultsForUser(user.id);
  const topicStats = computeTopicStats(results);
  const { recommendations, studyPlan } = getRecommendations(topicStats);

  return (
    <div className="page">
      <h1 className="page-title">Recommendations</h1>
      <p className="page-subtitle">Personalized suggestions based on your mock test performance.</p>

      {results.length === 0 ? (
        <div className="card">
          <p className="muted">Take a mock test first so we can analyze your strengths and weaknesses.</p>
          <Link to="/mock-test" className="btn-primary">Take a Mock Test</Link>
        </div>
      ) : recommendations.length === 0 ? (
        <div className="card">
          <p>Great work — you're performing well across all attempted topics! Keep practicing to stay sharp.</p>
        </div>
      ) : (
        <>
          <div className="card">
            <h2>Today's Study Plan</h2>
            <ul className="plan-list">
              {studyPlan.map((item, i) => (
                <li key={i}><span>{item.minutes} mins</span> {item.topic}</li>
              ))}
            </ul>
          </div>

          <div className="rec-list">
            {recommendations.map((r) => (
              <div key={r.topic} className="card rec-card">
                <div className="rec-card-header">
                  <h3>{r.label}</h3>
                  <span className="badge badge-danger">{r.score}%</span>
                </div>
                <p>{r.advice}</p>
                <Link to={r.link} className="link-arrow">Practice now →</Link>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
