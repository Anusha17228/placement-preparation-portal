import { getUsers, getResultsForUser } from "../../utils/storage";

export default function ManageStudents() {
  const students = getUsers().filter((u) => u.role === "student");

  return (
    <div className="page">
      <h1 className="page-title">Manage Students</h1>
      <p className="page-subtitle">View registered students and their test performance.</p>

      <div className="card">
        {students.length === 0 ? (
          <p className="muted">No students have registered yet.</p>
        ) : (
          <table className="data-table">
            <thead><tr><th>Name</th><th>Email</th><th>Tests Taken</th><th>Avg Score</th></tr></thead>
            <tbody>
              {students.map((s) => {
                const results = getResultsForUser(s.id);
                const avg = results.length
                  ? Math.round(results.reduce((sum, r) => sum + (r.score / r.total) * 100, 0) / results.length)
                  : 0;
                return (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td>{results.length}</td>
                    <td>{results.length ? `${avg}%` : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
