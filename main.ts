// SPDX-License-Identifier: MIT
// One-Star Review, Written by the Cat — a make.fun program/v1 entry.
//
// Holds a small bank of original one-star reviews of a work-from-home
// setup, written in the voice of the house cat. Each candidate is scored
// deterministically against the judging criteria, in the judge's order:
//   1. unmistakably a cat's verdict, with a clear feline grievance
//   2. a real comic idea, funny on first read (not a bare complaint list)
//   3. feline voice: keyboards, boxes, laps, feeding times, being ignored
//   4. concrete home-office detail: chair, video calls, keyboard, desk
//   5. every word earns its place; sharp opening, closing line lands it
// Only the winning line is written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const BANK: string[] = [
  "One star: my human pets the mouse all day, ignores the real one, and my warm keyboard bed is \"for work now\". Feed me, peasant.",
  "One star. He bought a fancy chair, then sat in MY spot for eight hours of video calls. Dinner was late. I bit the cable.",
  "One star: the lap is taken by a laptop, the box got recycled, and lunch moved for a 'standup'. I sat on the keyboard in protest.",
  "One star. Eight hours of meetings, zero treats. He talks to people in the screen, ignores the one on his desk. Feed the staff.",
  "One star: he calls it working from home. I call it stealing my chair, hogging my keyboard, forgetting my dinner. Zero purrs.",
  "One star. The desk is nice. The box it came in was nicer, and he threw it away. Also, he pets a mouse that isn't food. Appalling.",
  "One star: 'Not now, I'm on a call' — all day, every day. Sir, I live here. My spot is warm, my bowl is empty, my review is final.",
  "One star. He stares at a glowing screen, laughs at nothing, and dinner slipped to 'after this sprint'. I shed on his chair.",
];

// Criterion 1: a clear feline grievance (food, territory, attention denied).
const GRIEVANCE = ["dinner", "feed", "treats", "bowl", "lunch", "ignores", "forgetting", "stole", "stealing", "taken", "empty", "late", "moved", "slipped"];
// Criterion 3: unmistakably feline preoccupations and behaviours.
const FELINE = ["keyboard", "box", "lap", "mouse", "shed", "bit", "sat on", "purrs", "peasant", "staff"];
// Criterion 4: concrete home-office detail.
const OFFICE = ["chair", "desk", "video calls", "meetings", "laptop", "screen", "standup", "sprint", "call", "cable", "working from home"];

function countHits(text: string, words: string[]): number {
  const lower = text.toLowerCase();
  let hits = 0;
  for (const w of words) if (lower.includes(w)) hits++;
  return hits;
}

function score(line: string): number {
  const chars = [...line].length;
  if (chars < 1 || chars > 130) return -Infinity; // the gate: 1-130 chars
  let s = 0;
  s += 3 * countHits(line, GRIEVANCE); // criterion 1 weighs most
  s += 2 * countHits(line, FELINE); //    criterion 3
  s += 2 * countHits(line, OFFICE); //    criterion 4
  // Criterion 2: a comic turn — a quoted bit of human speech, a contrast
  // ("calls it X. I call it Y"), or a deadpan reversal earns real points.
  if (line.includes("\"") || line.includes("'")) s += 3;
  if (/calls it .+\. I call it/.test(line)) s += 4;
  if (/isn't|not food|real one/.test(line)) s += 3;
  // Criterion 5: ~20 words is the brief; a short closing sentence lands.
  const words = line.split(/\s+/).length;
  s -= Math.abs(words - 21);
  const sentences = line.split(/(?<=[.!?])\s+/);
  const last = sentences[sentences.length - 1];
  if (last.split(/\s+/).length <= 5) s += 4;
  if (/^(One star[.:])/.test(line)) s += 2; // sharp, on-format opening
  return s;
}

let winner = "";
let best = -Infinity;
for (const line of BANK) {
  const s = score(line);
  if (s > best) {
    best = s;
    winner = line;
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner, "utf8");
