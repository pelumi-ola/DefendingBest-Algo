/**
 * Delivery Task Optimization
 * -----------------------------------------
 * This script compares:
 * 1. Brute-Force Algorithm
 * 2. Greedy Algorithm
 *
 * Goal:
 * Select the maximum number of non-overlapping delivery tasks.
 *
 * Run with:
 * node delivery-optimization.js
 */

// SAMPLE INPUT

const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 },
];

// HELPER FUNCTION

function isNonOverlapping(selectedTasks) {
  for (let i = 1; i < selectedTasks.length; i++) {
    if (selectedTasks[i].start < selectedTasks[i - 1].end) {
      return false;
    }
  }
  return true;
}

// 1. BRUTE-FORCE SOLUTION

function bruteForceTaskSelection(tasks) {
  let maxSet = [];

  function generateSubsets(index, currentSet) {
    if (index === tasks.length) {
      const sorted = [...currentSet].sort((a, b) => a.start - b.start);

      if (isNonOverlapping(sorted) && sorted.length > maxSet.length) {
        maxSet = sorted;
      }

      return;
    }

    // Include current task
    currentSet.push(tasks[index]);
    generateSubsets(index + 1, currentSet);

    // Exclude current task
    currentSet.pop();
    generateSubsets(index + 1, currentSet);
  }

  generateSubsets(0, []);

  return maxSet;
}

// 2. GREEDY SOLUTION

function greedyTaskSelection(tasks) {
  const sortedTasks = [...tasks].sort((a, b) => a.end - b.end);

  const selected = [];
  let lastEnd = -Infinity;

  for (const task of sortedTasks) {
    if (task.start >= lastEnd) {
      selected.push(task);
      lastEnd = task.end;
    }
  }

  return selected;
}

// VALIDATE BOTH SOLUTIONS

console.log("========== SAMPLE TEST ==========\n");

const bruteResult = bruteForceTaskSelection(tasks);
const greedyResult = greedyTaskSelection(tasks);

console.log("Brute-Force Result:");
console.log(bruteResult);

console.log("\nGreedy Result:");
console.log(greedyResult);

console.log(
  "\nSame Number of Tasks:",
  bruteResult.length === greedyResult.length,
);

// LARGE INPUT GENERATOR

function generateRandomTasks(count) {
  const generated = [];

  for (let i = 0; i < count; i++) {
    const start = Math.floor(Math.random() * 100000);
    const duration = Math.floor(Math.random() * 50) + 1;

    generated.push({
      start,
      end: start + duration,
    });
  }

  return generated;
}

// PERFORMANCE TESTING

console.log("\n========== PERFORMANCE TEST ==========\n");

// Greedy can handle large inputs
const largeTasks = generateRandomTasks(10000);

console.time("Greedy Algorithm Time");
const greedyLargeResult = greedyTaskSelection(largeTasks);
console.timeEnd("Greedy Algorithm Time");

console.log("Greedy Selected Tasks:", greedyLargeResult.length);

// Brute-force is impossible for 10,000 tasks
// because complexity is O(2^n)
// We test on a smaller dataset instead.

const smallTasks = generateRandomTasks(20);

console.time("Brute-Force Algorithm Time");
const bruteSmallResult = bruteForceTaskSelection(smallTasks);
console.timeEnd("Brute-Force Algorithm Time");

console.log("Brute-Force Selected Tasks:", bruteSmallResult.length);

// BONUS: STRESS TESTS

console.log("\n========== STRESS TESTS ==========\n");

// 1. All overlapping tasks
const overlappingTasks = [
  { start: 1, end: 10 },
  { start: 2, end: 9 },
  { start: 3, end: 8 },
  { start: 4, end: 7 },
];

console.log("All Overlapping Tasks:");
console.log("Greedy:", greedyTaskSelection(overlappingTasks).length);
console.log("Brute-Force:", bruteForceTaskSelection(overlappingTasks).length);

// 2. All non-overlapping tasks
const nonOverlappingTasks = [
  { start: 1, end: 2 },
  { start: 2, end: 3 },
  { start: 3, end: 4 },
  { start: 4, end: 5 },
];

console.log("\nAll Non-Overlapping Tasks:");
console.log("Greedy:", greedyTaskSelection(nonOverlappingTasks).length);
console.log(
  "Brute-Force:",
  bruteForceTaskSelection(nonOverlappingTasks).length,
);

// 3. Same start/end times
const sameTimeTasks = [
  { start: 1, end: 4 },
  { start: 1, end: 4 },
  { start: 1, end: 4 },
  { start: 4, end: 5 },
];

console.log("\nTasks With Same Start/End Times:");
console.log("Greedy:", greedyTaskSelection(sameTimeTasks).length);
console.log("Brute-Force:", bruteForceTaskSelection(sameTimeTasks).length);

// ANALYSIS & RECOMMENDATION

console.log("\n========== ANALYSIS ==========\n");

console.log(`
1. Which algorithm is faster for large inputs and why?
------------------------------------------------------
The Greedy algorithm is dramatically faster for large inputs.
Its time complexity is O(n log n) because of sorting, followed
by a single linear scan. In contrast, the Brute-Force solution
has O(2^n) complexity because it evaluates every possible subset
of tasks. This makes Brute-Force impractical for large-scale
real-time systems.

2. Which algorithm is easier to maintain and scale?
---------------------------------------------------
The Greedy solution is easier to maintain, understand, and scale.
It uses a simple strategy:
- Sort tasks by earliest ending time
- Select compatible tasks sequentially

The Brute-Force solution becomes difficult to scale because
execution time grows exponentially as task count increases.

3. Memory Trade-Offs
--------------------
The Greedy algorithm uses relatively little memory since it only
stores the sorted array and selected tasks.

The Brute-Force solution consumes much more memory due to recursive
calls and the generation of many subsets.

4. Final Recommendation
-----------------------
The Greedy algorithm should be used in the final delivery platform
system. It is:
- Fast
- Efficient
- Scalable
- Easier to maintain
- Suitable for real-time processing

The Brute-Force approach is still useful for:
- Educational purposes
- Verifying correctness on small datasets
- Situations where exhaustive search is required
  for more complex scheduling constraints

However, for thousands of delivery tasks per second,
Greedy is clearly the best practical solution.
`);
