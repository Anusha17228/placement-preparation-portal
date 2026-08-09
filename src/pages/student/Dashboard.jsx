import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getResultsForUser } from "../../utils/storage";
import { computeTopicStats, getWeakStrongTopics, getRecommendations } from "../../utils/analytics";
import { getStreak } from "../../utils/streaks";
import { companies } from "../../data/companies";
import { StatCard, Badge } from "../../components/UI";
import CountdownBanner from "../../components/CountdownBanner";

export default function Dashboard() {
  const { user } = useAuth();
  const results = getResultsForUser(user.id);
  const topicStats = computeTopicStats(results);
  const { weak, strong } = getWeakStrongTopics(topicStats);
  const { studyPlan } = getRecommendations(topicStats);
  const streak = getStreak(user.id);

  const avgScore = results.length
    ? Math.round(results.reduce((sum, r) => sum + (r.score / r.total) * 100, 0) / results.length)
    : 0;

  return (
    <div className="page">
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Here's a snapshot of your placement preparation progress.</p>

      <CountdownBanner />

      <div className="stat-grid">
        <StatCard label="Total Companies" value={companies.length} accent="#2563eb" />
        <StatCard label="Tests Completed" value={results.length} accent="#16a34a" />
        <StatCard label="Average Score" value={`${avgScore}%`} accent="#f59e0b" />
        <StatCard label="Current Streak" value={streak.currentStreak > 0 ? `🔥 ${streak.currentStreak}d` : "0d"} accent="#dc2626" />
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h2>Today's Recommendations</h2>
          {studyPlan.length === 0 ? (
            <p className="muted">Take a mock test to get personalized recommendations.</p>
          ) : (
            <ul className="plan-list">
              {studyPlan.map((item, i) => (
                <li key={i}>
                  <span>{item.minutes} mins</span> {item.topic}
                </li>
              ))}
            </ul>
          )}
          <Link to="/recommendations" className="link-arrow">View full plan →</Link>
        </div>

        <div className="card">
          <h2>Strong Topics</h2>
          {strong.length === 0 ? (
            <p className="muted">No data yet — complete a mock test.</p>
          ) : (
            <div className="topic-chip-row">
              {strong.map((t) => (
                <Badge key={t.topic} tone="success">{t.topic} · {t.pct}%</Badge>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2>Weak Topics</h2>
          {weak.length === 0 ? (
            <p className="muted">No data yet — complete a mock test.</p>
          ) : (
            <div className="topic-chip-row">
              {weak.map((t) => (
                <Badge key={t.topic} tone="danger">{t.topic} · {t.pct}%</Badge>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <Link to="/mock-test" className="btn-secondary">Take a Mock Test</Link>
            <Link to="/company-test" className="btn-secondary">Company-wise Test</Link>
            <Link to="/resume-analyzer" className="btn-secondary">Analyze Resume</Link>
            <Link to="/practice/coding" className="btn-secondary">Practice Coding</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
