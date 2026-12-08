# Paper Generator — Punjab Board Pattern (Demo v1)

A self-contained static website that generates printable Punjab Board (BISE) pattern
exam papers for **Mathematics** and **Statistics**, Classes **9–12**.

**Use it:** open `index.html` in any browser (works fully offline), or host the whole
folder on GitHub Pages later — no build step, no server code.

## What it does

1. **Paper setup form** — institute name (printed on the paper, remembered in the
   browser; default "Lakes International College for Boys & Girls Multan"),
   examination/session line, Class (9/10/11/12), Subject (Maths for all
   classes; Statistics for 11/12), time allowed, and **Full Book** or
   **Chapter-wise** paper type with a chapter multi-select showing how many
   questions each chapter holds.
   **Every line of the printed header is editable in the form:** institute name,
   subject line (auto-filled as e.g. "Mathematics — T. Q ______ B ______"),
   class label (auto "2nd Year" / "1st Year" / "10th" / "9th"), time, date
   (defaults to today) and Total Marks (auto-computed from the pattern, but
   manually overridable). Once a field is edited by hand, the auto defaults
   stop overwriting it. Roll No stays a blank box on the printed paper for
   students to fill in.
2. **Punjab Board pattern (auto-computed and labelled on screen):**
   - Class 9/10 (SSC): 15 MCQs — total **75 marks**
   - Class 11/12 (Intermediate): 20 MCQs — total **80 marks**
   - Section A — Objective: MCQs × 1 mark (options are shuffled; correct answers tracked)
   - Section B — Short Questions: Q.2–Q.4, each "Attempt any 6 out of 9" × 2 marks,
     drawn chapter-wise (chapters are split across the three questions like board papers)
   - Section C — Long Questions: "Attempt any 3 out of 5" × 8 marks (4 + 4 parts a/b)
   - If a chapter-wise selection has a smaller bank, group sizes and attempt counts
     shrink proportionally so a valid paper is always produced, and the on-screen
     pattern box + paper header always show the true totals.
3. **Printable paper** — the header is a bordered table matching the Lakes
   International College paper: a circular "LIC" logo placeholder at the left,
   a blank box + **Roll No:** box on the top row, the institute name centred
   with **Total Marks** at the right, then a bottom row of
   Subject | Class | Time | Date. Below it, an instructions block and
   board-style numbering — Section A is Question 1, opened by the Urdu line
   "سوال نمبر 1: درست جواب پر دائرہ لگائیں" (right-aligned), with the MCQs as its
   (i), (ii), … parts and (A)–(D) options; short questions (i), (ii)…;
   long parts (a)/(b) — plus an optional **Answer Key page** (MCQ correct
   options) for the teacher.
   The Print button prints only the paper + key (setup form is hidden in print CSS).
   **Regenerate** reshuffles a fresh paper every click.

## Question bank

Seeded 2026-12-08 from the MathsGuru website's own banks (the same exercise-wise
MCQs students practise on MathsGuru), plus hand-written short/long questions
written from the same chapters:

| Bank | Chapters | MCQs | Short | Long |
|---|---|---|---|---|
| Maths 9 | 13 | 512 | 78 | 39 |
| Maths 10 | 12 | 480 | 72 | 36 |
| Maths 11 | 14 | 560 | 114 | 53 |
| Maths 12 | 11 | 440 | 66 | 33 |
| Statistics 11 | 8 | 320 | 66 | 33 |
| Statistics 12 | 8 | 315 | 48 | 24 |
| **Total** | **66** | **2,627** | **444** | **218** |

Class 11 Maths Ch 1–3 and Class 11 Statistics Ch 1–3 carry the richest banks
(12 short + 6 long each); every other chapter has at least 6 short + 3 long.

### Bank file structure (`data/`)

- `bank-<subject>-<class>.js` — MCQs. Sets `window.PG_BANKS['maths-11'] =
  { subject, class, chapters: [{ n, title, mcqs: [{ q, o: [options], a: correctIndex, e: "exercise no e.g. 2.4" }] }] }`
  (max 40 MCQs per chapter in this demo seed). The `e` field is the textbook
  exercise each MCQ belongs to (kept from the exercise-wise MathsGuru source);
  the Smart Syllabus filter uses it.
- `bank-<subject>-<class>-sl.js` — short & long questions. Sets
  `window.PG_SL['maths-11'] = { <chapterNumber>: { short: ["…", …], long: [{ a: "…", b: "…" }] } }`.
  The app merges these into the bank chapters at load (keyed by chapter number as a string).
- `extract_mcqs.py` (project root) — the script that extracted the MCQs from
  `~/workspace/ts-spaces/maths-website/index.html` (`MCQ_BOOK*`, `STATS*_MCQ_BOOK`).
  Re-run it if the MathsGuru banks grow; raise `MAXQ` for more MCQs per chapter.
- `smart-syllabus.js` — the PECTAA Smart Syllabus (ALP) 2027 chapter map
  (see below). Sets `window.PG_SMART['maths-11'] = { notif, source,
  chapters: { "<n>": { s: "full" | "partial" | "out", exOut: ["6.8", …], note } } }`.

## Smart Syllabus (PECTAA ALP 2027)

The setup form has a **Smart Syllabus** toggle, **ON by default**:

- **ON** — the generator follows the PECTAA Smart Syllabus (Accelerated
  Learning Programme) 2027 for the BISE Annual Examination 2027
  (session 2026-27):
  - Chapters deleted in full are greyed out in the chapter list with a
    "Not in Smart Syllabus" note and can never be selected
    (Maths 9 Ch 8 Logic; Maths 11 Ch 8 Mathematical Induction & Binomial Theorem).
  - Partial chapters stay selectable; MCQs belonging to exercises deleted
    **in full** are filtered out of the pool (matched via the `e` exercise
    tag), and the chapter carries a note listing everything the notification
    removed (topics and selected questions included, for the teacher's
    information — question-level deletions inside kept exercises are listed
    in the note but cannot be filtered, as the bank is exercise-tagged, not
    question-tagged).
  - Short/long questions are chapter-level (not exercise-tagged), so they are
    not filtered; the chapter notes disclose the removed material.
  - The printed paper states "Smart Syllabus (ALP) 2027" under the header and
    explains the applied exclusions in the instructions block.
- **OFF** — the full book bank is available exactly as before.
- **Statistics 11/12:** the PECTAA Grade 11 notification (No. 2026/1239, seven
  subjects) and Grade 12 notification (No. 2026/1258, eight subjects) do **not**
  include Statistics, and no chapter-level Statistics smart syllabus could be
  verified from an official/board source — so no exclusions are invented for
  Statistics; the toggle leaves it on the full book and says so on screen and
  on the printed paper.

Sources: PECTAA Notifications No. 2026/1238 (Grade 9, 06-11-2026),
No. 2026/1257 (Grade 10, 14-11-2026; re-issued No. 2026/1266, 20-11-2026),
No. 2026/1239 (Grade 11, 06-11-2026) and No. 2026/1258 (Grade 12, 14-11-2026);
chapter-wise deletion lists cross-checked at
freebooks.pk/smart-syllabus-2027 (reproduces the official Annex-A lists) and
cti.ac.pk (hosts the official PDFs).

### Adding a new subject or chapter

1. Create `data/bank-<subject>-<class>.js` + `data/bank-<subject>-<class>-sl.js`
   in the formats above.
2. Add two `<script src="data/…">` tags in `index.html` (before the main script).
3. Add the subject to `subjectsFor()` in `index.html` for the relevant classes.
   No other changes are needed — patterns, generation and printing are generic.

## What remains

- **Hosting** — live at https://faisale1994-hub.github.io/Paper-Generator/
  (repo `faisale1994-hub/Paper-Generator`, `main` + `gh-pages` branches).
- **More subjects** — Physics, Chemistry, Biology, English, Urdu, etc., added
  subject by subject (bank writing is the slow part, as planned).
- **Deeper banks** — raise the MCQ cap per chapter and add more short/long
  questions per chapter; add past-paper questions.
- **Nice-to-haves for later** — Urdu-medium subjects, date/session presets,
  replace the "LIC" placeholder circle with the real college logo image,
  save/load paper sets, PDF export button (browser print-to-PDF already works).

## Verification done for this demo

- All 12 data files parse; every one of the 66 chapters has MCQs + short + long.
- Generation simulated for all 72 combinations (full book + each single chapter
  for all 6 banks): every combination yields a valid paper; full-book totals are
  exactly 75 (Classes 9/10) and 80 (Classes 11/12).
- The app script was run end-to-end in a DOM harness: setup → generate produced a
  complete paper (20 MCQs, 3 short groups, 5 long questions, answer key,
  "Total Marks: 80").
- Header update (Lakes International College layout + fully editable header
  fields) re-verified in the DOM harness (29 checks): Class 12 paper renders the
  bordered header table with LIC logo circle, Roll No box, default institute
  name, "Total Marks: 80", "Class: 2nd Year", the T. Q / B subject line, today's
  date in D-M-YYYY, and the Urdu Q.1 line with 20 MCQ parts (i)–(xx); Class 9
  totals are 75 with 15 MCQs; hand-edited Total Marks / subject line / class
  label survive class changes and print exactly as typed.
- Smart Syllabus update re-verified in the DOM harness (55 checks): OFF pools
  unchanged for all 6 banks (512/480/560/440/320/315 MCQs); ON pools match the
  notification data computed independently from the bank files; 25 generated
  papers per bank contain no MCQ from a fully-removed chapter or a
  fully-removed exercise; Statistics is unchanged with the "not included"
  note printed; chapter-wise selection of only a removed chapter warns
  instead of generating.
