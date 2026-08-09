import { useState } from "react";

const KEY = "pph_placement_date";

function getStoredDate() {
  const stored = localStorage.getItem(KEY);
  if (stored) return stored;
  // Default: 45 days from now
  const d = new Date();
  d.setDate(d.getDate() + 45);
  return d.toISOString().slice(0, 10);
}

export default function CountdownBanner() {
  const [date, setDate] = useState(getStoredDate());
  const [editing, setEditing] = useState(false);

  const daysLeft = Math.max(0, Math.ceil((new Date(date) - new Date()) / (1000 * 60 * 60 * 24)));

  const handleChange = (e) => {
    setDate(e.target.value);
    localStorage.setItem(KEY, e.target.value);
  };

  return (
    <div className="countdown-banner">
      <div>
        <strong>{daysLeft}</strong> days left until your placement drive
      </div>
      {editing ? (
        <input type="date" value={date} onChange={handleChange} onBlur={() => setEditing(false)} autoFocus className="countdown-date-input" />
      ) : (
        <button className="countdown-edit-btn" onClick={() => setEditing(true)}>Set date</button>
      )}
    </div>
  );
}
