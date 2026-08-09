import { aptitudeQuestions } from "./aptitudeQuestions";
import { csQuestions } from "./csQuestions";

// Build a combined pool of tagged questions for mock tests
const buildPool = () => {
  const pool = [];
  Object.entries(aptitudeQuestions).forEach(([topic, qs]) => {
    qs.forEach((q, i) => pool.push({ id: `apt-${topic}-${i}`, category: "Aptitude", topic, ...q }));
  });
  Object.entries(csQuestions).forEach(([topic, qs]) => {
    qs.forEach((q, i) => pool.push({ id: `cs-${topic}-${i}`, category: "CS", topic, ...q }));
  });
  return pool;
};

export const questionPool = buildPool();

export const mockTests = [
  { id: "mt1", title: "Full Placement Readiness Test", duration: 20 * 60, categories: ["Aptitude", "CS"], questionCount: 15 },
  { id: "mt2", title: "Aptitude Sprint", duration: 10 * 60, categories: ["Aptitude"], questionCount: 10 },
  { id: "mt3", title: "CS Fundamentals Test", duration: 15 * 60, categories: ["CS"], questionCount: 12 }
];

export const getQuestionsForTest = (test) => {
  const filtered = questionPool.filter((q) => test.categories.includes(q.category));
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, test.questionCount);
};
