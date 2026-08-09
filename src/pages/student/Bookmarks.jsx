import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getBookmarks, toggleBookmark } from "../../utils/bookmarks";
import { FiTrash2 } from "react-icons/fi";

export default function Bookmarks() {
  const { user } = useAuth();
  const [items, setItems] = useState(getBookmarks(user.id));

  const remove = (item) => {
    const updated = toggleBookmark(user.id, item);
    setItems(updated);
  };

  return (
    <div className="page">
      <h1 className="page-title">Bookmarked Questions</h1>
      <p className="page-subtitle">Questions you've saved to revisit before your interviews.</p>

      {items.length === 0 ? (
        <div className="card"><p className="muted">No bookmarks yet — tap the bookmark icon on any question to save it here.</p></div>
      ) : (
        <div className="hr-list">
          {items.map((item) => (
            <div key={item.id} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                <div>
                  <span className="badge badge-default">{item.type}</span>
                  <h3 style={{ marginTop: "8px" }}>{item.question}</h3>
                  {item.explanation && <p className="muted">{item.explanation}</p>}
                </div>
                <button className="btn-danger sm" onClick={() => remove(item)}><FiTrash2 /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
