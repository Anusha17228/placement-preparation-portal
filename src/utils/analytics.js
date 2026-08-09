// Computes per-topic average scores from a list of test results.
// Each result: { id, userId, testTitle, date, score, total, breakdown: { topic: {correct, total} } }
export function computeTopicStats(results) {
  const totals = {};
  results.forEach((r) => {
    Object.entries(r.breakdown || {}).forEach(([topic, stat]) => {
      if (!totals[topic]) totals[topic] = { correct: 0, total: 0 };
      totals[topic].correct += stat.correct;
      totals[topic].total += stat.total;
    });
  });
  const percentages = {};
  Object.entries(totals).forEach(([topic, { correct, total }]) => {
    percentages[topic] = total > 0 ? Math.round((correct / total) * 100) : 0;
  });
  return percentages;
}

export function getWeakStrongTopics(topicStats, threshold = 60) {
  const weak = [];
  const strong = [];
  Object.entries(topicStats).forEach(([topic, pct]) => {
    if (pct < threshold) weak.push({ topic, pct });
    else strong.push({ topic, pct });
  });
  weak.sort((a, b) => a.pct - b.pct);
  strong.sort((a, b) => b.pct - a.pct);
  return { weak, strong };
}

const RECOMMENDATION_RULES = [
  { topic: "quant", label: "Quantitative Aptitude", advice: "Revisit core formulas and practice 15 questions daily.", link: "/practice/aptitude" },
  { topic: "logical", label: "Logical Reasoning", advice: "Practice pattern-based and puzzle questions for 20 minutes daily.", link: "/practice/aptitude" },
  { topic: "verbal", label: "Verbal Ability", advice: "Read a short passage daily and revise common grammar rules.", link: "/practice/aptitude" },
  { topic: "dbms", label: "DBMS", advice: "Revise normalization, keys, and ACID properties with examples.", link: "/practice/cs" },
  { topic: "os", label: "Operating Systems", advice: "Focus on process scheduling, deadlocks, and memory management.", link: "/practice/cs" },
  { topic: "cn", label: "Computer Networks", advice: "Revise OSI/TCP-IP layers and common protocols.", link: "/practice/cs" },
  { topic: "oop", label: "OOP", advice: "Practice explaining OOP pillars with real code examples.", link: "/practice/cs" },
  { topic: "sql", label: "SQL", advice: "Practice writing joins, subqueries, and aggregate functions.", link: "/practice/cs" },
  { topic: "dsa", label: "Data Structures", advice: "Revisit time complexities and core data structure operations.", link: "/practice/cs" }
];

export function getRecommendations(topicStats) {
  const { weak } = getWeakStrongTopics(topicStats);
  if (weak.length === 0) {
    return { recommendations: [], studyPlan: [] };
  }
  const recommendations = weak
    .map(({ topic, pct }) => {
      const rule = RECOMMENDATION_RULES.find((r) => r.topic === topic);
      if (!rule) return null;
      return { ...rule, score: pct };
    })
    .filter(Boolean);

  // Simple study plan generator: allocate more minutes to weaker topics
  const minutesPool = [45, 35, 30, 25, 20];
  const studyPlan = recommendations.slice(0, 5).map((r, i) => ({
    topic: r.label,
    minutes: minutesPool[i] || 20
  }));

  return { recommendations, studyPlan };
}
