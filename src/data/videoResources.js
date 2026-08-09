// Curated YouTube search links per topic (search-based, not hardcoded video IDs, so links stay valid over time)
export const videoResources = {
  quant: { label: "Quantitative Aptitude", query: "quantitative aptitude for placements tutorial" },
  logical: { label: "Logical Reasoning", query: "logical reasoning tricks for placement tests" },
  verbal: { label: "Verbal Ability", query: "verbal ability English grammar placement prep" },
  dsa: { label: "Data Structures", query: "data structures and algorithms full course" },
  dbms: { label: "DBMS", query: "DBMS interview questions tutorial" },
  os: { label: "Operating Systems", query: "operating systems interview preparation" },
  cn: { label: "Computer Networks", query: "computer networks interview preparation" },
  oop: { label: "OOP", query: "object oriented programming concepts explained" },
  sql: { label: "SQL", query: "SQL interview questions tutorial" }
};

export const getVideoSearchUrl = (topic) => {
  const resource = videoResources[topic];
  if (!resource) return null;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(resource.query)}`;
};
