export const companies = [
  {
    id: "tcs",
    name: "TCS",
    logo: "🔵",
    industry: "IT Services",
    eligibility: "60% throughout academics, no active backlogs",
    package: "₹3.36 LPA - ₹7 LPA (NQT)",
    hiringProcess: ["Online Registration", "TCS NQT (Aptitude + Coding)", "Technical Interview", "HR Interview"],
    rounds: [
      { name: "TCS NQT", desc: "Numerical ability, verbal ability, reasoning, and 2 coding questions in 90 minutes." },
      { name: "Technical Interview", desc: "Core CS subjects, projects, and one coding problem on the whiteboard." },
      { name: "HR Interview", desc: "Background check, relocation, and culture-fit questions." }
    ],
    previousQuestions: [
      "What is the difference between array and linked list?",
      "Explain normalization in DBMS with an example.",
      "What happens when you type a URL in the browser?",
      "Write a program to check if a string is a palindrome.",
      "What is the difference between process and thread?"
    ],
    faqs: [
      { q: "Is TCS NQT tough?", a: "It's moderate difficulty — strong basics in aptitude and one programming language are enough." },
      { q: "Can I retake TCS NQT?", a: "Yes, TCS usually allows reattempts after a cooldown period defined in the notification." }
    ],
    tips: "Focus heavily on quantitative aptitude and basic coding logic (arrays, strings, loops). TCS interviews are largely fundamentals-driven, not advanced DSA."
  },
  {
    id: "infosys",
    name: "Infosys",
    logo: "🔷",
    industry: "IT Services",
    eligibility: "65% throughout academics (varies by drive), no standing backlogs",
    package: "₹3.6 LPA - ₹9.5 LPA (Digital Specialist)",
    hiringProcess: ["Infytrack Test", "Technical Interview", "HR Interview"],
    rounds: [
      { name: "Infytrack (Aptitude + Pseudocode)", desc: "Quant, logical reasoning, verbal, and pseudocode-based questions." },
      { name: "Technical Interview", desc: "Programming fundamentals, DBMS, OOP concepts, and a live coding problem." },
      { name: "HR Interview", desc: "Behavioral questions and willingness to relocate/rotate shifts." }
    ],
    previousQuestions: [
      "Explain OOP concepts with real-life examples.",
      "What is the difference between SQL and NoSQL?",
      "Find the missing number in an array of 1 to N.",
      "What is a deadlock? How can it be prevented?",
      "Explain the SDLC model you used in your project."
    ],
    faqs: [
      { q: "What is pseudocode round?", a: "You're shown code snippets and asked to identify the output or the bug rather than writing full programs." },
      { q: "How many interview rounds does Infosys have?", a: "Typically one technical and one HR round, sometimes combined." }
    ],
    tips: "Practice reading pseudocode carefully — Infosys tests logic comprehension more than raw coding speed."
  },
  {
    id: "wipro",
    name: "Wipro",
    logo: "🟢",
    industry: "IT Services",
    eligibility: "60% throughout, no active backlog at time of joining",
    package: "₹3.5 LPA - ₹6.5 LPA (WILP/Elite)",
    hiringProcess: ["WIPRO NLTH", "Business Discussion", "HR Interview"],
    rounds: [
      { name: "WILP NLTH Test", desc: "Verbal, aptitude, reasoning, essay writing, and coding round." },
      { name: "Business Discussion", desc: "Technical + HR combined round discussing projects and fundamentals." }
    ],
    previousQuestions: [
      "What are the differences between C and C++?",
      "Explain your final year project in detail.",
      "What is indexing in a database?",
      "Reverse a linked list without extra space.",
      "What is polymorphism? Give an example."
    ],
    faqs: [
      { q: "Does Wipro ask for an essay?", a: "Yes, NLTH includes a written English essay of about 200 words on a given topic." }
    ],
    tips: "Keep your project explanation crisp and be ready to justify every technology choice you made."
  },
  {
    id: "amazon",
    name: "Amazon",
    logo: "🟠",
    industry: "E-commerce / Cloud",
    eligibility: "No strict CGPA cutoff typically, strong DSA skills expected",
    package: "₹18 LPA - ₹44 LPA (SDE-1)",
    hiringProcess: ["Online Assessment", "Technical Interview 1", "Technical Interview 2", "Bar Raiser Round"],
    rounds: [
      { name: "Online Assessment", desc: "2 DSA problems (medium-hard) + Amazon Leadership Principles questionnaire." },
      { name: "Technical Interview 1", desc: "DSA problem solving on a shared editor, focus on optimal complexity." },
      { name: "Technical Interview 2", desc: "System design basics (for experienced) + more DSA + CS fundamentals." },
      { name: "Bar Raiser Round", desc: "Deep dive on leadership principles with behavioral STAR-format questions." }
    ],
    previousQuestions: [
      "Find the kth largest element in an array.",
      "Design a LRU Cache.",
      "Detect a cycle in a linked list.",
      "Tell me about a time you disagreed with a teammate.",
      "Given a binary tree, find its maximum depth."
    ],
    faqs: [
      { q: "How important are Leadership Principles?", a: "Very — Amazon evaluates every round against its 16 LPs, especially 'Customer Obsession' and 'Ownership'." },
      { q: "What level of DSA is expected?", a: "Comfort with arrays, trees, graphs, DP, and ability to discuss time/space tradeoffs." }
    ],
    tips: "Prepare 2-3 STAR stories per Leadership Principle in advance — this matters as much as your coding."
  },
  {
    id: "accenture",
    name: "Accenture",
    logo: "🟣",
    industry: "IT Consulting",
    eligibility: "60% throughout academics, no active backlog",
    package: "₹4.5 LPA - ₹6.5 LPA",
    hiringProcess: ["Cognitive & Technical Assessment", "Coding Assessment", "Communication Assessment", "HR/Technical Interview"],
    rounds: [
      { name: "Cognitive Assessment", desc: "Verbal, reasoning, numerical ability, and situational judgment." },
      { name: "Coding Assessment", desc: "One coding problem to be solved in a supported language." },
      { name: "Interview", desc: "Combined technical + HR round on projects and communication." }
    ],
    previousQuestions: [
      "What is cloud computing? Name its types.",
      "Explain the difference between primary key and foreign key.",
      "Write a program to find factorial of a number.",
      "What are your strengths and weaknesses?",
      "Explain Agile methodology."
    ],
    faqs: [
      { q: "Is coding round mandatory for all profiles?", a: "Yes, even for non-technical entry roles a basic coding round is included." }
    ],
    tips: "Communication assessment matters more here than at other IT firms — practice clear, structured spoken answers."
  },
  {
    id: "cognizant",
    name: "Cognizant",
    logo: "🔵",
    industry: "IT Services",
    eligibility: "60% throughout, no active backlogs",
    package: "₹4 LPA - ₹6 LPA (GenC)",
    hiringProcess: ["AMCAT-based Test", "Technical Interview", "HR Interview"],
    rounds: [
      { name: "Online Test", desc: "Aptitude, verbal, automata coding round with 1-2 questions." },
      { name: "Technical Interview", desc: "Programming basics, DBMS, and a puzzle or two." },
      { name: "HR Interview", desc: "Standard fitment and relocation questions." }
    ],
    previousQuestions: [
      "What is the difference between stack and queue?",
      "Explain ACID properties in DBMS.",
      "Write a program to check for prime numbers.",
      "What is exception handling in Java?",
      "Describe a challenging bug you fixed."
    ],
    faqs: [
      { q: "What is the automata round?", a: "A coding round with pattern-based questions testing logic building rather than advanced algorithms." }
    ],
    tips: "Practice basic pattern printing and number-based coding problems — a recurring theme in Cognizant's automata round."
  },
  {
    id: "google",
    name: "Google",
    logo: "🔴",
    industry: "Product / Cloud",
    eligibility: "Strong DSA and CS fundamentals, no fixed CGPA cutoff",
    package: "₹35 LPA - ₹60 LPA+ (SWE)",
    hiringProcess: ["Online Assessment", "Technical Interview Rounds (2-4)", "Googleyness & Leadership Round"],
    rounds: [
      { name: "Online Assessment", desc: "2 coding problems focused on algorithmic efficiency." },
      { name: "Technical Interviews", desc: "Multiple rounds on data structures, algorithms, and problem-solving approach." },
      { name: "Googleyness Round", desc: "Culture fit, collaboration style, and handling ambiguity." }
    ],
    previousQuestions: [
      "Find the longest palindromic substring.",
      "Design a URL shortening service.",
      "Explain time complexity of quicksort in best/worst case.",
      "Merge k sorted linked lists.",
      "How would you detect and handle a deadlock?"
    ],
    faqs: [
      { q: "How many rounds does Google have?", a: "Typically one OA followed by 2-4 technical rounds and a Googleyness round for final evaluation." }
    ],
    tips: "Think out loud during interviews — Google evaluates your problem-solving process as much as the final answer."
  },
  {
    id: "microsoft",
    name: "Microsoft",
    logo: "🟦",
    industry: "Product / Cloud",
    eligibility: "Strong CS fundamentals, no strict CGPA cutoff",
    package: "₹28 LPA - ₹50 LPA+ (SDE)",
    hiringProcess: ["Online Assessment", "Technical Interviews (2-3)", "HR/As-Appropriate Round"],
    rounds: [
      { name: "Online Assessment", desc: "2 coding questions plus MCQs on CS fundamentals." },
      { name: "Technical Interviews", desc: "DSA, problem solving, and occasionally system design basics." },
      { name: "HR Round", desc: "Behavioral and culture-fit discussion." }
    ],
    previousQuestions: [
      "Implement a LRU cache with O(1) operations.",
      "Find the lowest common ancestor in a binary tree.",
      "What is the difference between abstract class and interface?",
      "Explain normalization vs denormalization.",
      "How do you handle conflicting priorities in a project?"
    ],
    faqs: [
      { q: "Does Microsoft ask system design for freshers?", a: "Rarely in depth, but basic scalability thinking is a plus in the final rounds." }
    ],
    tips: "Be thorough with tree and graph problems — they show up frequently across Microsoft's interview rounds."
  },
  {
    id: "capgemini",
    name: "Capgemini",
    logo: "🔵",
    industry: "IT Consulting",
    eligibility: "60% throughout academics, no active backlogs",
    package: "₹3.8 LPA - ₹7.5 LPA",
    hiringProcess: ["Pseudocode Test", "Coding Test", "Technical Interview", "HR Interview"],
    rounds: [
      { name: "Pseudocode Round", desc: "Game-based assessment testing logical thinking through pseudocode." },
      { name: "Coding Test", desc: "1-2 programming problems in a language of choice." },
      { name: "Interview", desc: "Combined technical and HR discussion on fundamentals and fitment." }
    ],
    previousQuestions: [
      "What is method overloading and overriding?",
      "Explain the working of a hash table.",
      "Write a program to reverse a string without built-in functions.",
      "What is your understanding of cloud computing?",
      "Why do you want to join Capgemini?"
    ],
    faqs: [
      { q: "What is the pseudocode game round about?", a: "It's a gamified assessment (Pymetrics-style) measuring logical and analytical thinking, not traditional coding." }
    ],
    tips: "The pseudocode game round rewards quick, calm logical thinking — practice similar puzzle games beforehand."
  },
  {
    id: "hcltech",
    name: "HCLTech",
    logo: "🟢",
    industry: "IT Services",
    eligibility: "60% throughout, no active backlogs",
    package: "₹3.5 LPA - ₹6 LPA",
    hiringProcess: ["Online Assessment", "Technical Interview", "HR Interview"],
    rounds: [
      { name: "Online Assessment", desc: "Aptitude, verbal, and basic coding questions." },
      { name: "Technical Interview", desc: "Core subjects and a project deep-dive." },
      { name: "HR Interview", desc: "Fitment, relocation, and salary discussion." }
    ],
    previousQuestions: [
      "What is the difference between compiler and interpreter?",
      "Explain the OSI model layers.",
      "Write a program for bubble sort.",
      "What are joins in SQL? Name the types.",
      "Tell me about yourself."
    ],
    faqs: [
      { q: "Is HCLTech's process lengthy?", a: "Usually a same-day process with 2-3 rounds for campus hires." }
    ],
    tips: "Be very comfortable explaining SQL joins and basic networking — these come up frequently."
  },
  {
    id: "techmahindra",
    name: "Tech Mahindra",
    logo: "🔴",
    industry: "IT Services / Telecom",
    eligibility: "60% throughout academics, no active backlogs",
    package: "₹3.25 LPA - ₹6 LPA",
    hiringProcess: ["Online Test", "Technical Interview", "HR Interview"],
    rounds: [
      { name: "Online Test", desc: "Aptitude, English, and basic technical MCQs." },
      { name: "Technical Interview", desc: "Programming basics and CS fundamentals." },
      { name: "HR Interview", desc: "Communication and fitment assessment." }
    ],
    previousQuestions: [
      "What is multithreading?",
      "Explain the difference between GET and POST methods.",
      "Write a program to check for an Armstrong number.",
      "What is the use of the 'static' keyword in Java?",
      "Why should we hire you?"
    ],
    faqs: [
      { q: "Does Tech Mahindra hire for telecom-specific roles too?", a: "Yes, alongside IT services roles, telecom domain roles are also offered to some candidates." }
    ],
    tips: "Basic networking and telecom-domain awareness can be a differentiator given the company's telecom roots."
  },
  {
    id: "flipkart",
    name: "Flipkart",
    logo: "🟡",
    industry: "E-commerce",
    eligibility: "Strong DSA skills, no fixed CGPA cutoff",
    package: "₹20 LPA - ₹44 LPA (SDE-1)",
    hiringProcess: ["Online Assessment", "Technical Interviews (2-3)", "Hiring Manager Round"],
    rounds: [
      { name: "Online Assessment", desc: "2 DSA problems plus CS fundamentals MCQs." },
      { name: "Technical Interviews", desc: "DSA, problem-solving, and low-level design questions." },
      { name: "Hiring Manager Round", desc: "Behavioral fit and motivation for e-commerce/product roles." }
    ],
    previousQuestions: [
      "Design a parking lot system (LLD).",
      "Find all pairs in an array with a given sum.",
      "Explain indexing strategies in databases.",
      "Rotate an array by k positions in-place.",
      "How do you prioritize features under a tight deadline?"
    ],
    faqs: [
      { q: "Does Flipkart ask low-level design?", a: "Yes, for SDE-1 roles, basic OOP-based low-level design questions are common." }
    ],
    tips: "Practice object-oriented low-level design (parking lot, library system, etc.) alongside standard DSA."
  }
];

export const getCompanyById = (id) => companies.find((c) => c.id === id);
