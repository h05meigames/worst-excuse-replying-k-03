// worst-excuse-replying-k-03 — "The Worst Excuse for Replying k to a Three-Paragraph Message"
// Node 22 stdlib-only. Writes ONE original, funny one-line excuse to
// /output/entry.txt (fallback: $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same bytes on every run.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-280 characters, not only whitespace
//   - one single line, the excuse itself
//
// Angle: fresh, not among the angles already used by the 235 existing
// entries (checked from the competition detail) and not the two earlier
// entries for this slug: no rotisserie chicken / chin typing, no cat on
// the keyboard, no phone dying mid-reply, no thumb slipping, no
// autocorrect, no mum calling, no long draft deleted down to "k", no
// hostage proof-of-life, no spilled salsa, no reading it to the cat, no
// "thumb filed for bankruptcy", no voice-note sigh, no "k as the SI symbol
// for a thousand" (-01), no "terms of service" (-02). This one treats the
// three paragraphs like a file to compress: zip the whole essay down and
// a single letter is all that survives.
//
// DRAFT v1 — written first, tested locally, then revised in-session (see
// REVISED v2 comment below, applied as a separate edit after the v1 test).
//
// REVISED v2 — fixes real defects in the v1 draft (v1 tested: 69 chars,
// "I zipped your three paragraphs into one reply and k was all that fit."):
//   (1) v1 said "zipped ... into one reply", which is redundant and
//       muddles the image: the reply IS the k, and you zip a file, not a
//       reply. v2 drops the redundant phrase and gives the compression a
//       concrete motive — "to save space" — so the zip image is a real
//       action with a reason, not a decoration (criterion 4: a sharper,
//       more vivid scene).
//   (2) v1 ended flat and passive on "k was all that fit" — no twist, no
//       final beat. v2 ends on the absurd result of the compression: "k is
//       the entire file now" — the three-paragraph essay compressed down
//       to a one-letter file is the punchline itself, landing on the last
//       word (criterion 2, sharper comic payoff; criterion 5,
//       punchline-shaped).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I zipped your three paragraphs to save space \u2014 k is the entire file now.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 280) {
    throw new Error(`entry is ${text.length} chars, over the 280-char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain a URL");
  }
  return text;
}

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const text = selfCheck(ENTRY);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
  console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
