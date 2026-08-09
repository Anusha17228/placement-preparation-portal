import { mockTests } from "../../data/mockTests";
import { getResults } from "../../utils/storage";

export default function ManageTests() {
  const results = getResults();

  const attemptsFor = (title) => results.filter((r) => r.testTitle === title).length;
  const avgFor = (title) => {
    const rs = results.filter((r) => r.testTitle === title);
    if (rs.length === 0) return "—";
    return Math.round(rs.reduce((s, r) => s + (r.score / r.total) * 100, 0) / rs.length) + "%";
  };

  return (
    <div className="page">
      <h1 className="page-title">Manage Mock Tests</h1>
      <p className="page-subtitle">View configured tests and how students are performing on each.</p>

      <div className="card">
        <table className="data-table">
          <thead><tr><th>Test</th><th>Duration</th><th>Questions</th><th>Categories</th><th>Attempts</th><th>Avg Score</th></tr></thead>
          <tbody>
            {mockTests.map((t) => (
              <tr key={t.id}>
                <td>{t.title}</td>
                <td>{t.duration / 60} mins</td>
                <td>{t.questionCount}</td>
                <td>{t.categories.join(", ")}</td>
                <td>{attemptsFor(t.title)}</td>
                <td>{avgFor(t.title)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
