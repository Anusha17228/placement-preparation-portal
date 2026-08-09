import { getUsers, getResultsForUser } from "../../utils/storage";
import { getStreak } from "../../utils/streaks";
import { useAuth } from "../../context/AuthContext";
import { FiAward } from "react-icons/fi";

export default function Leaderboard() {
  const { user } = useAuth();
  const students = getUsers().filter((u) => u.role === "student");

  const ranked = students
    .map((s) => {
      const results = getResultsForUser(s.id);
      const avg = results.length
        ? Math.round(results.reduce((sum, r) => sum + (r.score / r.total) * 100, 0) / results.length)
        : 0;
      const streak = getStreak(s.id).currentStreak;
      return { ...s, avg, testsCount: results.length, streak };
    })
    .filter((s) => s.testsCount > 0)
    .sort((a, b) => b.avg - a.avg || b.testsCount - a.testsCount);

  const medal = (i) => (i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`);

  return (
    <div className="page">
      <h1 className="page-title">Leaderboard</h1>
      <p className="page-subtitle">See how you rank against other students preparing on this platform.</p>

      <div className="card">
        {ranked.length === 0 ? (
          <p className="muted">No one has taken a test yet — be the first to appear on the leaderboard!</p>
        ) : (
          <table className="data-table">
            <thead><tr><th>Rank</th><th>Student</th><th>Avg Score</th><th>Tests Taken</th><th>Streak</th></tr></thead>
            <tbody>
              {ranked.map((s, i) => (
                <tr key={s.id} style={s.id === user.id ? { background: "#eaf1ff" } : undefined}>
                  <td>{i < 3 ? <span style={{ fontSize: "1.2rem" }}>{medal(i)}</span> : medal(i)}</td>
                  <td>{s.name} {s.id === user.id && <span className="muted">(you)</span>}</td>
                  <td>{s.avg}%</td>
                  <td>{s.testsCount}</td>
                  <td>{s.streak > 0 ? `🔥 ${s.streak}` : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <p className="muted" style={{ fontSize: "0.8rem" }}>
        <FiAward /> Note: this leaderboard reflects students registered in this browser only, since data isn't synced to a shared server.
      </p>
    </div>
  );
}
