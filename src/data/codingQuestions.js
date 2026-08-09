export const codingTopics = ["Arrays", "Strings", "Linked List", "Trees", "Dynamic Programming", "Graphs"];

export const codingQuestions = [
  {
    id: "c1", title: "Two Sum", topic: "Arrays", difficulty: "Easy", companies: ["Amazon", "Google", "Flipkart"],
    problem: "Given an array of integers and a target value, return indices of the two numbers that add up to the target.",
    solution: `function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) return [map.get(complement), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
    explanation: "Use a hash map to store visited numbers with their index. For each number, check if its complement (target - num) already exists in the map — this gives O(n) time instead of O(n²) brute force."
  },
  {
    id: "c2", title: "Reverse a String", topic: "Strings", difficulty: "Easy", companies: ["TCS", "Infosys", "Wipro"],
    problem: "Write a function to reverse a given string without using built-in reverse methods.",
    solution: `function reverseString(str) {\n  let result = "";\n  for (let i = str.length - 1; i >= 0; i--) {\n    result += str[i];\n  }\n  return result;\n}`,
    explanation: "Iterate from the last character to the first, appending each character to a result string. Time complexity O(n)."
  },
  {
    id: "c3", title: "Detect Cycle in Linked List", topic: "Linked List", difficulty: "Medium", companies: ["Amazon", "Microsoft"],
    problem: "Given the head of a linked list, determine if it contains a cycle.",
    solution: `function hasCycle(head) {\n  let slow = head, fast = head;\n  while (fast && fast.next) {\n    slow = slow.next;\n    fast = fast.next.next;\n    if (slow === fast) return true;\n  }\n  return false;\n}`,
    explanation: "Floyd's Cycle Detection (slow/fast pointer). If a cycle exists, the fast pointer eventually meets the slow pointer inside the loop."
  },
  {
    id: "c4", title: "Maximum Depth of Binary Tree", topic: "Trees", difficulty: "Easy", companies: ["Google", "Microsoft", "Amazon"],
    problem: "Given the root of a binary tree, return its maximum depth.",
    solution: `function maxDepth(root) {\n  if (!root) return 0;\n  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}`,
    explanation: "Recursively compute the depth of left and right subtrees; the tree's depth is 1 + the larger of the two."
  },
  {
    id: "c5", title: "Fibonacci with Memoization", topic: "Dynamic Programming", difficulty: "Easy", companies: ["Accenture", "Cognizant"],
    problem: "Compute the nth Fibonacci number efficiently using memoization.",
    solution: `function fib(n, memo = {}) {\n  if (n <= 1) return n;\n  if (memo[n]) return memo[n];\n  memo[n] = fib(n - 1, memo) + fib(n - 2, memo);\n  return memo[n];\n}`,
    explanation: "Store already-computed Fibonacci values in a memo object to avoid recomputation, reducing time complexity from exponential to O(n)."
  },
  {
    id: "c6", title: "Check for Palindrome", topic: "Strings", difficulty: "Easy", companies: ["TCS", "Capgemini", "HCLTech"],
    problem: "Write a function to check whether a given string is a palindrome.",
    solution: `function isPalindrome(str) {\n  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");\n  return cleaned === cleaned.split("").reverse().join("");\n}`,
    explanation: "Normalize the string by removing non-alphanumeric characters and lowercasing it, then compare it with its reverse."
  },
  {
    id: "c7", title: "Rotate Array by K Positions", topic: "Arrays", difficulty: "Medium", companies: ["Flipkart", "Amazon"],
    problem: "Rotate an array to the right by k steps, in-place.",
    solution: `function rotate(nums, k) {\n  k = k % nums.length;\n  reverse(nums, 0, nums.length - 1);\n  reverse(nums, 0, k - 1);\n  reverse(nums, k, nums.length - 1);\n}\nfunction reverse(arr, start, end) {\n  while (start < end) {\n    [arr[start], arr[end]] = [arr[end], arr[start]];\n    start++; end--;\n  }\n}`,
    explanation: "The reversal trick: reverse the whole array, then reverse the first k and remaining n-k elements separately to achieve an in-place O(1) space rotation."
  },
  {
    id: "c8", title: "Lowest Common Ancestor in BST", topic: "Trees", difficulty: "Medium", companies: ["Microsoft", "Google"],
    problem: "Given a binary search tree, find the lowest common ancestor (LCA) of two given nodes.",
    solution: `function lowestCommonAncestor(root, p, q) {\n  let node = root;\n  while (node) {\n    if (p.val < node.val && q.val < node.val) node = node.left;\n    else if (p.val > node.val && q.val > node.val) node = node.right;\n    else return node;\n  }\n}`,
    explanation: "Leverage the BST property: if both nodes are smaller, go left; if both larger, go right; otherwise the current node is the split point (LCA)."
  },
  {
    id: "c9", title: "Longest Common Subsequence", topic: "Dynamic Programming", difficulty: "Hard", companies: ["Amazon", "Google"],
    problem: "Given two strings, find the length of their longest common subsequence.",
    solution: `function lcs(a, b) {\n  const dp = Array(a.length + 1).fill().map(() => Array(b.length + 1).fill(0));\n  for (let i = 1; i <= a.length; i++) {\n    for (let j = 1; j <= b.length; j++) {\n      if (a[i-1] === b[j-1]) dp[i][j] = dp[i-1][j-1] + 1;\n      else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);\n    }\n  }\n  return dp[a.length][b.length];\n}`,
    explanation: "Build a 2D DP table where dp[i][j] represents the LCS length of the first i and j characters of each string, using matches and max of neighboring cells."
  },
  {
    id: "c10", title: "Number of Islands", topic: "Graphs", difficulty: "Medium", companies: ["Amazon", "Microsoft", "Flipkart"],
    problem: "Given a 2D grid of '1's (land) and '0's (water), count the number of islands.",
    solution: `function numIslands(grid) {\n  let count = 0;\n  function dfs(r, c) {\n    if (r<0||c<0||r>=grid.length||c>=grid[0].length||grid[r][c]==='0') return;\n    grid[r][c] = '0';\n    dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);\n  }\n  for (let r = 0; r < grid.length; r++) {\n    for (let c = 0; c < grid[0].length; c++) {\n      if (grid[r][c] === '1') { count++; dfs(r, c); }\n    }\n  }\n  return count;\n}`,
    explanation: "For every unvisited land cell, run a DFS to sink the entire connected island (marking cells as water), incrementing the island count once per DFS call."
  },
  {
    id: "c11", title: "Merge Two Sorted Linked Lists", topic: "Linked List", difficulty: "Easy", companies: ["Google", "Amazon", "Wipro"],
    problem: "Merge two sorted linked lists into one sorted linked list.",
    solution: `function mergeTwoLists(l1, l2) {\n  const dummy = { next: null };\n  let curr = dummy;\n  while (l1 && l2) {\n    if (l1.val < l2.val) { curr.next = l1; l1 = l1.next; }\n    else { curr.next = l2; l2 = l2.next; }\n    curr = curr.next;\n  }\n  curr.next = l1 || l2;\n  return dummy.next;\n}`,
    explanation: "Use a dummy head node and repeatedly attach the smaller of the two current nodes, advancing that list's pointer, until one list is exhausted."
  },
  {
    id: "c12", title: "Valid Parentheses", topic: "Strings", difficulty: "Easy", companies: ["Amazon", "Accenture"],
    problem: "Given a string containing brackets, determine if the brackets are balanced.",
    solution: `function isValid(s) {\n  const stack = [];\n  const map = { ')': '(', ']': '[', '}': '{' };\n  for (const ch of s) {\n    if (['(', '[', '{'].includes(ch)) stack.push(ch);\n    else if (stack.pop() !== map[ch]) return false;\n  }\n  return stack.length === 0;\n}`,
    explanation: "Use a stack to track opening brackets. On each closing bracket, verify it matches the most recent unmatched opener."
  },
  {
    id: "c13", title: "Find Missing Number in Array", topic: "Arrays", difficulty: "Easy", companies: ["TCS", "Infosys", "Cognizant"],
    problem: "Given an array containing n distinct numbers from 0 to n, find the missing number.",
    solution: `function missingNumber(nums) {\n  const n = nums.length;\n  const expectedSum = (n * (n + 1)) / 2;\n  const actualSum = nums.reduce((a, b) => a + b, 0);\n  return expectedSum - actualSum;\n}`,
    explanation: "Use the mathematical formula for sum of first n natural numbers, then subtract the actual sum of the array to find the missing value."
  },
  {
    id: "c14", title: "Second Largest Element", topic: "Arrays", difficulty: "Easy", companies: ["Wipro", "HCLTech", "Tech Mahindra"],
    problem: "Find the second largest element in an array without sorting it.",
    solution: `function secondLargest(arr) {\n  let first = -Infinity, second = -Infinity;\n  for (const num of arr) {\n    if (num > first) { second = first; first = num; }\n    else if (num > second && num !== first) { second = num; }\n  }\n  return second;\n}`,
    explanation: "Track the largest and second-largest values in a single pass, updating both as needed — avoids the O(n log n) cost of sorting."
  },
  {
    id: "c15", title: "Anagram Check", topic: "Strings", difficulty: "Easy", companies: ["Infosys", "Capgemini"],
    problem: "Given two strings, check if one is an anagram of the other.",
    solution: `function isAnagram(a, b) {\n  if (a.length !== b.length) return false;\n  const sortedA = a.split('').sort().join('');\n  const sortedB = b.split('').sort().join('');\n  return sortedA === sortedB;\n}`,
    explanation: "Two strings are anagrams if they contain the same characters with the same frequency — sorting both and comparing is a simple O(n log n) check."
  },
  {
    id: "c16", title: "Armstrong Number Check", topic: "Arrays", difficulty: "Easy", companies: ["TCS", "Tech Mahindra"],
    problem: "Check whether a given number is an Armstrong number (sum of its digits raised to the power of digit count equals the number itself).",
    solution: `function isArmstrong(num) {\n  const digits = String(num).split('');\n  const power = digits.length;\n  const sum = digits.reduce((acc, d) => acc + Math.pow(Number(d), power), 0);\n  return sum === num;\n}`,
    explanation: "Extract each digit, raise it to the power of the total digit count, sum these values, and compare with the original number."
  },
  {
    id: "c17", title: "Find Duplicate in Array", topic: "Arrays", difficulty: "Medium", companies: ["Amazon", "Flipkart", "Cognizant"],
    problem: "Given an array containing n+1 integers where each is between 1 and n, find the duplicate number.",
    solution: `function findDuplicate(nums) {\n  let slow = nums[0], fast = nums[0];\n  do { slow = nums[slow]; fast = nums[nums[fast]]; } while (slow !== fast);\n  slow = nums[0];\n  while (slow !== fast) { slow = nums[slow]; fast = nums[fast]; }\n  return slow;\n}`,
    explanation: "Treat array values as pointers to detect a cycle using Floyd's algorithm — the duplicate value creates a cycle entry point, found in O(n) time and O(1) space."
  },
  {
    id: "c18", title: "Binary Search", topic: "Arrays", difficulty: "Easy", companies: ["TCS", "Wipro", "Accenture"],
    problem: "Implement binary search to find the index of a target value in a sorted array.",
    solution: `function binarySearch(arr, target) {\n  let low = 0, high = arr.length - 1;\n  while (low <= high) {\n    const mid = Math.floor((low + high) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) low = mid + 1;\n    else high = mid - 1;\n  }\n  return -1;\n}`,
    explanation: "Repeatedly halve the search interval by comparing the middle element to the target, achieving O(log n) time complexity."
  },
  {
    id: "c19", title: "First Non-Repeating Character", topic: "Strings", difficulty: "Easy", companies: ["Amazon", "Microsoft"],
    problem: "Find the first non-repeating character in a string.",
    solution: `function firstNonRepeating(str) {\n  const freq = {};\n  for (const ch of str) freq[ch] = (freq[ch] || 0) + 1;\n  for (const ch of str) if (freq[ch] === 1) return ch;\n  return null;\n}`,
    explanation: "Count character frequencies in a first pass, then scan again to find the first character with a frequency of exactly 1."
  },
  {
    id: "c20", title: "Kth Smallest Element", topic: "Arrays", difficulty: "Medium", companies: ["Google", "Amazon", "Flipkart"],
    problem: "Find the kth smallest element in an unsorted array.",
    solution: `function kthSmallest(arr, k) {\n  return [...arr].sort((a, b) => a - b)[k - 1];\n}\n// Optimal: use a max-heap of size k for O(n log k), better than full sort for large arrays.`,
    explanation: "Simplest approach sorts the array and picks the (k-1)th index. For large datasets, a heap-based approach avoids full sorting and runs in O(n log k)."
  },
  {
    id: "c21", title: "Check Balanced Binary Tree", topic: "Trees", difficulty: "Medium", companies: ["Amazon", "Microsoft", "Google"],
    problem: "Determine if a binary tree is height-balanced (the depth of the two subtrees of every node never differs by more than 1).",
    solution: `function isBalanced(root) {\n  function height(node) {\n    if (!node) return 0;\n    const left = height(node.left);\n    if (left === -1) return -1;\n    const right = height(node.right);\n    if (right === -1) return -1;\n    if (Math.abs(left - right) > 1) return -1;\n    return Math.max(left, right) + 1;\n  }\n  return height(root) !== -1;\n}`,
    explanation: "Compute height recursively while checking the balance condition at each node; return -1 early as a sentinel value if any subtree is unbalanced."
  },
  {
    id: "c22", title: "Sum of Digits Until Single Digit", topic: "Arrays", difficulty: "Easy", companies: ["Cognizant", "Capgemini"],
    problem: "Repeatedly sum the digits of a number until a single digit is obtained.",
    solution: `function digitalRoot(n) {\n  while (n >= 10) {\n    n = String(n).split('').reduce((sum, d) => sum + Number(d), 0);\n  }\n  return n;\n}`,
    explanation: "Repeatedly reduce the number to the sum of its digits until only one digit remains — can also be computed in O(1) using modulo 9 arithmetic."
  },
  {
    id: "c23", title: "Trapping Rain Water", topic: "Arrays", difficulty: "Hard", companies: ["Amazon", "Google", "Microsoft"],
    problem: "Given an array representing elevation heights, compute how much water it can trap after raining.",
    solution: `function trap(height) {\n  let left = 0, right = height.length - 1;\n  let leftMax = 0, rightMax = 0, water = 0;\n  while (left < right) {\n    if (height[left] < height[right]) {\n      height[left] >= leftMax ? leftMax = height[left] : water += leftMax - height[left];\n      left++;\n    } else {\n      height[right] >= rightMax ? rightMax = height[right] : water += rightMax - height[right];\n      right--;\n    }\n  }\n  return water;\n}`,
    explanation: "Two-pointer approach: track the max height seen from each side, and add trapped water at each position based on the smaller of the two boundary maxes."
  },
  {
    id: "c24", title: "Pairs With Given Sum", topic: "Arrays", difficulty: "Easy", companies: ["TCS", "Wipro"],
    problem: "Print all pairs of numbers in an array whose sum equals a given target.",
    solution: `function pairsWithSum(arr, target) {\n  const seen = new Set();\n  const pairs = [];\n  for (const num of arr) {\n    const complement = target - num;\n    if (seen.has(complement)) pairs.push([complement, num]);\n    seen.add(num);\n  }\n  return pairs;\n}`,
    explanation: "Use a set to track visited numbers; for each element check if its complement (target - element) has already been seen, giving O(n) time."
  },
  {
    id: "c25", title: "Implement a Queue Using Two Stacks", topic: "Linked List", difficulty: "Medium", companies: ["Amazon", "Microsoft"],
    problem: "Implement a queue (FIFO) using only two stacks.",
    solution: `class QueueUsingStacks {\n  constructor() { this.inStack = []; this.outStack = []; }\n  enqueue(x) { this.inStack.push(x); }\n  dequeue() {\n    if (this.outStack.length === 0) {\n      while (this.inStack.length) this.outStack.push(this.inStack.pop());\n    }\n    return this.outStack.pop();\n  }\n}`,
    explanation: "Push new elements onto inStack. When dequeuing, if outStack is empty, transfer all elements from inStack (reversing order) to get FIFO behavior."
  }
];
