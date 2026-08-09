import { useAuth } from "../../context/AuthContext";
import { getResultsForUser } from "../../utils/storage";

export default function Profile() {
  const { user } = useAuth();
  const results = getResultsForUser(user.id);
  const avgScore = results.length
    ? Math.round(results.reduce((sum, r) => sum + (r.score / r.total) * 100, 0) / results.length)
    : 0;

  return (
    <div className="page">
      <h1 className="page-title">Profile</h1>

      <div className="card profile-card">
        <div className="profile-avatar">{user.name[0].toUpperCase()}</div>
        <div>
          <h2>{user.name}</h2>
          <p className="muted">{user.email}</p>
          <p className="muted">Role: {user.role}</p>
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-value">{results.length}</div>
          <div className="stat-label">Tests Taken</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{avgScore}%</div>
          <div className="stat-label">Average Score</div>
        </div>
      </div>
    </div>
  );
}
