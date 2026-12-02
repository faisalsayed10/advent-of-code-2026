import { readFile } from "node:fs/promises";
const program = await readFile("input.txt", "utf8");
const chars = program.split("");
const toTraverse = "roygbv"
/// PART 2 STARTS
// const rank = {
//   "r": 6,
//   "o": 1,
//   "y": 2,
//   "g": 3,
//   "b": 4,
//   "v": 5
// }
// chars.sort((a, b) => rank[b] - rank[a])
/// PART 2 ENDS
let distance = 0;
let cursor = 0;
chars.forEach((char) => {
  const index = toTraverse.indexOf(char, cursor + 1);
  if (index !== -1) {
    distance += index - cursor;
    cursor = index;
  } else {
    distance += toTraverse.length - cursor + toTraverse.indexOf(char);
    cursor = toTraverse.indexOf(char);
  }
});
console.log(distance);
