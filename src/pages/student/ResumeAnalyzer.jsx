import { useState } from "react";
import { analyzeResume } from "../../utils/resumeAnalyzer";
import { ProgressBar, Badge } from "../../components/UI";

export default function ResumeAnalyzer() {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [fileName, setFileName] = useState("");

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);
    if (file.type === "text/plain") {
      const text = await file.text();
      setResumeText(text);
    } else {
      setResumeText((prev) => prev || "");
      alert("For PDF/DOCX resumes, please copy-paste the text content into the box below — direct file parsing isn't supported in this demo.");
    }
  };

  const handleAnalyze = () => {
    if (!resumeText.trim() || !jobDescription.trim()) return;
    setResult(analyzeResume(resumeText, jobDescription));
  };

  const scoreColor = (s) => (s >= 75 ? "#16a34a" : s >= 50 ? "#d97706" : "#dc2626");

  return (
    <div className="page">
      <h1 className="page-title">Resume Analyzer</h1>
      <p className="page-subtitle">Paste your resume and a target job description to get ATS keyword-match feedback.</p>

      <div className="dashboard-grid">
        <div className="card">
          <h2>Your Resume</h2>
          <input type="file" accept=".txt" onChange={handleFile} style={{ marginBottom: "10px" }} />
          {fileName && <p className="muted">Loaded: {fileName}</p>}
          <textarea
            className="resume-textarea"
            placeholder="Paste your resume text here..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
          />
        </div>
        <div className="card">
          <h2>Job Description</h2>
          <textarea
            className="resume-textarea"
            placeholder="Paste the job description you're targeting..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>
      </div>

      <button className="btn-primary" onClick={handleAnalyze} disabled={!resumeText.trim() || !jobDescription.trim()}>
        Analyze Resume
      </button>

      {result && (
        <div style={{ marginTop: "24px" }}>
          <div className="card" style={{ textAlign: "center" }}>
            <h2>Overall ATS Match Score</h2>
            <div style={{ fontSize: "2.4rem", fontWeight: 800, color: scoreColor(result.overallScore) }}>
              {result.overallScore}%
            </div>
            <ProgressBar percent={result.overallScore} color={scoreColor(result.overallScore)} />
          </div>

          <div className="dashboard-grid">
            <div className="card">
              <h3>Keyword Match ({result.keywordScore}%)</h3>
              <ProgressBar percent={result.keywordScore} color={scoreColor(result.keywordScore)} />
              <p className="muted" style={{ marginTop: "10px" }}>Matched keywords:</p>
              <div className="topic-chip-row">
                {result.matched.length ? result.matched.map((k) => <Badge key={k} tone="success">{k}</Badge>) : <span className="muted">None found</span>}
              </div>
              <p className="muted" style={{ marginTop: "12px" }}>Missing keywords to consider adding:</p>
              <div className="topic-chip-row">
                {result.missing.length ? result.missing.map((k) => <Badge key={k} tone="danger">{k}</Badge>) : <span className="muted">None — great coverage!</span>}
              </div>
            </div>

            <div className="card">
              <h3>Action Verbs ({result.actionVerbScore}%)</h3>
              <ProgressBar percent={result.actionVerbScore} color={scoreColor(result.actionVerbScore)} />
              <p className="muted" style={{ marginTop: "10px" }}>
                Using strong action verbs (built, led, optimized...) makes bullet points more impactful.
              </p>
              <div className="topic-chip-row">
                {result.actionVerbsUsed.length ? result.actionVerbsUsed.map((v) => <Badge key={v} tone="default">{v}</Badge>) : <span className="muted">None detected — try starting bullets with action verbs.</span>}
              </div>
            </div>

            <div className="card">
              <h3>Resume Structure ({result.sectionScore}%)</h3>
              <ProgressBar percent={result.sectionScore} color={scoreColor(result.sectionScore)} />
              {result.sectionsMissing.length > 0 && (
                <p className="muted" style={{ marginTop: "10px" }}>
                  Consider adding sections for: {result.sectionsMissing.join(", ")}
                </p>
              )}
            </div>

            <div className="card">
              <h3>Length Check</h3>
              <p>{result.wordCount} words</p>
              <p className="muted">{result.lengthFeedback}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
