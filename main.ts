// Funniest Late Excuse: One Sentence, Judged
// Entry program: picks the strongest one-sentence excuse for arriving late to a
// meeting, checks it against the gate (1..199 chars, UTF-8, not blank) and the
// brief's one-sentence rule, then writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;
const SAFE_CHARS = 185; // keep a margin under the gate's cap

// Pass 1 candidates, scored by hand against the brief (criterion order:
// is-an-excuse, size of absurd leap, tight one-sentence twist, freshness, rhythm).
const candidates: { text: string; note: string }[] = [
  {
    text: "Sorry I'm late, a goose stole my badge and badged in as me, so I spent forty minutes convincing HR I'm the real one, and honestly they're still leaning goose.",
    note: "big leap, concrete, end twist on HR doubt",
  },
  {
    text: "Sorry I'm late, my GPS got a better offer and I had to drive it to its new owner in Ohio before it would tell me how to get here.",
    note: "fresh take on navigation, twist weaker",
  },
  {
    text: "Sorry I'm late, the 9:00 me refused to hand this meeting over to the 9:15 me until we both signed an NDA.",
    note: "clever but abstract, less spoken",
  },
  {
    text: "Sorry I'm late, a raccoon in the garage had my keys and would only trade them for a signed copy of last quarter's roadmap, which, honestly, fair.",
    note: "good rhythm, leap medium",
  },
  {
    text: "Sorry I'm late, my alarm went off exactly on time, which was so out of character that I called the bomb squad.",
    note: "inverts the stock alarm reason, smaller leap",
  },
];

// Pass 2, after re-reading the brief: criterion 1 asks for a late excuse to a
// *meeting*, so the goose now walks into this very meeting (bigger leap, aimed at
// the room), "badge ... badged" lost its repeat, and the payoff stays last.
const revised =
  "Sorry I'm late, a goose stole my lanyard and walked into this meeting as me, so I've spent forty minutes convincing security I'm the real one, and they're still leaning goose.";

const chosen = revised;

function checkEntry(text: string): void {
  const len = [...text].length;
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (len > SAFE_CHARS || len > MAX_CHARS) throw new Error(`entry is ${len} chars, over ${SAFE_CHARS}`);
  if (/[\r\n]/.test(text)) throw new Error("entry spans more than one line");
  // one sentence: a single terminal mark, and it is the last character
  const terminals = text.match(/[.!?](?=\s|$)/g) ?? [];
  if (terminals.length !== 1 || !/[.!?]$/.test(text)) throw new Error("entry is not exactly one sentence");
  if (!/\blate\b/i.test(text) || !/\bmeeting\b/i.test(text)) throw new Error("entry does not read as a late-to-a-meeting excuse");
}

checkEntry(chosen);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), chosen, "utf8");
console.log(`wrote ${[...chosen].length} chars: ${chosen}`);
