import { useNavigate } from "react-router-dom";
import { mockTests } from "../../data/mockTests";
import { FiClock, FiHelpCircle } from "react-icons/fi";

export default function MockTests() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1 className="page-title">Mock Tests</h1>
      <p className="page-subtitle">Timed tests with auto-scoring to help you track your placement readiness.</p>

      <div className="test-grid">
        {mockTests.map((t) => (
          <div key={t.id} className="test-card">
            <h3>{t.title}</h3>
            <div className="test-meta">
              <span><FiClock /> {t.duration / 60} mins</span>
              <span><FiHelpCircle /> {t.questionCount} questions</span>
            </div>
            <div className="test-categories">
              {t.categories.map((c) => <span key={c} className="company-tag">{c}</span>)}
            </div>
            <button className="btn-primary" onClick={() => navigate(`/mock-test/${t.id}`)}>Start Test</button>
          </div>
        ))}
      </div>
    </div>
  );
}
