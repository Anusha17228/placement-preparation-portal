import { useAuth } from "../../context/AuthContext";
import { getResultsForUser } from "../../utils/storage";
import { computeTopicStats, getWeakStrongTopics } from "../../utils/analytics";
import { ProgressBar } from "../../components/UI";
import { FiDownload } from "react-icons/fi";
import jsPDF from "jspdf";

export default function Progress() {
  const { user } = useAuth();
  const results = getResultsForUser(user.id).slice().reverse();
  const topicStats = computeTopicStats(results);
  const { weak, strong } = getWeakStrongTopics(topicStats);

  const exportPDF = () => {
    const doc = new jsPDF();
    let y = 20;
    doc.setFontSize(18);
    doc.text("Placement Prep Hub — Progress Report", 14, y);
    y += 8;
    doc.setFontSize(11);
    doc.text(`Student: ${user.name} (${user.email})`, 14, y);
    y += 6;
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, y);
    y += 12;

    doc.setFontSize(13);
    doc.text("Topic-wise Scores", 14, y);
    y += 8;
    doc.setFontSize(10);
    Object.entries(topicStats).forEach(([topic, pct]) => {
      doc.text(`${topic}: ${pct}%`, 18, y);
      y += 6;
    });
    y += 6;

    doc.setFontSize(13);
    doc.text("Strong Topics", 14, y);
    y += 8;
    doc.setFontSize(10);
    if (strong.length === 0) { doc.text("None yet", 18, y); y += 6; }
    strong.forEach((t) => { doc.text(`${t.topic}: ${t.pct}%`, 18, y); y += 6; });
    y += 6;

    doc.setFontSize(13);
    doc.text("Weak Topics (focus areas)", 14, y);
    y += 8;
    doc.setFontSize(10);
    if (weak.length === 0) { doc.text("None — great job!", 18, y); y += 6; }
    weak.forEach((t) => { doc.text(`${t.topic}: ${t.pct}%`, 18, y); y += 6; });
    y += 10;

    doc.setFontSize(13);
    doc.text("Test History", 14, y);
    y += 8;
    doc.setFontSize(10);
    results.forEach((r) => {
      if (y > 270) { doc.addPage(); y = 20; }
      doc.text(`${r.testTitle} — ${r.score}/${r.total} (${Math.round((r.score / r.total) * 100)}%) — ${new Date(r.date).toLocaleDateString()}`, 18, y);
      y += 6;
    });

    doc.save(`${user.name.replace(/\s+/g, "_")}_progress_report.pdf`);
  };

  return (
    <div className="page">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
        <div>
          <h1 className="page-title">Progress Dashboard</h1>
          <p className="page-subtitle">Track your test history and topic-wise performance over time.</p>
        </div>
        <button className="btn-secondary" onClick={exportPDF}><FiDownload /> Export as PDF</button>
      </div>

      <div className="card">
        <h2>Topic-wise Scores</h2>
        {Object.keys(topicStats).length === 0 ? (
          <p className="muted">Complete a mock test to see your topic-wise breakdown.</p>
        ) : (
          <div className="topic-bars">
            {Object.entries(topicStats).map(([topic, pct]) => (
              <div key={topic} className="topic-bar-row">
                <div className="topic-bar-label">
                  <span>{topic}</span>
                  <span>{pct}%</span>
                </div>
                <ProgressBar percent={pct} color={pct < 60 ? "#dc2626" : "#16a34a"} />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h2>Strong Topics</h2>
          {strong.length === 0 ? <p className="muted">No data yet.</p> :
            <ul className="bullet-list">{strong.map((t) => <li key={t.topic}>{t.topic} — {t.pct}%</li>)}</ul>}
        </div>
        <div className="card">
          <h2>Weak Topics</h2>
          {weak.length === 0 ? <p className="muted">No data yet.</p> :
            <ul className="bullet-list">{weak.map((t) => <li key={t.topic}>{t.topic} — {t.pct}%</li>)}</ul>}
        </div>
      </div>

      <div className="card">
        <h2>Test History</h2>
        {results.length === 0 ? (
          <p className="muted">You haven't taken any tests yet.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr><th>Test</th><th>Date</th><th>Score</th><th>Percentage</th></tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.id}>
                  <td>{r.testTitle}</td>
                  <td>{new Date(r.date).toLocaleDateString()}</td>
                  <td>{r.score}/{r.total}</td>
                  <td>{Math.round((r.score / r.total) * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
