import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "3 a.m.: I lit you eating cold leftover lasagna from the pan, whispering 'just evening the corner.' At breakfast you blamed the dog. He was asleep. I wasn't.";

function fail(message: string): never {
  throw new Error(message);
}

// Gate: length and single-line shape.
if (line.length < 1 || line.length > 160) {
  fail(`line must be 1-160 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  fail("line must be a single line");
}

// Gate: printable ASCII only, no leading/trailing or doubled spacing.
if (!/^[\x20-\x7e]+$/.test(line)) {
  fail("line must be printable ASCII");
}
if (line !== line.trim() || line.includes("  ")) {
  fail("line must not have leading, trailing, or doubled spaces");
}

// Gate: every required story element is named explicitly.
// The leftover being eaten, the excuse whispered in the moment,
// and who gets blamed at breakfast.
const required = [
  "3 a.m.",
  "leftover lasagna",
  "just evening the corner",
  "At breakfast you blamed the dog",
];
for (const phrase of required) {
  if (!line.includes(phrase)) {
    fail(`line is missing required element: ${phrase}`);
  }
}

// Gate: the fridge light itself is the speaker, and the line must
// turn on its final clause -- the blamed dog was asleep, the light
// was not. The twist has to land after the breakfast blame, in order.
if (!line.includes("I lit you")) {
  fail("line must be spoken by the fridge light ('I lit you')");
}
const blameAt = line.indexOf("blamed the dog");
const twistAt = line.indexOf("He was asleep. I wasn't.");
if (twistAt === -1 || !line.endsWith("I wasn't.")) {
  fail("line must end on the last-clause twist: He was asleep. I wasn't.");
}
if (blameAt === -1 || twistAt <= blameAt) {
  fail("the twist must come after the breakfast blame");
}

const outputPath = process.env.OUTPUT ?? "/output/entry.txt";
const slash = outputPath.lastIndexOf("/");
if (slash > 0) {
  mkdirSync(outputPath.slice(0, slash), { recursive: true });
}
writeFileSync(outputPath, line + "\n", "utf8");

// Read back and require an exact byte-for-byte match.
const written = readFileSync(outputPath, "utf8");
if (written !== line + "\n") {
  fail("output did not read back exactly as written");
}
