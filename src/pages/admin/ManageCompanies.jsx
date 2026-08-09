import { useState, useEffect } from "react";
import { companies as staticCompanies } from "../../data/companies";

const STORAGE_KEY = "pph_admin_companies_overlay";

const loadOverlay = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
const saveOverlay = (list) => localStorage.setItem(STORAGE_KEY, JSON.stringify(list));

export default function ManageCompanies() {
  const [extra, setExtra] = useState(loadOverlay());
  const [form, setForm] = useState({ name: "", industry: "", package: "", eligibility: "" });

  useEffect(() => saveOverlay(extra), [extra]);

  const allCompanies = [...staticCompanies, ...extra];

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name) return;
    const newCompany = {
      id: `custom-${Date.now()}`,
      logo: "🏢",
      hiringProcess: [],
      rounds: [],
      previousQuestions: [],
      faqs: [],
      tips: "",
      ...form
    };
    setExtra([...extra, newCompany]);
    setForm({ name: "", industry: "", package: "", eligibility: "" });
  };

  const handleDelete = (id) => setExtra(extra.filter((c) => c.id !== id));

  return (
    <div className="page">
      <h1 className="page-title">Manage Companies</h1>
      <p className="page-subtitle">Add new companies or remove custom ones you've added.</p>

      <div className="card">
        <h2>Add Company</h2>
        <form onSubmit={handleAdd} className="admin-form">
          <input placeholder="Company Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input placeholder="Industry" value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} />
          <input placeholder="Package (e.g. ₹5 LPA)" value={form.package} onChange={(e) => setForm({ ...form, package: e.target.value })} />
          <input placeholder="Eligibility" value={form.eligibility} onChange={(e) => setForm({ ...form, eligibility: e.target.value })} />
          <button type="submit" className="btn-primary">Add Company</button>
        </form>
      </div>

      <div className="card">
        <h2>All Companies ({allCompanies.length})</h2>
        <table className="data-table">
          <thead><tr><th>Name</th><th>Industry</th><th>Package</th><th>Source</th><th></th></tr></thead>
          <tbody>
            {allCompanies.map((c) => (
              <tr key={c.id}>
                <td>{c.logo} {c.name}</td>
                <td>{c.industry}</td>
                <td>{c.package}</td>
                <td>{staticCompanies.find((s) => s.id === c.id) ? "Built-in" : "Custom"}</td>
                <td>
                  {!staticCompanies.find((s) => s.id === c.id) && (
                    <button className="btn-danger sm" onClick={() => handleDelete(c.id)}>Delete</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
