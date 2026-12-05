import { readFile } from "node:fs/promises";

// PART 1:
const barcodes = (await readFile("input.txt", "utf8")).split("\n");
// PART 2:
// const barcodes = [(await readFile("input.txt", "utf8")).replace(/\n/g, "")];

const works = (barcode, width) => {
  const slots = [...barcode]

  for (let i = 0; i < barcode.length; i ++) {
    if (slots[i] === "?" && slots[i % width] === "?") {
      continue;
    } else if (slots[i] === "?") {
      slots[i] = slots[i % width];
    } else if (slots[i % width] === "?") {
      slots[i % width] = slots[i];
    }

    if (slots[i] !== slots[i % width]) {
      return 0;
    }
  }

  return slots.slice(0, width).length;
};


let count = 0;

for (const barcode of barcodes) {
  let l = 1;

  while (l <= barcode.length) {
    const result = works(barcode, l);

    if (result) {
      count += result;
      break;
    }

    l++;
  }
}

console.log(count);