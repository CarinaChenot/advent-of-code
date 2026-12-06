import fs from "node:fs";
const input = new URL("./input.txt", import.meta.url);

const lines = fs.readFileSync(input, "utf-8").trim().split("\n");

const seen = {};

for (const line of lines) {
  if (seen[line]) {
    seen[line]++;
  } else {
    seen[line] = 1;
  }
}

const sorted = Object.keys(seen).sort((a, b) => seen[a] - seen[b]);

console.log(sorted[0] * sorted[1] * sorted[2]);
