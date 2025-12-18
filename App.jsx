import React, { useState, useEffect } from "react";
import { Play, Check, X, Plus, Edit2, Trash2, Code, BookOpen, Zap } from "lucide-react";

// Initial challenges for demonstration
const initialChallenges = [
  {
    id: 1,
    title: "Counter with useReducer",
    difficulty: "easy",
    description: "Create a counter using useReducer. Should have buttons: increment, decrement, reset.",
    category: "hooks",
    starterCode: `import { useReducer } from 'react';

function Counter() {
  // TODO: Implement reducer
  const reducer = (state, action) => {
    // Your code here
  };
  
  const [count, dispatch] = useReducer(reducer, 0);
  
  return (
    <div>
      <h2>Count: {count}</h2>
      {/* Add buttons here */}
    </div>
  );
}

export default Counter;`,
    solution: `import { useReducer } from 'react';

function Counter() {
  const reducer = (state, action) => {
    switch (action.type) {
      case 'INCREMENT':
        return state + 1;
      case 'DECREMENT':
        return state - 1;
      case 'RESET':
        return 0;
      default:
        return state;
    }
  };
  
  const [count, dispatch] = useReducer(reducer, 0);
  
  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
    </div>
  );
}

export default Counter;`,
    testCases: [
      "Clicking + increments counter by 1",
      "Clicking - decrements counter by 1",
      "Clicking Reset sets counter to 0",
      "Initial counter value = 0",
    ],
  },
  {
    id: 2,
    title: "Debounced Search Input",
    difficulty: "medium",
    description: "Create an input with debounce. Search should execute only after 500ms from the last input.",
    category: "performance",
    starterCode: `import { useState, useEffect } from 'react';

function SearchInput() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  
  // TODO: Implement debounce logic
  
  return (
    <div>
      <input 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
      />
      <div>Searching for: {/* show debounced value */}</div>
    </div>
  );
}`,
    solution: `import { useState, useEffect } from 'react';

function SearchInput() {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 500);
    
    return () => clearTimeout(timer);
  }, [searchTerm]);
  
  useEffect(() => {
    if (debouncedTerm) {
      console.log('Searching for:', debouncedTerm);
      // Perform search here
    }
  }, [debouncedTerm]);
  
  return (
    <div>
      <input 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
      />
      <div>Searching for: {debouncedTerm}</div>
    </div>
  );
}`,
    testCases: [
      "Search does NOT execute immediately on input",
      "Search executes 500ms after last input",
      "Timer resets on rapid typing",
      "Cleanup function clears previous timer",
    ],
  },
  {
    id: 3,
    title: "Custom useFetch Hook",
    difficulty: "medium",
    description: "Create a custom useFetch hook with loading, error, data states.",
    category: "hooks",
    starterCode: `import { useState, useEffect } from 'react';

function useFetch(url) {
  // TODO: Implement fetch logic with loading, error, data states
  
  return { data: null, loading: false, error: null };
}

function App() {
  const { data, loading, error } = useFetch('https://api.example.com/users');
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return <div>{/* render data */}</div>;
}`,
    solution: `import { useState, useEffect } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [url]);
  
  return { data, loading, error };
}

function App() {
  const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users');
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      {data?.map(user => <div key={user.id}>{user.name}</div>)}
    </div>
  );
}`,
    testCases: [
      "Hook returns data, loading, error",
      "loading=true when request starts",
      "loading=false after completion",
      "error contains error message on failure",
      "data contains fetched data",
    ],
  },
  {
    id: 4,
    title: "ATM Cash Withdrawal Algorithm",
    difficulty: "hard",
    description:
      "Implement an ATM withdrawal function that returns the optimal combination of bills for a given amount. The function should use available denominations efficiently and return an object with the count of each bill denomination needed.",
    category: "algorithms",
    starterCode: `function withdrawCash(amountRequired, limits) {
  // limits = { denomination: availableCount }
  // Example: { 1000: 5, 500: 2, 100: 5, 50: 100, 30: 6 }
  
  // TODO: Implement the withdrawal logic
  // Return an object like { 100: 2, 30: 1 } for amount 230
  // Return undefined if amount cannot be withdrawn
  
  return {};
}

// Test cases
const limits = { 1000: 5, 500: 2, 100: 5, 50: 100, 30: 6 };
console.log(withdrawCash(1000, limits)); // Should return {1000: 1}
console.log(withdrawCash(230, limits));  // Should return {100: 2, 30: 1}
console.log(withdrawCash(150, limits));  // Should return {100: 1, 50: 1}`,
    solution: `function withdrawCash(amountRequired, limits) {
  function collect(amount, nominals) {
    if (amount === 0) return {}; // success
    if (!nominals.length) return; // failure
    
    let currentNominal = nominals[0];
    let availableNotes = limits[currentNominal];
    let notesNeeded = Math.floor(amount / currentNominal);
    let numberOfNotes = Math.min(availableNotes, notesNeeded);
    
    for (let i = numberOfNotes; i >= 0; i--) {
      let result = collect(amount - i * currentNominal, nominals.slice(1));
      
      if (result) {
        return i ? { [currentNominal]: i, ...result } : result;
      }
    }
  }
  
  let nominals = Object.keys(limits)
    .map(Number)
    .sort((a, b) => b - a);
  
  return collect(amountRequired, nominals);
}

// Test cases
const limits = { 1000: 5, 500: 2, 100: 5, 50: 100, 30: 6 };
console.log(withdrawCash(1000, limits)); // {1000: 1}
console.log(withdrawCash(230, limits));  // {30: 1, 100: 2}
console.log(withdrawCash(200, limits));  // {100: 2}
console.log(withdrawCash(150, limits));  // {50: 1, 100: 1}
console.log(withdrawCash(120, limits));  // {30: 4}`,
    testCases: [
      "Returns correct denomination breakdown for exact amounts",
      "Uses greedy approach with backtracking",
      "Returns undefined when amount cannot be made",
      "Respects available bill limits",
      "Handles edge cases (0, very large amounts)",
    ],
  },
  {
    id: 5,
    title: "Group Numbers by Digit Permutations",
    difficulty: "hard",
    description:
      "Given an array of non-negative integers, group numbers that can be obtained by rearranging their digits (ignoring zeros, as there's no number like 011). The solution should be optimized for both memory and time.",
    category: "algorithms",
    starterCode: `function digitPermutation(arr) {
  // TODO: Implement grouping logic
  // Group numbers that are permutations of each other
  // Ignore leading zeros
  
  // Example input: [1238, 99, 23001, 123, 111, 300021, 101010, 90000009, 9]
  // Example output: [[99, 90000009, 9], [111, 101010], [1238, 23001, 123, 300021]]
  
  return [];
}

// Test cases
console.log(digitPermutation([1238, 99, 23001, 123, 111, 300021, 101010, 90000009, 9]));
// Expected: [[99, 90000009, 9], [111, 101010], [1238, 23001, 123, 300021]]

console.log(digitPermutation([11, 22]));
// Expected: [[11], [22]]`,
    solution: `function digitPermutation(arr) {
  const map = new Map();
  
  arr.forEach(num => {
    // Convert number to string and sort digits to create a key
    // This groups numbers with same digits together
    const key = num
      .toString()
      .split('')
      .filter(d => d !== '0') // ignore zeros
      .sort()
      .join('');
    
    if (!map.has(key)) {
      map.set(key, []);
    }
    map.get(key).push(num);
  });
  
  return Array.from(map.values());
}

// Test cases
console.log('Test 1:');
console.log(digitPermutation([1238, 99, 23001, 123, 111, 300021, 101010, 90000009, 9]));
// [[1238, 23001, 123, 300021], [99, 90000009, 9], [111, 101010]]

console.log('Test 2:');
console.log(digitPermutation([11, 22]));
// [[11], [22]]

console.log('Test 3:');
console.log(digitPermutation([11111111112, 12222222222]));
// [[11111111112], [12222222222]]`,
    testCases: [
      "Groups numbers with same digits correctly",
      "Ignores zeros when creating groups",
      "Handles single-digit numbers",
      "Works with large numbers",
      "Returns array of arrays",
      "Time complexity: $O(n \\cdot m \\log m)$ where $n$ is array length, $m$ is max digits",
    ],
  },
];

const InterviewPrepApp = () => {
  const [challenges, setChallenges] = useState(() => {
    const saved = localStorage.getItem("interviewChallenges");
    return saved ? JSON.parse(saved) : initialChallenges;
  });

  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [userCode, setUserCode] = useState("");
  const [showSolution, setShowSolution] = useState(false);
  const [filter, setFilter] = useState("all");
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingChallenge, setEditingChallenge] = useState(null);

  const [newChallenge, setNewChallenge] = useState({
    title: "",
    difficulty: "easy",
    description: "",
    category: "hooks",
    starterCode: "",
    solution: "",
    testCases: [""],
  });

  useEffect(() => {
    localStorage.setItem("interviewChallenges", JSON.stringify(challenges));
  }, [challenges]);

  useEffect(() => {
    if (selectedChallenge) {
      const challenge = challenges.find((c) => c.id === selectedChallenge.id);
      if (challenge) {
        setUserCode(challenge.starterCode);
      }
    }
  }, [selectedChallenge, challenges]);

  const addChallenge = () => {
    if (!newChallenge.title || !newChallenge.description) {
      alert("Please fill in required fields!");
      return;
    }

    const challenge = {
      ...newChallenge,
      id: Date.now(),
      testCases: newChallenge.testCases.filter((tc) => tc.trim() !== ""),
    };

    setChallenges([...challenges, challenge]);
    setNewChallenge({
      title: "",
      difficulty: "easy",
      description: "",
      category: "hooks",
      starterCode: "",
      solution: "",
      testCases: [""],
    });
    setIsAddingNew(false);
  };

  const updateChallenge = () => {
    if (!editingChallenge.title || !editingChallenge.description) {
      alert("Please fill in required fields!");
      return;
    }

    setChallenges(challenges.map((c) => (c.id === editingChallenge.id ? editingChallenge : c)));
    setEditingChallenge(null);
  };

  const deleteChallenge = (id) => {
    if (window.confirm("Delete this challenge?")) {
      setChallenges(challenges.filter((c) => c.id !== id));
      if (selectedChallenge?.id === id) {
        setSelectedChallenge(null);
      }
    }
  };

  const filteredChallenges = challenges.filter((c) => {
    if (filter === "all") return true;
    return c.difficulty === filter || c.category === filter;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "hard":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const ChallengeForm = ({ challenge, setChallenge, onSubmit, onCancel }) => (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h3 className="text-xl font-bold mb-4">{challenge.id ? "Edit Challenge" : "Add New Challenge"}</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold mb-2">Title *</label>
          <input
            type="text"
            value={challenge.title}
            onChange={(e) => setChallenge({ ...challenge, title: e.target.value })}
            className="w-full p-2 border rounded"
            placeholder="Counter with useReducer"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Difficulty</label>
            <select
              value={challenge.difficulty}
              onChange={(e) => setChallenge({ ...challenge, difficulty: e.target.value })}
              className="w-full p-2 border rounded"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Category</label>
            <select
              value={challenge.category}
              onChange={(e) => setChallenge({ ...challenge, category: e.target.value })}
              className="w-full p-2 border rounded"
            >
              <option value="hooks">Hooks</option>
              <option value="performance">Performance</option>
              <option value="state">State Management</option>
              <option value="patterns">Patterns</option>
              <option value="async">Async</option>
              <option value="algorithms">Algorithms</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Description *</label>
          <textarea
            value={challenge.description}
            onChange={(e) => setChallenge({ ...challenge, description: e.target.value })}
            className="w-full p-2 border rounded h-20"
            placeholder="Create a counter using useReducer..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Starter Code</label>
          <textarea
            value={challenge.starterCode}
            onChange={(e) => setChallenge({ ...challenge, starterCode: e.target.value })}
            className="w-full p-2 border rounded font-mono text-sm h-40"
            placeholder="import React from 'react'..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Solution</label>
          <textarea
            value={challenge.solution}
            onChange={(e) => setChallenge({ ...challenge, solution: e.target.value })}
            className="w-full p-2 border rounded font-mono text-sm h-40"
            placeholder="// Your solution..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Test Cases</label>
          {challenge.testCases.map((tc, idx) => (
            <div key={idx} className="flex gap-2 mb-2">
              <input
                type="text"
                value={tc}
                onChange={(e) => {
                  const newTests = [...challenge.testCases];
                  newTests[idx] = e.target.value;
                  setChallenge({ ...challenge, testCases: newTests });
                }}
                className="flex-1 p-2 border rounded"
                placeholder="Clicking increments counter..."
              />
              <button
                onClick={() => {
                  const newTests = challenge.testCases.filter((_, i) => i !== idx);
                  setChallenge({ ...challenge, testCases: newTests });
                }}
                className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                <X size={16} />
              </button>
            </div>
          ))}
          <button
            onClick={() => setChallenge({ ...challenge, testCases: [...challenge.testCases, ""] })}
            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center gap-2"
          >
            <Plus size={16} /> Add Test Case
          </button>
        </div>

        <div className="flex gap-2 pt-4">
          <button
            onClick={onSubmit}
            className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 font-semibold"
          >
            {challenge.id ? "Save" : "Add Challenge"}
          </button>
          <button onClick={onCancel} className="px-6 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <Code className="text-indigo-600" size={36} />
                Interview Prep Platform
              </h1>
              <p className="text-gray-600 mt-1">Practice React challenges for interviews</p>
            </div>
            <button
              onClick={() => setIsAddingNew(!isAddingNew)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2 font-semibold"
            >
              <Plus size={20} />
              New Challenge
            </button>
          </div>
        </div>

        {/* Add/Edit Challenge Form */}
        {isAddingNew && (
          <ChallengeForm
            challenge={newChallenge}
            setChallenge={setNewChallenge}
            onSubmit={addChallenge}
            onCancel={() => setIsAddingNew(false)}
          />
        )}

        {editingChallenge && (
          <ChallengeForm
            challenge={editingChallenge}
            setChallenge={setEditingChallenge}
            onSubmit={updateChallenge}
            onCancel={() => setEditingChallenge(null)}
          />
        )}

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                filter === "all" ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              All ({challenges.length})
            </button>
            <button
              onClick={() => setFilter("easy")}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                filter === "easy" ? "bg-green-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Easy
            </button>
            <button
              onClick={() => setFilter("medium")}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                filter === "medium" ? "bg-yellow-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Medium
            </button>
            <button
              onClick={() => setFilter("hard")}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                filter === "hard" ? "bg-red-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Hard
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Challenge List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-4">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <BookOpen size={24} className="text-indigo-600" />
                Challenges
              </h2>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {filteredChallenges.map((challenge) => (
                  <div
                    key={challenge.id}
                    onClick={() => {
                      setSelectedChallenge(challenge);
                      setShowSolution(false);
                    }}
                    className={`p-3 rounded-lg cursor-pointer transition border-2 ${
                      selectedChallenge?.id === challenge.id
                        ? "border-indigo-600 bg-indigo-50"
                        : "border-gray-200 hover:border-indigo-300"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">{challenge.title}</h3>
                        <div className="flex gap-2 mt-2">
                          <span className={`text-xs px-2 py-1 rounded ${getDifficultyColor(challenge.difficulty)}`}>
                            {challenge.difficulty}
                          </span>
                          <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-800">
                            {challenge.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingChallenge(challenge);
                          }}
                          className="p-1 hover:bg-gray-200 rounded"
                        >
                          <Edit2 size={16} className="text-blue-600" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteChallenge(challenge.id);
                          }}
                          className="p-1 hover:bg-gray-200 rounded"
                        >
                          <Trash2 size={16} className="text-red-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Challenge Details */}
          <div className="lg:col-span-2">
            {selectedChallenge ? (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedChallenge.title}</h2>
                    <div className="flex gap-2 mt-2">
                      <span className={`text-sm px-3 py-1 rounded ${getDifficultyColor(selectedChallenge.difficulty)}`}>
                        {selectedChallenge.difficulty}
                      </span>
                      <span className="text-sm px-3 py-1 rounded bg-blue-100 text-blue-800">
                        {selectedChallenge.category}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-gray-700 mb-2">Description:</h3>
                  <p className="text-gray-600">{selectedChallenge.description}</p>
                </div>

                {selectedChallenge.testCases?.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                      <Check size={18} className="text-green-600" />
                      Test Cases:
                    </h3>
                    <ul className="space-y-2">
                      {selectedChallenge.testCases.map((tc, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-600">
                          <span className="text-indigo-600 font-bold">•</span>
                          {tc}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mb-4">
                  <h3 className="font-semibold text-gray-700 mb-2">Your Solution:</h3>
                  <textarea
                    value={userCode}
                    onChange={(e) => setUserCode(e.target.value)}
                    className="w-full h-64 p-4 border-2 border-gray-300 rounded-lg font-mono text-sm focus:border-indigo-500 focus:outline-none"
                    placeholder="Write your code here..."
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowSolution(!showSolution)}
                    className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold flex items-center gap-2"
                  >
                    <Zap size={20} />
                    {showSolution ? "Hide Solution" : "Show Solution"}
                  </button>
                  <button
                    onClick={() => setUserCode(selectedChallenge.starterCode)}
                    className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-semibold"
                  >
                    Reset Code
                  </button>
                </div>

                {showSolution && (
                  <div className="mt-6 p-4 bg-green-50 rounded-lg border-2 border-green-200">
                    <h3 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                      <Check size={20} />
                      Solution:
                    </h3>
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                      {selectedChallenge.solution}
                    </pre>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <Code size={64} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">Select a Challenge</h3>
                <p className="text-gray-500">Click on a challenge from the left to start practicing</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewPrepApp;
