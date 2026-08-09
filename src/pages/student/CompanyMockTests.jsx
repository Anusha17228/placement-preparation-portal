import { useNavigate } from "react-router-dom";
import { companyTestPatterns } from "../../data/companyTestPatterns";
import { FiClock, FiLayers } from "react-icons/fi";

export default function CompanyMockTests() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1 className="page-title">Company-wise Mock Tests</h1>
      <p className="page-subtitle">Practice tests that mirror the real assessment pattern of top hiring companies.</p>

      <div className="test-grid">
        {companyTestPatterns.map((p) => (
          <div key={p.id} className="test-card">
            <div style={{ fontSize: "1.6rem", marginBottom: "6px" }}>{p.logo}</div>
            <h3>{p.title}</h3>
            <p className="muted" style={{ fontSize: "0.85rem" }}>{p.description}</p>
            <div className="test-meta">
              <span><FiClock /> {p.duration / 60} mins</span>
              <span><FiLayers /> {p.sections.length} sections</span>
            </div>
            <div className="test-categories">
              {p.sections.map((s) => <span key={s.label} className="company-tag">{s.label} ({s.count})</span>)}
            </div>
            <button className="btn-primary" onClick={() => navigate(`/company-test/${p.id}`)}>Start Test</button>
          </div>
        ))}
      </div>
    </div>
  );
}
