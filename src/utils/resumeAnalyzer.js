// Common ATS-tracked skill/tech keywords across placement-relevant domains.
const COMMON_KEYWORDS = [
  "javascript", "python", "java", "c++", "react", "node.js", "sql", "mongodb",
  "data structures", "algorithms", "git", "github", "aws", "rest api", "html",
  "css", "machine learning", "communication", "leadership", "teamwork",
  "problem solving", "agile", "docker", "linux", "oop", "dbms", "operating systems"
];

const ACTION_VERBS = [
  "developed", "built", "designed", "implemented", "created", "led", "managed",
  "improved", "optimized", "achieved", "collaborated", "analyzed", "automated"
];

function extractWords(text) {
  return text.toLowerCase().replace(/[^a-z0-9+.\s]/g, " ").split(/\s+/).filter(Boolean);
}

export function analyzeResume(resumeText, jobDescription) {
  const resumeLower = resumeText.toLowerCase();
  const jdLower = jobDescription.toLowerCase();

  // Extract keywords from JD (words/phrases from our known list that appear in JD)
  const jdKeywords = COMMON_KEYWORDS.filter((k) => jdLower.includes(k));
  // Also pull any capitalized tech-sounding words from JD as bonus keywords
  const jdWords = extractWords(jobDescription);
  const wordFreq = {};
  jdWords.forEach((w) => { if (w.length > 3) wordFreq[w] = (wordFreq[w] || 0) + 1; });
  const topJdWords = Object.entries(wordFreq)
    .filter(([w]) => !["with", "that", "this", "have", "will", "your", "role", "team", "work"].includes(w))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([w]) => w);

  const allTargetKeywords = [...new Set([...jdKeywords, ...topJdWords])];

  const matched = allTargetKeywords.filter((k) => resumeLower.includes(k));
  const missing = allTargetKeywords.filter((k) => !resumeLower.includes(k));

  const keywordScore = allTargetKeywords.length > 0
    ? Math.round((matched.length / allTargetKeywords.length) * 100)
    : 0;

  // Action verb usage
  const actionVerbsUsed = ACTION_VERBS.filter((v) => resumeLower.includes(v));
  const actionVerbScore = Math.min(100, Math.round((actionVerbsUsed.length / 6) * 100));

  // Length check (ATS-friendly resumes are typically 300-800 words for freshers)
  const wordCount = extractWords(resumeText).length;
  let lengthFeedback = "Good length.";
  let lengthScore = 100;
  if (wordCount < 150) { lengthFeedback = "Resume seems too short — add more detail on projects/skills."; lengthScore = 50; }
  else if (wordCount > 1000) { lengthFeedback = "Resume may be too long — aim to keep it concise (1 page for freshers)."; lengthScore = 60; }

  // Section presence check
  const sectionsToCheck = ["education", "experience", "project", "skill", "certification"];
  const sectionsFound = sectionsToCheck.filter((s) => resumeLower.includes(s));
  const sectionScore = Math.round((sectionsFound.length / sectionsToCheck.length) * 100);

  const overallScore = Math.round(
    keywordScore * 0.45 + actionVerbScore * 0.2 + lengthScore * 0.15 + sectionScore * 0.2
  );

  return {
    overallScore,
    keywordScore,
    matched,
    missing,
    actionVerbScore,
    actionVerbsUsed,
    lengthScore,
    lengthFeedback,
    wordCount,
    sectionScore,
    sectionsFound,
    sectionsMissing: sectionsToCheck.filter((s) => !sectionsFound.includes(s))
  };
}
