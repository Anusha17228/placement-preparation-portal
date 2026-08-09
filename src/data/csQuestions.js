export const csTopics = [
  { id: "dsa", name: "Data Structures", icon: "🗂️" },
  { id: "dbms", name: "DBMS", icon: "🗄️" },
  { id: "os", name: "Operating Systems", icon: "💻" },
  { id: "cn", name: "Computer Networks", icon: "🌐" },
  { id: "oop", name: "OOP", icon: "🧱" },
  { id: "sql", name: "SQL", icon: "🔍" }
];

export const csQuestions = {
  dsa: [
    { q: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], answer: 1, explanation: "Binary search halves the search space each iteration, giving O(log n) time." },
    { q: "Which data structure uses FIFO order?", options: ["Stack", "Queue", "Tree", "Graph"], answer: 1, explanation: "A queue processes elements in First-In-First-Out order." },
    { q: "What is the worst-case time complexity of quicksort?", options: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], answer: 2, explanation: "Quicksort degrades to O(n²) when the pivot repeatedly splits the array unevenly." },
    { q: "Which traversal of a BST gives sorted order?", options: ["Preorder", "Inorder", "Postorder", "Level order"], answer: 1, explanation: "Inorder traversal (Left-Root-Right) visits BST nodes in ascending sorted order." },
    { q: "What is the space complexity of merge sort?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], answer: 2, explanation: "Merge sort requires O(n) auxiliary space for merging subarrays." }
  ],
  dbms: [
    { q: "What does ACID stand for in DBMS?", options: ["Atomicity, Consistency, Isolation, Durability", "Access, Control, Isolation, Data", "Atomicity, Control, Integrity, Durability", "Access, Consistency, Integrity, Data"], answer: 0, explanation: "ACID properties ensure reliable transaction processing in databases." },
    { q: "What is normalization used for?", options: ["Increasing redundancy", "Reducing data redundancy", "Encrypting data", "Increasing storage"], answer: 1, explanation: "Normalization organizes data to minimize redundancy and dependency issues." },
    { q: "What is a foreign key?", options: ["A key unique to a table", "A key that references a primary key in another table", "An encrypted key", "A key with null values"], answer: 1, explanation: "A foreign key establishes a link between two tables by referencing another table's primary key." },
    { q: "What is a deadlock in a database?", options: ["A crashed server", "Two transactions waiting on each other indefinitely", "A slow query", "A missing index"], answer: 1, explanation: "Deadlock occurs when two or more transactions each hold a lock the other needs, causing an indefinite wait." },
    { q: "Which normal form removes transitive dependency?", options: ["1NF", "2NF", "3NF", "BCNF"], answer: 2, explanation: "Third Normal Form (3NF) eliminates transitive dependencies on the primary key." }
  ],
  os: [
    { q: "What is a process?", options: ["A program in execution", "A file on disk", "A hardware device", "A network packet"], answer: 0, explanation: "A process is an instance of a program that is currently being executed." },
    { q: "What is the difference between a process and a thread?", options: ["No difference", "A thread is a lightweight unit within a process sharing its memory", "A process is inside a thread", "Threads have separate memory always"], answer: 1, explanation: "Threads within the same process share memory space, while processes have separate memory." },
    { q: "What is virtual memory?", options: ["Extra RAM chip", "A technique using disk space to extend RAM", "Cache memory", "ROM"], answer: 1, explanation: "Virtual memory lets the OS use disk space as an extension of physical RAM." },
    { q: "What is a deadlock in OS?", options: ["A CPU crash", "A set of processes blocked because each holds a resource needed by another", "A memory leak", "A page fault"], answer: 1, explanation: "Deadlock is a state where processes are stuck waiting on each other's held resources indefinitely." },
    { q: "What is paging?", options: ["A memory management scheme that eliminates external fragmentation", "A CPU scheduling algorithm", "A file system", "A type of interrupt"], answer: 0, explanation: "Paging divides memory into fixed-size blocks (pages) to avoid external fragmentation." }
  ],
  cn: [
    { q: "How many layers does the OSI model have?", options: ["5", "6", "7", "8"], answer: 2, explanation: "The OSI model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application." },
    { q: "Which protocol is connection-oriented?", options: ["UDP", "TCP", "IP", "ICMP"], answer: 1, explanation: "TCP establishes a connection via a handshake before transmitting data, making it connection-oriented." },
    { q: "What is the default port for HTTP?", options: ["21", "25", "80", "443"], answer: 2, explanation: "HTTP uses port 80 by default; HTTPS uses port 443." },
    { q: "What does DNS do?", options: ["Encrypts data", "Translates domain names to IP addresses", "Routes packets", "Manages firewalls"], answer: 1, explanation: "DNS (Domain Name System) resolves human-readable domain names into IP addresses." },
    { q: "What is the purpose of a subnet mask?", options: ["Encrypt traffic", "Divide a network into sub-networks", "Block ports", "Assign MAC addresses"], answer: 1, explanation: "A subnet mask divides an IP network into smaller subnetworks for better management." }
  ],
  oop: [
    { q: "What is encapsulation?", options: ["Hiding implementation details and exposing only necessary parts", "Creating multiple classes", "Inheriting from a class", "Overloading functions"], answer: 0, explanation: "Encapsulation bundles data and methods together while restricting direct access to internal state." },
    { q: "What is polymorphism?", options: ["Having multiple constructors", "The ability of an object to take many forms", "Hiding data", "Creating static methods"], answer: 1, explanation: "Polymorphism allows the same interface/method to behave differently based on the object calling it." },
    { q: "What is the difference between method overloading and overriding?", options: ["No difference", "Overloading is compile-time, overriding is runtime polymorphism", "Overriding is compile-time only", "Overloading needs inheritance"], answer: 1, explanation: "Overloading resolves at compile-time (same class, different parameters); overriding resolves at runtime (subclass redefining a method)." },
    { q: "What is inheritance?", options: ["A class acquiring properties of another class", "Hiding data", "Creating objects", "A type of loop"], answer: 0, explanation: "Inheritance lets a class (child) acquire properties and behaviors of another class (parent)." },
    { q: "What is an abstract class?", options: ["A class that cannot be instantiated and may have abstract methods", "A final class", "A class with only static methods", "An interface"], answer: 0, explanation: "An abstract class cannot be instantiated directly and often declares methods to be implemented by subclasses." }
  ],
  sql: [
    { q: "Which SQL clause is used to filter groups?", options: ["WHERE", "HAVING", "GROUP BY", "ORDER BY"], answer: 1, explanation: "HAVING filters groups after aggregation, while WHERE filters rows before grouping." },
    { q: "Which join returns all records from both tables, matched where possible?", options: ["INNER JOIN", "LEFT JOIN", "FULL OUTER JOIN", "RIGHT JOIN"], answer: 2, explanation: "FULL OUTER JOIN returns all rows from both tables, with NULLs where there's no match." },
    { q: "What does the DISTINCT keyword do?", options: ["Sorts results", "Removes duplicate rows", "Filters rows", "Groups rows"], answer: 1, explanation: "DISTINCT removes duplicate rows from the query result set." },
    { q: "What is a primary key?", options: ["A key with duplicate values allowed", "A unique identifier for table rows that cannot be null", "An index only", "A foreign reference"], answer: 1, explanation: "A primary key uniquely identifies each row in a table and cannot contain NULL values." },
    { q: "What does the SQL command 'TRUNCATE' do?", options: ["Deletes specific rows", "Removes all rows and resets identity, faster than DELETE", "Deletes the table structure", "Updates all rows"], answer: 1, explanation: "TRUNCATE quickly removes all rows in a table without logging individual row deletions." }
  ]
};
