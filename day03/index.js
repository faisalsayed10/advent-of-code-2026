import { readFile } from "node:fs/promises";

const input = await readFile("input.txt", "utf8");
const grid = input.split("\n").map((line) => line.split(""));
const trees = [];
let count = 0;

for (let i = 0; i < grid.length; i++) {
  const row = grid[i];
  for (let j = 0; j < row.length; j++) {
    const cell = row[j];
    if (cell === "#") {
      trees.push({ x: j, y: i });
    }
  }
}

// what constitutes a square?
// four points = a, b, c, d
// a and b are on the same x
// c and d are on the same x
// a and c are on the same y
// b and d are on the same y
// AND FINALLY
// the width = height of the square must be the same

// trees.forEach((tree) => {
//   const { x, y } = tree;
//   const potentialPoint2s = trees.filter((t) => t.x > x && t.y === y);
//   for (const point2 of potentialPoint2s) {
//     const distance = point2 ? point2.x - x : 0;
//     if (distance === 0) return;
//     const point3 = trees.find((t) => t.x === x && t.y === y + distance);
//     const point4 = trees.find((t) => t.x === point2.x && t.y === y + distance);
//     if (point3 && point4) {
//       count++;
//     }
//   }
// });

// with rotations
console.log(input);

for (let i = 0; i < trees.length; i++) {
  const { x, y } = trees[i];
  for (let j = i + 1; j < trees.length; j++) {
    const tree2 = trees[j];
    const distance = { x: tree2.x - x, y: tree2.y - y };
    if (distance.x === 0 && distance.y === 0) continue;

    const point3 = trees.find(
      (t) => t.x === tree2.x - distance.y && t.y === tree2.y + distance.x,
    );
    if (!point3) continue;

    const point4 = trees.find(
      (t) => t.x === point3.x - distance.x && t.y === point3.y - distance.y,
    );
    if (!point4) continue;

    count++;
  }
}

console.log(count / 2); // divide by 2 because each square is counted twice
