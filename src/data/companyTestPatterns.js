// Company-specific test patterns that mimic real hiring assessments.
// Each references question categories/topics from the existing question pool.
export const companyTestPatterns = [
  {
    id: "tcs-nqt",
    company: "TCS",
    logo: "🔵",
    title: "TCS NQT Pattern",
    description: "Numerical ability, verbal, reasoning, and coding — mirrors TCS's National Qualifier Test structure.",
    duration: 25 * 60,
    sections: [
      { category: "Aptitude", topic: "quant", count: 5, label: "Numerical Ability" },
      { category: "Aptitude", topic: "verbal", count: 4, label: "Verbal Ability" },
      { category: "Aptitude", topic: "logical", count: 4, label: "Reasoning" },
      { category: "CS", topic: "dsa", count: 3, label: "Programming Logic" }
    ]
  },
  {
    id: "infosys-infytrack",
    company: "Infosys",
    logo: "🔷",
    title: "Infytrack Pattern",
    description: "Aptitude plus pseudocode-heavy CS questions — mirrors Infosys' Infytrack assessment.",
    duration: 20 * 60,
    sections: [
      { category: "Aptitude", topic: "quant", count: 4, label: "Quant" },
      { category: "Aptitude", topic: "logical", count: 4, label: "Logical Reasoning" },
      { category: "CS", topic: "oop", count: 3, label: "OOP Pseudocode" },
      { category: "CS", topic: "dbms", count: 3, label: "DBMS" }
    ]
  },
  {
    id: "wipro-nlth",
    company: "Wipro",
    logo: "🟢",
    title: "WILP NLTH Pattern",
    description: "Verbal, aptitude, and core CS — mirrors Wipro's National Level Talent Hunt.",
    duration: 22 * 60,
    sections: [
      { category: "Aptitude", topic: "verbal", count: 5, label: "Verbal" },
      { category: "Aptitude", topic: "quant", count: 4, label: "Aptitude" },
      { category: "CS", topic: "os", count: 3, label: "Operating Systems" },
      { category: "CS", topic: "dsa", count: 3, label: "Data Structures" }
    ]
  },
  {
    id: "amazon-oa",
    company: "Amazon",
    logo: "🟠",
    title: "Amazon OA Pattern",
    description: "CS-fundamentals heavy, closer to Amazon's Online Assessment style for SDE roles.",
    duration: 20 * 60,
    sections: [
      { category: "CS", topic: "dsa", count: 5, label: "Data Structures & Algorithms" },
      { category: "CS", topic: "oop", count: 3, label: "OOP" },
      { category: "CS", topic: "os", count: 3, label: "Operating Systems" },
      { category: "Aptitude", topic: "logical", count: 3, label: "Logical Reasoning" }
    ]
  },
  {
    id: "accenture-cognitive",
    company: "Accenture",
    logo: "🟣",
    title: "Cognitive Assessment Pattern",
    description: "Reasoning and situational-style aptitude mixed with core technical basics.",
    duration: 18 * 60,
    sections: [
      { category: "Aptitude", topic: "logical", count: 5, label: "Cognitive Reasoning" },
      { category: "Aptitude", topic: "verbal", count: 3, label: "Verbal" },
      { category: "CS", topic: "sql", count: 3, label: "SQL" },
      { category: "CS", topic: "dbms", count: 3, label: "DBMS" }
    ]
  }
];

export const getQuestionsForCompanyTest = (pattern, aptitudeQuestions, csQuestions) => {
  const result = [];
  pattern.sections.forEach((section) => {
    const source = section.category === "Aptitude" ? aptitudeQuestions[section.topic] : csQuestions[section.topic];
    if (!source) return;
    const shuffled = [...source].sort(() => Math.random() - 0.5).slice(0, section.count);
    shuffled.forEach((q, i) => {
      result.push({
        id: `${pattern.id}-${section.topic}-${i}`,
        category: section.category,
        topic: section.topic,
        sectionLabel: section.label,
        ...q
      });
    });
  });
  return result;
};
