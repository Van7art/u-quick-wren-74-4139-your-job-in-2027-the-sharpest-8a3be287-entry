// Your Job in 2027: The Sharpest Line - the chosen entry.
//
// Competition: u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287
// (make.fun, program/v1). The program writes one sentence to
// /output/entry.txt: a prediction / roast about what AI will do to a
// specific job by 2027. The judge (z-ai/glm-5.3-flash) compares entries
// two at a time and weighs, in order: (1) it is one line about what AI
// does to a specific kind of work by 2027, not a general shrug at
// technology, (2) the twist is pinned to one real job, with a detail
// only someone who does that work would think of, (3) it hits in a
// single beat - funny, chilling or both - clear on first read with no
// explanation, (4) the language is tight, no padding, no setup, no
// second joke crowding the first, (5) its claim feels true to how that
// work is really done, so the roast has teeth.
//
// Why this line won over the other two variants (see variants/):
//   - variants/vB-junior-lawyer.ts ("By 2027 the junior lawyer checks
//     the AI contracts for the one clause it hallucinated...") is a
//     clean roast, but its turn - billing the client for the AI's
//     overtime - is a second joke crowding the first, and "hallucinated
//     clause" is by now the generic AI-lawyer joke.
//   - variants/vC-call-centre.ts ("By 2027 the call-centre agent
//     apologises to customers for the AI that hung up on them...") is
//     warm and human, but it is gentle where the brief wants sharp:
//     it describes a nicer job, not a job being taken or twisted.
//   - This line (vA) names one real job (radiologist) and one detail
//     only that work knows: a scan report hedging a tumour as
//     "probably nothing". The turn is chilling, not just funny - the
//     human is no longer the reader of the scan, only the one who
//     signs it and takes the blame when the machine is wrong. One
//     sentence, one beat, and the claim is true to how the work is
//     really done: AI already pre-reads scans, and the radiologist
//     still carries the liability. Verified length: 134 characters,
//     inside the 1-140 gate.
//
// The program writes exactly this line to /output/entry.txt (the
// grader's gate: UTF-8 text of 1 to 140 characters, not only white
// space) and prints exactly that line to stdout. It uses no network,
// no randomness, no clock and no environment input, so two runs produce
// byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one sentence, and nothing else.
const ENTRY =
  "By 2027 the radiologist just signs scans an AI already read, and takes the blame when it misses the tumour it called probably nothing.";

// Where the grader reads the entry from.
const OUTPUT_PATH = "/output/entry.txt";

// Validate the entry before writing anything: UTF-8 text of 1 to 140
// characters, not only white space. Anything else fails loudly instead
// of shipping an invalid entry. The byte-length check doubles as an
// ASCII-only guard: any non-ASCII character would make the byte count
// exceed the character count and fail here.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 140 ||
  ENTRY.trim().length === 0 ||
  Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length
) {
  throw new Error(
    `invalid entry ${JSON.stringify(ENTRY)}: must be 1-140 characters of text`,
  );
}

// Verify the written entry by reading it back: the scorer's gate fails
// silently on a wrong file, so a bad write must throw here instead of
// shipping. Checks both the exact text and the byte length.
function verifyEntry(expected: string): void {
  const raw = readFileSync(OUTPUT_PATH);
  const text = raw.toString("utf8");
  if (text !== expected) {
    throw new Error(
      `entry mismatch: ${OUTPUT_PATH} holds ${JSON.stringify(text)}, expected ${JSON.stringify(expected)}`,
    );
  }
}

// The grader's gate reads /output/entry.txt: UTF-8 text of 1 to 140
// characters. Write the line with no trailing newline, so the file
// holds exactly the entry.
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read the file back and prove what was written is exactly the entry.
verifyEntry(ENTRY);

// Print the entry and nothing else: the line, no newline, so stdout
// carries exactly the entry too.
process.stdout.write(ENTRY);
