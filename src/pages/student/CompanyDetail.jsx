import { useParams, Link } from "react-router-dom";
import { getCompanyById } from "../../data/companies";
import { codingQuestions } from "../../data/codingQuestions";

export default function CompanyDetail() {
  const { id } = useParams();
  const company = getCompanyById(id);
  const relatedCoding = codingQuestions.filter((q) => q.companies.includes(company?.name));

  if (!company) {
    return (
      <div className="page">
        <p>Company not found. <Link to="/companies">Go back to companies</Link>.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <Link to="/companies" className="link-arrow back-link">← Back to Companies</Link>
      <div className="company-header">
        <div className="company-logo-lg">{company.logo}</div>
        <div>
          <h1>{company.name}</h1>
          <p className="muted">{company.industry}</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h2>Eligibility Criteria</h2>
          <p>{company.eligibility}</p>
        </div>
        <div className="card">
          <h2>Salary Package</h2>
          <p>{company.package}</p>
        </div>
      </div>

      <div className="card">
        <h2>Hiring Process</h2>
        <div className="process-steps">
          {company.hiringProcess.map((step, i) => (
            <div className="process-step" key={i}>
              <span className="step-num">{i + 1}</span>
              {step}
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>Interview Rounds</h2>
        {company.rounds.map((r, i) => (
          <div key={i} className="round-item">
            <h4>{r.name}</h4>
            <p className="muted">{r.desc}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h2>Previous Interview Questions</h2>
        <ul className="bullet-list">
          {company.previousQuestions.map((q, i) => <li key={i}>{q}</li>)}
        </ul>
      </div>

      {relatedCoding.length > 0 && (
        <div className="card">
          <h2>Related Coding Questions</h2>
          <ul className="bullet-list">
            {relatedCoding.map((q) => (
              <li key={q.id}>
                <Link to="/practice/coding" className="link-arrow">{q.title} ({q.difficulty})</Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="card">
        <h2>Frequently Asked Questions</h2>
        {company.faqs.map((f, i) => (
          <div key={i} className="faq-item">
            <h4>{f.q}</h4>
            <p className="muted">{f.a}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h2>Preparation Tips</h2>
        <p>{company.tips}</p>
      </div>
    </div>
  );
}
