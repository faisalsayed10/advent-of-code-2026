import { readFile } from "node:fs/promises";
const data = await readFile("input.txt", "utf8");
const list = data.split("\n").map(Number);
const map = new Map();
for (const num of list) {
  map.set(num, (map.get(num) || 0) + 1);
}
const sortedByCommonality = [...map.entries()].sort((a, b) => b[1] - a[1]);
const mostCommon = sortedByCommonality.slice(0, 3).map(([num, count]) => num);
const leastCommon = sortedByCommonality.slice(-3).map(([num, count]) => num);
const highest = mostCommon.reduce((a, b) => a * b, 1);
const lowest = leastCommon.reduce((a, b) => a * b, 1);
console.log(`Highest: ${highest}`);
console.log(`Lowest: ${lowest}`);
