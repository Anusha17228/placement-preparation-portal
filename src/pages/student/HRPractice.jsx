import { hrQuestions } from "../../data/hrAndGdData";

export default function HRPractice() {
  return (
    <div className="page">
      <h1 className="page-title">HR Interview Prep</h1>
      <p className="page-subtitle">Common HR questions, sample answers, and tips to sound confident.</p>

      <div className="hr-list">
        {hrQuestions.map((item, i) => (
          <div key={i} className="card">
            <h3>{item.q}</h3>
            <p><strong>Sample approach:</strong> {item.sampleAnswer}</p>
            <p className="tip-line">💡 {item.tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
