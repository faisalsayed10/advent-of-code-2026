import { readFile } from "node:fs/promises";

const input = await readFile("input.txt", "utf8");
const instructions = input.split(" ").map((x) => x.slice(1, -1));

const parseInstruction = (instr, output) => {
  let tempResult = output;
  if (instr.startsWith("*")) {
    tempResult *= parseInt(instr.slice(1));
  } else if (instr.startsWith("/")) {
    tempResult = Math.floor(tempResult / parseInt(instr.slice(1)));
  } else if (instr.includes("->")) {
    tempResult = parseInt(
      tempResult.toString().replaceAll(instr.split("->")[0], instr.split("->")[1]),
    );
  } else if (instr === "oct") {
    tempResult = parseInt(tempResult.toString(8));
  } else if (instr === "bksp") {
    tempResult = parseInt(tempResult.toString().slice(0, -1) || 0);
  } else {
    tempResult = tempResult === 0 ? parseInt(instr) : parseInt(tempResult.toString() + instr);
  }

  if (tempResult.toString().length > 4) {
    return output;
  } else {
    return tempResult;
  }
};

function getSequences(arr, k = arr.length) {
  const results = [[]];

  function backtrack(current) {
    if (current.length > 0) {
      results.push([...current]);
    }

    if (current.length === k) {
      return;
    }

    for (let i = 0; i < arr.length; i++) {
      current.push(arr[i]);
      backtrack(current);
      current.pop();
    }
  }

  backtrack([]);
  return results;
}

// PART 1:
const combinations = getSequences(instructions, 3);

const results = new Set();

for (const instructionSet of combinations) {
  let output = 0;
  for (const instr of instructionSet) {
    output = parseInstruction(instr, output);
  }

  results.add(output);
}

console.log(Array.from(results).reduce((a, b) => a + b, 0));

// PART 2:
const seen = new Set([0]);
const queue = [0];

while (queue.length > 0) {
  const value = queue.pop();
  for (const instr of instructions) {
    const next = parseInstruction(instr, value);
    if (!seen.has(next)) {
      seen.add(next);
      queue.push(next);
    }
  }
}

console.log([...seen].reduce((a, b) => a + b, 0));