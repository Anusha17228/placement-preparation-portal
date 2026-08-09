import { companies } from "../../data/companies";
import { codingQuestions } from "../../data/codingQuestions";
import { getUsers, getResults } from "../../utils/storage";
import { StatCard } from "../../components/UI";

export default function AdminDashboard() {
  const students = getUsers().filter((u) => u.role === "student");
  const results = getResults();

  return (
    <div className="page">
      <h1 className="page-title">Admin Dashboard</h1>
      <p className="page-subtitle">Overview of platform content and student activity.</p>

      <div className="stat-grid">
        <StatCard label="Total Companies" value={companies.length} accent="#2563eb" />
        <StatCard label="Coding Questions" value={codingQuestions.length} accent="#16a34a" />
        <StatCard label="Registered Students" value={students.length} accent="#f59e0b" />
        <StatCard label="Tests Taken" value={results.length} accent="#dc2626" />
      </div>

      <div className="card">
        <h2>Recent Test Activity</h2>
        {results.length === 0 ? (
          <p className="muted">No tests have been taken yet.</p>
        ) : (
          <table className="data-table">
            <thead><tr><th>Test</th><th>Score</th><th>Date</th></tr></thead>
            <tbody>
              {results.slice(-10).reverse().map((r) => (
                <tr key={r.id}>
                  <td>{r.testTitle}</td>
                  <td>{r.score}/{r.total}</td>
                  <td>{new Date(r.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
