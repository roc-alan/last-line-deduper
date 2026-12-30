import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const bytes = readFileSync("/input/" + name);

// Collect the start offset of every line. Every line ends with one LF,
// and no line is empty, so each LF starts the next line (or ends the file).
let starts = new Int32Array(1024);
starts[0] = 0;
let lineCount = 1;
let newline = bytes.indexOf(10, 0);
while (newline !== -1 && newline + 1 < bytes.length) {
  if (lineCount === starts.length) {
    const grown = new Int32Array(starts.length * 2);
    grown.set(starts);
    starts = grown;
  }
  starts[lineCount++] = newline + 1;
  newline = bytes.indexOf(10, newline + 1);
}

// Open-addressing hash table of the lines already met while walking
// backwards: those are exactly the last occurrences. A slot holds the
// line's start offset plus one (zero means empty) and its hash; a hash
// match is always confirmed by comparing every byte, so hash collisions
// in the tests cannot merge two different lines.
let capacity = 16;
while (capacity < lineCount * 2) {
  capacity *= 2;
}
const tableStarts = new Int32Array(capacity);
const tableEnds = new Int32Array(capacity);
const tableHashes = new Int32Array(capacity);
const mask = capacity - 1;
// Short lines hash to small numbers, so taking the low bits of the hash
// as the slot would pile them all into the first slots and probing would
// crawl. Multiplying by a large odd constant and taking the high bits
// spreads short and long lines alike over the whole table.
const slotShift = 32 - Math.log2(capacity);

const keptStarts = new Int32Array(lineCount);
const keptEnds = new Int32Array(lineCount);
let keptCount = 0;
let keptBytes = 0;

for (let line = lineCount - 1; line >= 0; line--) {
  const start = starts[line];
  const end = line + 1 < lineCount ? starts[line + 1] - 1 : bytes.length - 1;
  let hash = end - start;
  for (let index = start; index < end; index++) {
    hash = (Math.imul(hash, 31) + bytes[index]) | 0;
  }
  let slot = Math.imul(hash, 2654435761) >>> slotShift;
  let seen = false;
  while (tableStarts[slot] !== 0) {
    if (tableHashes[slot] === hash) {
      const otherStart = tableStarts[slot] - 1;
      const otherEnd = tableEnds[slot];
      if (otherEnd - otherStart === end - start) {
        let equal = true;
        for (let offset = 0; offset < end - start; offset++) {
          if (bytes[start + offset] !== bytes[otherStart + offset]) {
            equal = false;
            break;
          }
        }
        if (equal) {
          seen = true;
          break;
        }
      }
    }
    slot = (slot + 1) & mask;
  }
  if (!seen) {
    tableStarts[slot] = start + 1;
    tableEnds[slot] = end;
    tableHashes[slot] = hash;
    keptStarts[keptCount] = start;
    keptEnds[keptCount] = end;
    keptCount++;
    keptBytes += end - start + 1;
  }
}

// keptStarts was collected from the last line backwards; write it in
// reverse so kept lines stand in the order of their last occurrence.
const output = Buffer.allocUnsafe(keptBytes);
let position = 0;
for (let index = keptCount - 1; index >= 0; index--) {
  const start = keptStarts[index];
  const end = keptEnds[index];
  bytes.copy(output, position, start, end);
  position += end - start;
  output[position++] = 10;
}
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), output);
