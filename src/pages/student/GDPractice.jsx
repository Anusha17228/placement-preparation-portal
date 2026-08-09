import { gdTopics, gdGeneralTips } from "../../data/hrAndGdData";

export default function GDPractice() {
  return (
    <div className="page">
      <h1 className="page-title">Group Discussion Prep</h1>
      <p className="page-subtitle">Popular GD topics with strategic angles, plus general tips.</p>

      <div className="card">
        <h2>General Tips</h2>
        <ul className="bullet-list">
          {gdGeneralTips.map((tip, i) => <li key={i}>{tip}</li>)}
        </ul>
      </div>

      <div className="hr-list">
        {gdTopics.map((item, i) => (
          <div key={i} className="card">
            <h3>{item.topic}</h3>
            <p className="tip-line">💡 {item.tips}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
