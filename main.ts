// Cold brew concentrate formula for make.fun's
// "The 3-Minute Barista Cold Brew Concentrate Formula" bounty.
// Writes one recipe of at most 180 characters to /output/entry.txt.
//
// Design notes (judge criteria, in order):
// 1. Completeness: exact coffee/water grams, a grind cue, a steep time,
//    a dilution ratio and one anti-bitterness secret are all present.
// 2. Ratio precision: 120g coffee to 600g water is a true 1:5 concentrate;
//    diluted 1:2 it lands near a balanced 1:15 drinking strength.
// 3. Repeatability: whole grams only (a 1g kitchen scale suffices), a
//    timed 15s stir, a covered fridge steep and a paper filter.
// 4. Flavor: coarse grind, cold fridge steep, drip-only filtering and
//    1g of fine salt keep the cup clean instead of bitter or muddy.
// 5. Plain ordered steps, numbers over adjectives, exactly 180 chars.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const ENTRY =
  "Jar: 120g coarse coffee (raw-sugar size), 600g cold water (1:5), 1g fine salt. Stir 15s, cover, steep 14h in fridge. Paper-filter, drip only. Dilute 1:2 cold. Salt cuts bitterness.";

function fail(message: string): never {
  throw new Error(`entry check failed: ${message}`);
}

// Gate: UTF-8 text of 1 to 180 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 180) fail(`character count ${chars} outside 1-180`);
if (ENTRY.trim().length === 0) fail("entry is only whitespace");

// Keep it plain ASCII so characters and bytes agree exactly.
if (!/^[\x20-\x7e]+$/.test(ENTRY)) fail("entry is not printable ASCII");

// Every required part of the recipe must be present and explicit.
const required: Array<[string, RegExp]> = [
  ["coffee grams", /\b120g coarse coffee\b/],
  ["water grams", /\b600g cold water\b/],
  ["grind cue", /raw-sugar size/],
  ["steep time", /steep 14h in fridge/],
  ["dilution ratio", /Dilute 1:2\b/],
  ["anti-bitterness secret", /1g fine salt[\s\S]*Salt cuts bitterness\./],
];
for (const [part, pattern] of required) {
  if (!pattern.test(ENTRY)) fail(`missing ${part}`);
}

// The stated ratios must match the stated grams, not just look right:
// 600g water over 120g coffee is exactly the claimed 1:5 concentrate,
// and diluting 1 part concentrate with 2 parts water gives roughly
// 1:15 drinking strength, a sensible zone for a diluted concentrate.
const grams = ENTRY.match(/(\d+)g coarse coffee[\s\S]*?(\d+)g cold water \(1:(\d+)\)/);
if (!grams) fail("could not parse coffee/water grams and ratio");
const [, coffeeG, waterG, ratio] = grams.map(Number);
if (waterG !== coffeeG * ratio) {
  fail(`water ${waterG}g is not ${ratio}x coffee ${coffeeG}g`);
}
const dilution = ENTRY.match(/Dilute 1:(\d+)\b/);
if (!dilution) fail("could not parse dilution ratio");
const finalStrength = ratio * (1 + Number(dilution[1]));
if (finalStrength < 12 || finalStrength > 18) {
  fail(`diluted strength 1:${finalStrength} outside the 1:12-1:18 zone`);
}

// No trailing newline: the file must be the recipe and nothing else,
// so the character count the judge sees is the count checked above.
if (ENTRY !== ENTRY.trim()) fail("entry has leading or trailing space");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and require a byte-for-byte match with the intended text.
const written = readFileSync("/output/entry.txt");
const intended = Buffer.from(ENTRY, "utf8");
if (!written.equals(intended)) fail("read-back bytes differ from entry text");

const sha256 = createHash("sha256").update(written).digest("hex");
console.log(`chars=${chars} bytes=${written.length} sha256=${sha256}`);
console.log(ENTRY);
