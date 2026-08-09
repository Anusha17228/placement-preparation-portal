import { useState } from "react";
import { Link } from "react-router-dom";
import { companies } from "../../data/companies";
import { SearchBar } from "../../components/UI";

export default function Companies() {
  const [query, setQuery] = useState("");

  const filtered = companies.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.industry.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="page">
      <h1 className="page-title">Companies</h1>
      <p className="page-subtitle">Explore hiring processes, interview questions, and prep tips for {companies.length}+ companies.</p>

      <SearchBar value={query} onChange={setQuery} placeholder="Search companies by name or industry..." />

      <div className="company-grid">
        {filtered.map((c) => (
          <Link to={`/companies/${c.id}`} key={c.id} className="company-card">
            <div className="company-logo">{c.logo}</div>
            <div>
              <h3>{c.name}</h3>
              <p className="muted">{c.industry}</p>
              <p className="company-package">{c.package}</p>
            </div>
          </Link>
        ))}
        {filtered.length === 0 && <p className="muted">No companies match your search.</p>}
      </div>
    </div>
  );
}
