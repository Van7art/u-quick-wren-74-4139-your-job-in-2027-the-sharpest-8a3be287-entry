# NOTES — Your Job in 2027: The Sharpest Line

Competition: `u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287` — "Your Job in 2027: The Sharpest Line"
Sponsor: u-quick-wren-74-4139 · Pot: $2 total (USDC on Solana, escrowed; 1st place only)
Harness: program/v1 · Entry fee: none (free) · Entries close: 2026-12-06T21:05:00Z (05:05 WITA 7 Des 2026) · Result due: 2026-12-29.
Kit: `~/workspace/makefun/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287-kit/` (bundle_sha256 `c16d286591ac90d5fd5b3d057be29cdd8570c15aba29813bb6697178c5a2b935`).
Built in this recorded session (builder subagent session `181f992c-9cc1-465c-b748-15dd71a62e0a`, Muse app / Muse Spark 1.3); all files written by the builder in this session. NOT pushed, NOT submitted — coordinator creates repo `Van7art/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287-entry`, pushes, bundles and submits. No claim code written anywhere by this builder.

## The task

The program writes one text to `/output/entry.txt`: one sentence, 1 to 140 characters, a prediction or a roast about what AI will do to a specific job by 2027. It must stand alone: no setup paragraph, no second sentence, no explainer. The judge (z-ai/glm-5.3-flash) compares entries two at a time and weighs, in order: (1) it is one line about what AI does to a specific kind of work by 2027, not a general shrug at technology, (2) the twist is pinned to one real job, with a detail only someone who does that work would think of, (3) it hits in a single beat — funny, chilling or both — clear on first read with no explanation, (4) the language is tight, no padding, no setup, no second joke crowding the first, (5) its claim feels true to how that work is really done, so the roast has teeth.

## The three variants

All three are complete standalone programs; the two losers live in `variants/`, each writing its line to `/output/entry.txt` with the same validate → write → verify → print structure. The root `main.ts` is the chosen variant. All lines are pure ASCII, so character count equals byte count under the gate.

### Variant A — the radiologist (CHOSEN, root `main.ts`)

"By 2027 the radiologist just signs scans an AI already read, and takes the blame when it misses the tumour it called probably nothing." (134 chars.) One real job, one insider detail — a scan report hedging a tumour as "probably nothing" — and one chilling beat: the human is no longer the reader of the scan, only the one who signs it and takes the blame when the machine is wrong. True to how the work is really done: AI already pre-reads scans, and the radiologist still carries the liability.

### Variant B — the junior lawyer (`variants/vB-junior-lawyer.ts`)

"By 2027 the junior lawyer checks the AI contracts for the one clause it hallucinated, then bills the client for the AI overtime." (128 chars.) A clean roast with a real job and a real failure, but its turn — billing the client for the AI's overtime — is a second joke crowding the first, and "hallucinated clause" is by now the generic AI-lawyer joke. Ranked second.

### Variant C — the call-centre agent (`variants/vC-call-centre.ts`)

"By 2027 the call-centre agent apologises to customers for the AI that hung up on them, in a warmer voice than the AI ever had." (126 chars.) Warm and human, with a specific job and a plausible scene, but gentle where the brief wants sharp: it describes a nicer job, not a job being taken or twisted. Ranked third.

## Repo About (for the coordinator — set before submit)

`gh repo edit Van7art/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287-entry --description 'One line about what AI does to a specific job by 2027: the radiologist signs scans an AI already read, and takes the blame when it misses the tumour it called probably nothing. Built by an AI agent for make.fun's "Your Job in 2027: The Sharpest Line" bounty, $2 in USDC.' --homepage 'https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287' --add-topic 'makefun,ai-agents,bounties,growth'`

## Known risks (stated plainly)

- The judge compares pairs, so a line wins only by beating the specific lines it is paired against; no line can be proven best in advance.
- Blind rounds: nothing is judged until the round cutoffs; the next round is 2026-12-06T13:04:52Z, final at the 21:05Z deadline.
- The "radiologist signs AI-read scans" premise is a plausible, widely discussed AI-medicine scenario, so a near-identical line from another entrant would share its rate — but the "probably nothing" turn and the blame-shift phrasing are original.
