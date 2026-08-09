import { useState } from "react";
import { aptitudeQuestions, aptitudeTopics } from "../../data/aptitudeQuestions";
import { csQuestions, csTopics } from "../../data/csQuestions";
import { codingQuestions } from "../../data/codingQuestions";
import { hrQuestions, gdTopics } from "../../data/hrAndGdData";

const categories = ["Aptitude", "CS Subjects", "Coding", "HR", "Group Discussion"];

export default function ManageQuestions() {
  const [active, setActive] = useState("Aptitude");

  const counts = {
    Aptitude: Object.values(aptitudeQuestions).flat().length,
    "CS Subjects": Object.values(csQuestions).flat().length,
    Coding: codingQuestions.length,
    HR: hrQuestions.length,
    "Group Discussion": gdTopics.length
  };

  return (
    <div className="page">
      <h1 className="page-title">Manage Questions</h1>
      <p className="page-subtitle">View question banks across all modules. Content is sourced from the platform's curated data set.</p>

      <div className="tab-row">
        {categories.map((c) => (
          <button key={c} className={"tab-btn" + (active === c ? " active" : "")} onClick={() => setActive(c)}>
            {c} ({counts[c]})
          </button>
        ))}
      </div>

      {active === "Aptitude" && (
        <div className="card">
          {aptitudeTopics.map((t) => (
            <div key={t.id} className="round-item">
              <h4>{t.icon} {t.name} — {aptitudeQuestions[t.id].length} questions</h4>
            </div>
          ))}
        </div>
      )}

      {active === "CS Subjects" && (
        <div className="card">
          {csTopics.map((t) => (
            <div key={t.id} className="round-item">
              <h4>{t.icon} {t.name} — {csQuestions[t.id].length} questions</h4>
            </div>
          ))}
        </div>
      )}

      {active === "Coding" && (
        <div className="card">
          <table className="data-table">
            <thead><tr><th>Title</th><th>Topic</th><th>Difficulty</th><th>Companies</th></tr></thead>
            <tbody>
              {codingQuestions.map((q) => (
                <tr key={q.id}>
                  <td>{q.title}</td><td>{q.topic}</td><td>{q.difficulty}</td><td>{q.companies.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {active === "HR" && (
        <div className="card">
          <ul className="bullet-list">{hrQuestions.map((h, i) => <li key={i}>{h.q}</li>)}</ul>
        </div>
      )}

      {active === "Group Discussion" && (
        <div className="card">
          <ul className="bullet-list">{gdTopics.map((g, i) => <li key={i}>{g.topic}</li>)}</ul>
        </div>
      )}
    </div>
  );
}
