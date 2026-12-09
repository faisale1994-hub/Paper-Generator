# Paper Generator — Punjab Board Pattern

A self-contained static website that generates printable Punjab Board (BISE) pattern
exam papers. It opens with a **Books** section (Grades 1–12 → that grade's subjects);
question banks are ready for **Mathematics (Grades 1–12)**, **English
(Grades 1–12)**, **Urdu (Grades 1–12)**, **Islamiat (Grades 1–11)**,
**General Science (Grades 1–8)**, **Social Studies (Grades 4–8)**,
**Computer Science (Grades 6–12)**, **Physics (Grades 9–12)**, **Chemistry
(Grades 9–12)**, **Biology (Grades 9–12)**, **Statistics (Grades 11–12)**
and **Pakistan Studies (Grades 9, 10, 12)**; the only combinations still
showing a "Question bank coming soon" state are Computer (Grades 3–5) and
Social Studies (Grade 3), for which no textbook is on file.

**Use it:** open `index.html` in any browser (works fully offline), or host the whole
folder on GitHub Pages — no build step, no server code. Live at
https://faisale1994-hub.github.io/Paper-Generator/

## The flow

1. **Books — Choose a Grade (1–12).**
2. **Subjects** — the chosen grade's Punjab-curriculum subjects appear, each badged
   **Bank ready** or **Coming soon**. Subjects without a bank open a clear
   coming-soon page (structure in place, nothing broken).
3. **Paper Setup** — institute name (printed on the paper, remembered in the
   browser; default "Lakes International College for Boys & Girls Multan"),
   examination/session line, class, subject, time allowed, and the editable
   printed-header fields (below).
4. **Paper Pattern** — the BISE pattern for that grade + subject is displayed
   (total marks, MCQs × marks, each short-question group with its attempt-any
   rule, the long-question rule) **before** anything is generated, together with
   the Full Book / Chapter-wise choice, the Smart Syllabus toggle, the
   chapter + topic selection and the answer-key option. **Generate** then
   produces the paper: Section A (MCQs), Section B (Short), Section C (Long).
   **Every line of the printed header is editable in the form:** institute name,
   subject line (auto-filled as e.g. "Mathematics — T. Q ______ B ______"),
   class label (auto "2nd Year" / "1st Year" / "10th" / "9th"), time, date
   (defaults to today) and Total Marks (auto-computed from the pattern, but
   manually overridable). Once a field is edited by hand, the auto defaults
   stop overwriting it. Roll No stays a blank box on the printed paper for
   students to fill in.
2. **Punjab Board pattern (auto-computed, displayed at the Paper Pattern step,
   and labelled on screen):**
   - Class 9/10 (SSC): 15 MCQs — total **75 marks** (shorts 3 × any 6 of 9 × 2 = 36;
     long any 3 of 5 × 8 (4 + 4) = 24)
   - Class 11/12 **Mathematics**: 20 MCQs — total **100 marks**, the official BISE
     (Punjab boards) FSc scheme: Section A 20 MCQs × 1 = 20; Section B —
     Q.2 attempt any **8 of 12** × 2 = 16, Q.3 attempt any **8 of 12** × 2 = 16,
     Q.4 attempt any **9 of 13** × 2 = 18 (short total 50); Section C — long
     questions, attempt any **3 of 5** × **10 marks** with parts (a)/(b) of
     **5 + 5** = 30. 20 + 50 + 30 = **100** exactly.
     *Sources:* the BISE Lahore Class 12 Mathematics paper-pattern breakdown
     (taleemzone.pk, "100 (20 Objective + 80 Subjective)": Q.2 8/12 = 16,
     Q.3 8/12 = 16, Q.4 9/13 = 18; five long questions Q.5–Q.9, parts of 5 marks
     each, attempt any 3 = 30) and the Punjab-boards pairing schemes
     (freebooks.pk 1st Year Maths Pairing Scheme: "Total Theory Marks: 100
     (MCQs 20 + Short 50 + Long 30)", Q.2/Q.3 any 8 of 12, Q.4 any 9 of 13;
     PECTAA 2027 Class 11 paper-preparation instructions, via ilmroshan.com:
     same numbers, each detailed question 10 marks, 5 per part). All sources
     agree; this is the standard scheme used by all Punjab BISE boards.
   - Class 11/12 Statistics (unchanged): 20 MCQs — total **80 marks**
     (shorts 3 × any 6 of 9 × 2 = 36; long any 3 of 5 × 8 (4 + 4) = 24)
   - Section A — Objective: MCQs × 1 mark (options are shuffled; correct answers tracked)
   - Section B — Short Questions: Q.2–Q.4 (groups as per the pattern above),
     drawn chapter-wise (chapters are split across the questions like board papers)
   - Section C — Long Questions: "Attempt any 3 out of 5" (parts a/b)
   - If a chapter/topic selection has a smaller bank, group sizes and attempt counts
     shrink proportionally so a valid paper is always produced, and the on-screen
     pattern box + paper header always show the true totals.
3. **Chapters & Topics** — in the Paper Pattern step, ticking a chapter opens its
   **topics**: **every exercise of the chapter** from the authoritative exercise
   list (`data/exercises.js` — the book's own structure, see "Question bank"
   below), each with its own tick box and its real counts (MCQs • short);
   all topics are ticked by default. The generated paper's MCQs **and short
   questions** are drawn **only** from the ticked topics (exact, exercise-tag
   based); long questions are stored chapter-wise, so they are drawn from the
   whole chapter while at least one of its topics is ticked; unticking **all**
   topics of a chapter leaves the chapter out completely. This is disclosed in
   the UI next to the chapter list. Topic selection composes with the Smart
   Syllabus toggle: an exercise the Smart Syllabus removed in full stays in
   the list as a disabled, marked topic and can never enter the pool while the
   toggle is ON. Chapter/topic ticks survive Smart Syllabus and paper-type
   toggles. The chapter header count always equals the sum of its topic
   counts.
4. **Printable paper** — the header is a bordered table matching the Lakes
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

Built from the MathsGuru website's own banks (the same exercise-wise MCQs
students practise on MathsGuru) — since 2026-12-08 the extraction is
**complete, with no per-chapter cap** — plus short/long questions written from
the same chapters. **Every exercise of every chapter has real questions:**
each of the 567 exercises carries its own MCQs (at least 20 per exercise)
and exercise-tagged short questions; long questions remain chapter-level (at least 3 per chapter).

| Bank | Chapters | Exercises | MCQs | Short | Long |
|---|---|---|---|---|---|
| Maths 9 | 13 | 38 | 902 | 485 | 39 |
| Maths 10 | 12 | 43 | 1168 | 1198 | 36 |
| Maths 11 | 14 | 52 | 1255 | 645 | 53 |
| Maths 12 | 11 | 42 | 1534 | 604 | 33 |
| Statistics 11 | 8 | 9 | 595 | 393 | 33 |
| Statistics 12 | 8 | 31 | 762 | 578 | 24 |
| Physics 9 | 9 | 9 | 180 | 116 | 27 |
| Physics 10 | 9 | 9 | 183 | 236 | 27 |
| Physics 11 | 12 | 12 | 244 | 150 | 36 |
| Physics 12 | 9 | 9 | 180 | 100 | 27 |
| Chemistry 9 | 13 | 13 | 260 | 134 | 39 |
| Chemistry 10 | 8 | 8 | 171 | 154 | 24 |
| Chemistry 11 | 16 | 16 | 336 | 245 | 48 |
| Chemistry 12 | 17 | 17 | 340 | 210 | 51 |
| Biology 9 | 11 | 11 | 220 | 170 | 33 |
| Biology 10 | 9 | 9 | 192 | 88 | 27 |
| Biology 11 | 12 | 12 | 240 | 236 | 36 |
| Biology 12 | 13 | 13 | 260 | 272 | 39 |
| Computer Science 9 | 12 | 12 | 240 | 158 | 36 |
| Computer Science 10 | 5 | 5 | 100 | 60 | 15 |
| Computer Science 11 | 9 | 9 | 190 | 89 | 27 |
| Computer Science 12 | 9 | 9 | 202 | 132 | 27 |
| English 9 | 11 | 11 | 220 | 121 | 33 |
| English 10 | 13 | 13 | 260 | 134 | 39 |
| English 11 | 14 | 14 | 280 | 156 | 42 |
| English 12 | 13 | 13 | 265 | 158 | 39 |
| Urdu 9 | 19 | 19 | 388 | 196 | 57 |
| Urdu 10 | 26 | 26 | 525 | 258 | 78 |
| Urdu 11 | 22 | 22 | 440 | 265 | 66 |
| Urdu 12 | 22 | 22 | 440 | 221 | 66 |
| Islamiat 9 | 7 | 7 | 289 | 210 | 21 |
| Islamiat 10 | 7 | 7 | 175 | 155 | 21 |
| Islamiat 11 | 7 | 7 | 165 | 138 | 21 |
| Pakistan Studies 9 | 4 | 4 | 80 | 48 | 12 |
| Pakistan Studies 10 | 8 | 8 | 160 | 134 | 26 |
| Pakistan Studies 12 | 6 | 6 | 120 | 72 | 18 |
| Economics 11 | 12 | 12 | 240 | 151 | 36 |
| Economics 12 | 13 | 13 | 260 | 162 | 39 |
| Maths 1 | 6 | 6 | 120 | 61 | 0 |
| English 1 | 11 | 11 | 220 | 110 | 0 |
| Urdu 1 | 15 | 15 | 300 | 137 | 0 |
| Islamiat 1 | 5 | 5 | 100 | 45 | 0 |
| General Science 1 | 14 | 14 | 280 | 127 | 0 |
| Maths 2 | 6 | 6 | 120 | 61 | 0 |
| English 2 | 12 | 12 | 240 | 120 | 0 |
| Urdu 2 | 22 | 22 | 440 | 218 | 0 |
| Islamiat 2 | 5 | 5 | 100 | 53 | 0 |
| General Science 2 | 16 | 16 | 320 | 145 | 0 |
| Maths 3 | 7 | 7 | 140 | 81 | 21 |
| English 3 | 11 | 11 | 220 | 110 | 33 |
| Urdu 3 | 22 | 22 | 440 | 220 | 66 |
| Islamiat 3 | 7 | 7 | 140 | 75 | 21 |
| General Science 3 | 16 | 16 | 320 | 160 | 48 |
| Maths 4 | 7 | 7 | 140 | 70 | 21 |
| English 4 | 13 | 13 | 260 | 130 | 39 |
| Urdu 4 | 23 | 23 | 460 | 194 | 69 |
| Islamiat 4 | 7 | 7 | 140 | 101 | 21 |
| General Science 4 | 10 | 10 | 200 | 91 | 30 |
| Social Studies 4 | 6 | 6 | 120 | 65 | 18 |
| Maths 5 | 9 | 9 | 180 | 108 | 27 |
| English 5 | 14 | 14 | 280 | 140 | 42 |
| Urdu 5 | 23 | 23 | 460 | 230 | 69 |
| Islamiat 5 | 7 | 7 | 140 | 104 | 21 |
| General Science 5 | 10 | 10 | 200 | 103 | 30 |
| Social Studies 5 | 6 | 6 | 120 | 63 | 18 |
| Maths 6 | 12 | 12 | 240 | 122 | 36 |
| English 6 | 12 | 12 | 240 | 120 | 36 |
| Urdu 6 | 20 | 20 | 400 | 202 | 60 |
| Islamiat 6 | 7 | 7 | 140 | 150 | 21 |
| General Science 6 | 12 | 12 | 240 | 118 | 36 |
| Social Studies 6 | 10 | 10 | 200 | 100 | 30 |
| Computer Science 6 | 7 | 7 | 140 | 84 | 21 |
| Maths 7 | 16 | 16 | 320 | 130 | 48 |
| English 7 | 12 | 12 | 240 | 120 | 36 |
| Urdu 7 | 20 | 20 | 400 | 200 | 60 |
| Islamiat 7 | 7 | 7 | 140 | 170 | 21 |
| General Science 7 | 12 | 12 | 240 | 115 | 36 |
| Social Studies 7 | 11 | 11 | 220 | 110 | 33 |
| Computer Science 7 | 6 | 6 | 120 | 71 | 18 |
| Maths 8 | 13 | 13 | 260 | 130 | 39 |
| English 8 | 12 | 12 | 240 | 120 | 36 |
| Urdu 8 | 20 | 20 | 400 | 200 | 60 |
| Islamiat 8 | 7 | 7 | 140 | 135 | 21 |
| General Science 8 | 12 | 12 | 240 | 122 | 36 |
| Social Studies 8 | 11 | 11 | 220 | 110 | 33 |
| Computer Science 8 | 8 | 8 | 160 | 80 | 24 |
| **Total** | **1,000** | **1,149** | **25,201** | **14,863** | **2,686** |

**Pakistan Studies 9–10 + Maths 10 rebuild (2026-12-09):** two new banks —
Pakistan Studies 9 (PCTB, English Medium, 4 chapters, 80 MCQs / 48 shorts /
12 long pairs) and Pakistan Studies 10 (new PECTAA 2026-27 book, 8 chapters,
160 MCQs / 134 shorts / 26 long pairs) — so Pakistan Studies is now "Bank
ready" for Grades 9, 10 and 12. Maths 10 was REBUILT from the new PECTAA
2026-27 book (12 units, 43 exercises): the old bank had been built against
the old PCTB 2017 book, whose scheme did not match — ~24 of 43 exercises had
no counterpart there. The rebuild puts the new book's own exercise MCQs and
its complete exercise short sets in place (MCQs 946 → 1,168; shorts 429 →
1,198). The 43-exercise tag scheme is IDENTICAL in the new book, so no
exercises.js changes were needed, and the Smart Syllabus removed-exercise
list for Maths 10 (2.5, 2.7, 4.3, 5.5, 6.3, 7.4, 8.2, 12.3) was re-verified
against the new book's numbering and is all correct. Site totals are now
**36 banks, 418 chapters, 567 exercises, 13,561 MCQs, 8,719 shorts,
1,276 longs**. (Table correction in the same edit: the "Exercises" column had
been overwritten with post-expansion shorts counts for several subjects, and
the "Short" column still held pre-expansion figures; both columns now hold
the verified values recomputed from the bank files.)

**Grades 1–8 banks (2026-12-09):** 48 new banks built from the PCTB/PECTAA
primary and middle textbooks themselves (all scans, read page by page from
renders) — Grades 5, 6, 7, 8 first, then Grades 1–4, on the user's order.
Every chapter carries exactly 20 MCQs (the book's own printed objective
items first, in book order, keyed from the chapter text; flawed printed
items and wrong printed keys corrected, never copied, and logged in each
bank file's header), the book's complete short-question set plus authored
additions (at least 8 per chapter), and exactly 3 long (a)/(b) pairs per
chapter for Grades 3–8 (Grades 1–2 have no long questions, so their papers
omit Section C and total 30 marks). Grades 1–3 "General Science" is built
from the General Knowledge (Urdu Medium) books; Grades 6–8 "Social Studies"
combines the History and Geography books. Two school patterns were added:
Primary (Grades 1–5, 50 marks; 30 without longs) and Middle (Grades 6–8,
80 marks). Site totals are now **84 banks, 975 chapters, 1,124 exercises,
24,701 MCQs, 14,550 shorts, 2,611 longs**. Still "Coming soon": Computer
Grades 3, 4 and 5 and Social Studies Grade 3 (no textbooks on file).
Per-grade detail: see `grades1-8-progress.md`.

**Economics 11–12 (2026-12-10):** two new banks — Economics 11 (12 chapters,
240 MCQs / 151 shorts / 36 long pairs) and Economics 12 (13 chapters,
260 MCQs / 162 shorts / 39 long pairs) — built from the official textbooks
themselves, with full Urdu companion banks (`bank-economics-11-ur.js`,
`bank-economics-12-ur.js`) so Economics papers generate in English, Urdu and
Both modes. Punjab board publishes Inter Economics in **Urdu Medium only** —
no official English-Medium edition exists — so the Urdu companion carries the
book's OWN printed Urdu for every book item, and the English bank is a
faithful English rendering of the same content (the same relation the board's
own bilingual paper bears to the book). Book MCQs come first in book order,
keyed from the book's printed objective answer key and cross-checked against
the chapter text (the few key/text conflicts are logged in the bank headers;
chapter text wins, except where the key's option is the only viable one);
every chapter is topped up to exactly 20 MCQs with authored items from the
same chapter. Shorts are the book's complete printed set plus authored
additions; longs are exactly 3 (a)/(b) pairs per chapter from the book's
تفصیلی سوالات. Economics uses the generic Intermediate pattern (80 marks) and
one topic per chapter ("Exercise N"). Site totals are now **86 banks,
1,000 chapters, 1,149 exercises, 25,201 MCQs, 14,863 shorts, 2,686 longs**.
Per-grade detail: see `economics-progress.md`.

**Short-question expansion (2026-12-09):** every exercise/topic of the
seven original subjects (Maths, Statistics, Physics, Chemistry, Biology,
Computer Science, English) now carries the textbook's **complete** printed
exercise short-question set for that exercise — harvested in full, not just
a minimum — **plus at least 3 additional authored short questions** written
strictly from the same exercise's content (pools of 8–10+ per exercise
where the content supports it). Site-wide shorts grew from 2,560 to 6,253
across those 26 banks (7,193 including Urdu). Proof-type questions (prove /
derive / verify / show-that) are the one deliberate exclusion in Maths and
Statistics, where such items belong to the long pool. One documented
exception: English 12 Unit 13 (The Pearl) prints 32 comprehension
questions; its pool holds 18 book-style questions rather than 35+.


**Physics banks (added 2026-12-09, Batch 1 of the all-books bank build):**
built directly from the official textbooks on file (PECTAA Physics 9
2025-26 and Physics 11; PCTB Physics 10; PECTAA Physics 12, new 2026-27).
Each chapter's **own end-of-chapter Multiple Choice Questions were harvested
first** (386 of the 787 MCQs are the books' own) and every chapter was then
topped up to **at least 20 MCQs** with authored questions drawn strictly
from that chapter's own content (NORMAL direct + LOGICAL conceptual /
numerical-reasoning mix; every numerical answer computed and verified in
Python). Physics chapters have exactly **one exercise each**, so — exactly
like Statistics 11 — each chapter carries a single topic ("Exercise N")
in `data/exercises.js`; short questions are harvested from the books' own
exercise short/review questions (≥ 3 per chapter, 6+ in practice) and long
questions are (a)/(b) pairs adapted from the books' comprehensive /
constructed-response questions. The Physics 9 and 11 books are scans, so
their exercises were read from rendered page images; the Physics 12 text
layer is watermark-garbled, so its book MCQs were also transcribed from
page images (its Ch 5 MCQ section sits on PDF p. 115 under a garbled
heading). Physics 10's chapters are the book's Units 10–18. A handful of
figure-based book MCQs were converted into equivalent text questions so
every bank item works in plain text. Physics uses the generic patterns:
SSC 75 marks for Grades 9/10, Intermediate 80 marks for Grades 11/12.

**Chemistry banks (added 2026-12-09, Batch 2 of the all-books bank build):**
built the same way from the official textbooks on file (PECTAA Chemistry 9
2025-26; PCTB Chemistry 10; PECTAA Chemistry 11; PECTAA Chemistry 12, new
2026-27). 463 of the 1,107 MCQs are the books' own end-of-chapter MCQs;
every chapter was topped up to **at least 20 MCQs** with authored questions
from the same chapter (NORMAL + LOGICAL mix; every numerical/chemical
answer computed and verified in Python — molar masses, mole and Kc/pH
calculations, IHD, balancing). The exception is **Chemistry 10, whose book
contains no MCQ sections at all** (its exercises are Short + Extensive +
Numericals only), so all 171 of its MCQs are authored from chapter content
and the bank file says so in its header. Chemistry chapters have exactly
**one exercise each**, so each chapter carries a single topic
("Exercise N") in `data/exercises.js` under the book's own chapter number —
Chemistry 10's chapters are the book's Units 9–16 and Chemistry 12's are
Units 17–33 (the Class 12 book is the second half of the course). Shorts
are harvested from the books' own exercise short questions (≥ 6 per
chapter) and longs are (a)/(b) pairs from the books' comprehensive /
constructed-response questions (3 per chapter). Flawed book items were
corrected, never copied: e.g. Chemistry 12 Ch 29's IHD question offers no
correct option (C₈H₈ → 5, options stop at 4) and its CH₃Cl mass-spectrum
question gives the wrong isotope ratio (3:1, not 1:1); Chemistry 11 Ch 3's
ICl₅ shape question omits the correct "square pyramidal" option and its
[ICl₄]⁻ item mislabels the type AB₄E₂ as "AB6"; Chemistry 10's Ch 15 key
points wrongly blame carbonates for permanent hardness (the book's own
§15.3.1 says sulphates and chlorides) and its Ch 10 text wrongly calls
Na₃PO₄ neutral (it is basic); Chemistry 9 Ch 6 calls CaCO₃ decomposition
"exothermic" (it is endothermic). Chemistry uses the generic patterns:
SSC 75 marks for Grades 9/10, Intermediate 80 marks for Grades 11/12.

**Biology banks (added 2026-12-09, Batch 3 of the all-books bank build):**
built the same way from the official textbooks on file (PECTAA Biology 9
2025-26; PCTB Biology 10, eLearn Punjab; PECTAA Biology 11, NCP-2023;
PECTAA Biology 12, new 2026-27). 501 of the 912 MCQs are the books' own
end-of-chapter questions (Biology 9 Ex A, Biology 11/12 Section 1);
every chapter was topped up to **at least 20 MCQs** with authored
questions from the same chapter (NORMAL + LOGICAL mix; Biostatistics
answers computed and checked numerically). The exception is **Biology
10, whose exercises contain no MCQ section at all** (only "Understanding
the Concept" long questions and Short Questions), so all 192 of its MCQs
are authored from chapter content and the bank file says so in its
header. Biology chapters have exactly **one exercise each**, so each
chapter carries a single topic ("Exercise N") in `data/exercises.js`
under the book's own chapter number — Biology 10's chapters are the
book's Chapters 10–18 and Biology 12's are Chapters 13–25 (each Class 12
book is the second half of its course). Shorts are harvested from the
books' own exercise short questions (≥ 5 per chapter) and longs are
(a)/(b) pairs from the books' long/comprehensive questions (3 per
chapter). The Biology 9 and 11 books are scans, so their exercises were
read from rendered page images; the Biology 12 text layer carries
taleem360 watermark garble, so garbled items were cleaned or replaced.
Flawed book items were corrected, never copied: e.g. Biology 12 Ch 18's
BbCc × BbCc question lacks its correct 3/16 option (supplied) and its
Ch 22 dependent-variable question offers no correct option (supplied);
Biology 9 Ch 3 prints "Chromatin" twice in one MCQ (duplicate replaced)
and its Ch 4 Key Points call anaphase-I sets "diploid" (they are
haploid); Biology 10's eye chapter gives rod/cone counts in lakhs that
are ~10× too small (kept out of the bank) and its co-dominance definition
contradicts its own AB blood-group example. Biology uses the generic
patterns: SSC 75 marks for Grades 9/10, Intermediate 80 marks for
Grades 11/12.

**Computer Science banks (added 2026-12-09, Batch 4 of the all-books bank
build):** built the same way from the official textbooks on file (PECTAA
Computer Science 9 EM 2025-26; PCTB Computer Science 10; PECTAA Computer
Science 11 and 12, new 2026-27). 418 of the 732 MCQs are the books' own
end-of-chapter questions; every chapter was topped up to **at least 20
MCQs** with authored questions from the same chapter (NORMAL + LOGICAL
mix; every code-output and numerical answer verified by running the code
— C traces compiled with gcc for Grade 10, Python executed for Grades 11
and 12). The Grade 9 book prints **no answer key**, so all of its answers
were determined from the chapter content and the bank header says so;
Grade 10's book MCQs were checked against the book's own Answers section
(no wrong entries found); Grade 11's book MCQs were keyed against the
book's printed answer key (book p.141) and Grade 12's against the worked
solutions / answer keys printed inside each chapter's exercise. Computer Science chapters have exactly **one exercise
each**, so each chapter carries a single topic ("Exercise N") in
`data/exercises.js` under the book's own chapter number. Shorts are
harvested from the books' own exercise short questions (≥ 3 per chapter)
and longs are (a)/(b) pairs adapted from the books' long / programming
questions (3 per chapter). Flawed book items were corrected, never
copied: e.g. the Grade 11/12 books' printed keys err on the range()
question (key says d; range() *creates* a sequence — b), the Unit 5
visualization question and the Blockchain 2.0 question, and Unit 5's key
omits its 8th answer; Grade 9's Unit 1 and Unit 8 MCQ 1s are defective as
printed (options corrected); Grade 12's TOC misprints Chapter 1 as
"Computer Neworks" and its Chapter 1 second MCQ set is missing from the
book (only an orphan answer key is printed), so that chapter carries 10
book MCQs + 12 authored. Computer Science uses the generic patterns:
SSC 75 marks for Grades 9/10, Intermediate 80 marks for Grades 11/12.

**English banks (added 2026-12-09, Batch 5 of the all-books bank build):**
built the same way from the official textbooks on file (PECTAA English 9
EM 2025-26; PCTB English 10 — a scanned book with no text layer, so its
exercises were read from rendered page images; PECTAA English 11 and
English 12, new 2026-27). 322 of the 1,025 MCQs are the books' own
objective items (the units' Reading "Choose the correct option" sets, the
vocabulary contextual-meaning, simile/metaphor, connotation,
relative-pronoun and conjunction sets); where a book prints only 2–3
options, plausible distractors were added after the book's own options,
which keep their printed order. Every unit was topped up to **at least 20
MCQs** with authored questions strictly from the unit's text, glossary
and grammar topic (NORMAL + LOGICAL mix). Honest gaps: English 9 Units 6
and 7, English 10 Units 9, 11 and 13, and English 11 Units 4 and 6 have
**no book MCQ section at all** (comprehension questions / analytical
tasks only), so their items are authored from the text and their bank
headers say so; English 11 Unit 3's figurative-language item 4 (the "best
oxymoron") was excluded because the book itself states the poem contains
no clear oxymoron, leaving the item without a defensible key. Flawed book
items were corrected, never keyed wrong: English 12 Unit 2 item 8 asks
"Which language was being taught in Alsace and Lorraine?" but offers
"Prussian" as an option (not a language), so it was replaced with an
authored item keyed to German; English 12 Unit 4 item 2 prints its
correct option garbled as "Coursera EdX" (normalized to "edX"); English
12 Unit 9's five book items all key to option (b) as printed and were
kept in book order; English 10 Unit 10's relative-pronoun items 1–3 and
Unit 12's item 3 admit a second defensible answer in modern usage and
are keyed to the book's expected school answer; English 11 Unit 3's
heading misprints the poet as "Emily Dickenson (1836–1886)" for Emily
Dickinson (1830–1886). English units have exactly **one exercise each**,
so each unit carries a single topic ("Exercise N") in
`data/exercises.js`. Shorts are harvested from the books' own end-of-unit
comprehension questions (≥ 3 per unit) and longs are (a)/(b) pairs
adapted from the books' writing / translation tasks (3 per unit).
English uses the generic patterns: SSC 75 marks for Grades 9/10,
Intermediate 80 marks for Grades 11/12, and needs no smart-syllabus entry
(English is not in the PECTAA smart-syllabus notifications — the full
book applies).

**Urdu banks (added 2026-12-09, Batch 6 of the all-books bank build):**
built the same way from the official textbooks on file (PECTAA Urdu 9 EM
2025-26; Urdu 10 compulsory; PECTAA Urdu 11 and Urdu 12, new 2026-27 —
the Grade 11 book is a scan with no text layer, so every lesson's متن +
مشق was read from rendered page images). 426 of the 1,793 MCQs are the
books' own مشق "درست جواب" items, placed first in each chapter; every
chapter was topped up to **exactly 20 MCQs** with authored items written
strictly from the chapter's own text, the book's مصنف/شاعر تعارف, its
زبان شناسی (grammar) section and its vocabulary. The books print **no
answer key**, so every book item was keyed from the lesson text itself.
Honest gaps: Urdu 11 Chapters 7 (چارپائی) and 11 (تاریخ کا کفن) print
**no objective section at all**, so all 20 of their MCQs are authored
from the text and their bank header says so. Book quirks honoured: Urdu
11 Ch 4's printed lesson title is "فاقہ میں روزہ", Ch 5's printed title
is "مکاتیب غالب", Ch 12's author is ڈاکٹر ممتاز منگلوری as printed (not
شوکت سبزواری), Ch 16 is رحمان بابا's Pashto kalaam in پروفیسر محمد ظفر
خان's منظوم اردو ترجمہ, and two book misprints (Urdu 11 Ch 9 MCQ (v) —
the lesson's کلغی is not among the printed options — and Ch 17 MCQ (v))
are keyed to the best available printed option. Urdu chapters have
exactly **one exercise each**, so each chapter carries a single topic
("Exercise N") in `data/exercises.js`. Shorts are the books' COMPLETE
مشق short questions first (including the عبارت-based sets), then
authored additions bringing every chapter to at least 8 shorts
(Grade 9: at least 10 per chapter; Grade 11: at least 12); longs are (a)/(b) pairs adapted from the
books' own تفصیلی tasks (3 pairs per chapter). Urdu uses the generic
patterns: SSC 75 marks for Grades 9/10, Intermediate 80 marks for
Grades 11/12, and needs no smart-syllabus entry (Urdu is not in the
PECTAA smart-syllabus notifications — the full book applies).

**Islamiat and Pakistan Studies banks (added 2026-12-09, Batch 7 — the
Islamiat + Pakistan Studies 12 batch):** built the same way from the official textbooks
on file (PECTAA Islamiat 9, 2025-26; PCTB Islamiat 10, 2023-24; PECTAA
Islamiat 11 and PECTAA مطالعہ پاکستان 12, both new 2026-27). All four books
are scans with no usable text layer, so every chapter's متن + مشق was read
from rendered page images (unclear exercise pages re-rendered at 150–300
DPI). 570 of the 749 MCQs are the books' own معروضی items, placed first in
each chapter; the rest are authored top-ups strictly from the same
chapter's text, so every chapter reaches at least 20 MCQs. In the Islamiat
books the مشق is printed **per sub-lesson, not per باب**, so each chapter's
book-own pool aggregates that باب's sub-lesson مشق sets in book order; the
books print **no answer key**, so every book item was keyed from the lesson
text itself, and Quranic verses / ahadith are reproduced exactly as
printed. Flawed book items were dropped and replaced, never keyed wrong:
Islamiat 9 lost 4 (two double-keyed items in کتبِ سماویہ — the book itself
names both حضرت ابراہیم and حضرت موسیٰ علیہما السلام as recipients of صحف —
one double-keyed item in صلہ رحمی, and one item whose stem is missing in
print); Islamiat 10 lost 1 (حضرت جابر بن عبداللہ's mashq offers
540/640/740/840 narrated ahadith while its own lesson text states 1540);
Pakistan Studies 12 lost 1 (the UNSC Kashmir-resolution item omits the
correct year 1948 from its options). Honest gap: Islamiat 9 باب 1's
احادیثِ نبوی ﷺ sub-lesson prints **no مشق at all** (it ends with اسماء
الحسنیٰ + سرگرمیاں), so its coverage is authored from the printed text.
Shorts are the books' COMPLETE مشق short sets first (532 of 575), then
authored additions; longs are (a)/(b) pairs from the books' تفصیلی
سوالات (3 pairs per chapter). Chapters have exactly **one exercise
each**, so each carries a single topic ("Exercise N") in
`data/exercises.js`. Both subjects use the generic patterns (SSC 75 for
Grades 9/10, Intermediate 80 for Grades 11/12) and need no smart-syllabus
entry. **Remaining gap:** the Books flow also lists Pakistan Studies for
Grades 9 and 10, but no Pakistan Studies 9/10 textbook is on file, so
those two combinations stay "Coming soon" until the books are sourced.

The authoritative exercise list (`data/exercises.js`) follows the textbooks:
Maths 9–11 from the PECTAA books / MathsGuru structure (Maths 10 Ch 3 really
has 6 exercises — Ex 3.6 is confirmed by the site data and the smart-syllabus
note); Maths 12 from **Sunny's current printing** (Ch 1 = Ex 1.1–1.5,
Ch 2 = Ex 2.1–2.6 — his printing has **no Ex 2.7**, so the older site's 35
Ex 2.7 MCQs are deliberately excluded by the extractor); Statistics 11 has
exactly one exercise per chapter ("Exercise 1"–"Exercise 9"; the bank merges
Ch 7 & 8 into one chapter holding Exercises 7 and 8, split by content);
Statistics 12 was verified page-by-page in the PCTB book — most chapters end
with an "Objective Questions" exercise (Ex 10.3, 11.5, 12.6, 13.7, 14.2, 15.4,
16.2, 17.2), Ch 13 has seven exercises (13.6 tests the difference of two
proportions; some web contents lists miss it), and Ch 15 has four
(15.3 = rank correlation, 15.4 = Objective). The one exercise the MathsGuru
data had no MCQs for — **Maths 12 Ex 8.4** (applications of the bisection,
Regula-Falsi and Newton-Raphson methods) — was written by hand: 24 MCQs with
every numeric answer verified by actually running the iterations.

### Bank file structure (`data/`)

- `bank-<subject>-<class>.js` — MCQs. Sets `window.PG_BANKS['maths-11'] =
  { subject, class, chapters: [{ n, title, mcqs: [{ q, o: [options], a: correctIndex, e: "exercise no e.g. 2.4" }] }] }`.
  The `e` field is the textbook exercise each MCQ belongs to (kept from the
  exercise-wise MathsGuru source); the topic filter and the Smart Syllabus
  filter both use it.
- `bank-<subject>-<class>-sl.js` — short & long questions. Sets
  `window.PG_SL['maths-11'] = { <chapterNumber>: { short: [{ q: "…", e: "2.4" }, …], long: [{ a: "…", b: "…" }] } }`.
  Shorts are exercise-tagged objects (filtered by the same topic ticks as the
  MCQs); longs stay chapter-level. The app merges these into the bank chapters
  at load (keyed by chapter number as a string).
- `exercises.js` — `window.PG_EXERCISES`: the authoritative exercise list per
  chapter (in book order, with display labels for the Statistics "Objective"
  exercises). The topic list shown for a chapter is exactly this list; a bank
  tag that is not in the list never takes part.
- `extract_mcqs.py` (project root) — the script that extracts the MCQs from
  `~/workspace/ts-spaces/maths-website/index.html` (`MCQ_BOOK*`, `STATS*_MCQ_BOOK`).
  It now takes the **complete** exercise-wise sets (no cap) and deliberately
  skips Maths 12 Ex 2.7 (absent from Sunny's current printing — see above).
  Statistics MCQs come out of the site chapter-tagged; their exercise-wise
  split in `bank-stats-*.js` was done by content against the textbooks (for
  Statistics 11, the site tags already are the exercise numbers).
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
  - Short questions are exercise-tagged and are filtered with the MCQs;
    long questions are chapter-level, so they are not filtered; the chapter
    notes disclose the removed material.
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
3. Add the subject to `subjectsFor()` in `index.html` for the relevant classes
   (the setup form's subject list), and map its display name to the bank key in
   `BANK_FOR` (the Books flow) — the subject's badge then flips to "Bank ready"
   automatically wherever it appears in `GRADE_SUBJECTS`.
   No other changes are needed — patterns, generation and printing are generic.

## What remains

- **Hosting** — live at https://faisale1994-hub.github.io/Paper-Generator/
  (repo `faisale1994-hub/Paper-Generator`, `main` + `gh-pages` branches).
- **More subjects** — Islamiat / Pakistan Studies and the
  Grades 1–8 subjects, added subject by subject (bank writing is the
  slow part, as planned).
- **Deeper banks** — the MCQ extraction is now complete (no cap) and every
  exercise has its own questions; next depth step is past-paper questions.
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
- Books flow + BISE Maths 100-mark pattern + Topics update (2026-12-08)
  re-verified in the DOM harness (**80 checks, all passing**):
  - Flow: 12 grade buttons; per-grade subject lists (primary/middle/9–10/11–12
    as in `GRADE_SUBJECTS`); bank badges correct (Mathematics 9–12 and
    Statistics 11–12 "Bank ready", everything else "Coming soon"); a
    no-bank subject opens the coming-soon state naming subject + grade;
    back navigation works; a bank subject opens Paper Setup + Paper Pattern
    with class/subject pre-set.
  - Pattern step (shown before Generate): Maths 11 and Maths 12 display
    20 MCQs = 20, Q.2 any 8 of 12 (16), Q.3 any 8 of 12 (16), Q.4 any 9 of 13
    (18), long any 3 of 5 × 10 (5 + 5) = 30, **Total Marks: 100**, and the
    Total Marks field defaults to 100 (still manually overridable — a
    hand-entered 55 prints as 55). Generated Maths 11/12 papers carry
    "Total Marks: 100", 20 MCQs, 37 short questions (12 + 12 + 13) and
    5 long questions with the (5 + 5) note. Statistics 11 stays at 80
    (long × 8, 4 + 4) and Maths 9 stays at 75 with 15 MCQs.
  - Topics: ticking a chapter opens its exercise topics, all ticked by
    default; unticking Ex 1.2 (Maths 11 Ch 1) shrinks the pool to the
    Ex 1.1 count and a generated paper's MCQs all verify against the
    Ex 1.1 question set; unticking every topic warns instead of generating;
    ticks survive Smart Syllabus / paper-type toggles; in Full Book mode
    topics stay editable and unticking all of a chapter's topics removes
    that chapter from the pool. Composition with Smart Syllabus: a topic
    injected into the notification's removed-exercise list renders
    disabled/marked and stays out of the pool even while ticked.
    Statistics chapters showed their single topic as "Complete chapter"
    (superseded by the exercise-completion update below: Statistics topics
    are now the books' real exercises).
  - Corrected Smart-ON pool figures (recomputed from the bank + notification
    data): Maths 11 = **501** (560 − 40 for Ch 8 removed in full − 19 for
    Ex 11.2 removed in full); Maths 12 = **440** (the removed exercises
    8.4 / 11.3 are not present in the seeded bank, so no MCQs are filtered).
    Earlier drafts of this README quoted 480 / 400 — those were arithmetic
    slips, the app behaviour was and is the computed one above.

- Exercise-completion update (2026-12-08) re-verified in the DOM harness
  (**80 + 1,504 checks, all passing** — `sanity-check.js` +
  `sanity-check-exercises.js` in the project root, run with jsdom):
  - The topic list displayed for **every chapter of every bank equals the
    authoritative exercise list** in `data/exercises.js` (215 exercises);
    every exercise has **MCQs > 0** and **≥ 3 short questions**; no bank tag
    exists outside the list; every chapter's header count equals the sum of
    its topic counts; no "bank coming" placeholder text appears anywhere.
  - Full re-extraction (no 40-per-chapter cap) filled the Maths banks from
    the site data (902 / 946 / 1,255 / 1,510); the only gap, Maths 12
    Ex 8.4, was hand-written (24 MCQs, iteration-verified). Statistics MCQs
    were redistributed exercise-wise by content (Statistics 11's merged
    Ch 7 & 8 split 40 / 38) and thin Statistics 12 exercises were topped up
    to ≥ 20 MCQs each (254 hand-written, answers computed in Python).
  - All 444 original short questions were kept verbatim and re-tagged to
    their exercises; 321 new exercise-tagged shorts were written so every
    exercise has ≥ 3. Un-ticking one topic now shrinks the short pool as
    well as the MCQ pool (spot-checked on Maths 12 Ex 3.1).
  - Smart Syllabus composition: removed exercises (e.g. Maths 12 Ex 8.4 and
    Ex 11.3) stay listed, marked removed and disabled while the toggle is ON,
    with their questions kept in the bank for when it is OFF.

- Physics update (2026-12-09) re-verified in the DOM harness
  (**94 + 1,962 checks, all passing** — the exercises suite now covers all
  10 banks / 254 authoritative exercises): Physics badges read "Bank ready"
  for Grades 9–12; Physics 9 generates a valid SSC paper (Total Marks 75,
  15 MCQs, full-bank pool of 180); Physics 11 generates a valid
  Intermediate paper (Total Marks 80, 20 MCQs); every Physics chapter's
  single topic is its book exercise, with MCQs > 0 and ≥ 3 shorts, and
  chapter header counts equal topic sums. All earlier Maths/Statistics
  checks still pass unchanged.
- Chemistry update (2026-12-09) re-verified in the DOM harness
  (**111 + 2,627 checks, all passing** — the exercises suite now covers all
  14 banks / 308 authoritative exercises): Chemistry badges read
  "Bank ready" for Grades 9–12; Chemistry 9 generates a valid SSC paper
  (Total Marks 75, 15 MCQs, full-bank pool of 260); Chemistry 11 generates
  a valid Intermediate paper (Total Marks 80, 20 MCQs, pool of 336); every
  Chemistry chapter's single topic is its book exercise (Chemistry 10 =
  Units 9–16, Chemistry 12 = Units 17–33), with MCQs ≥ 20 and ≥ 3 shorts
  per chapter, and chapter header counts equal topic sums. All earlier
  Maths/Statistics/Physics checks still pass unchanged.
- Biology update (2026-12-09) re-verified in the DOM harness
  (**128 + 3,173 checks, all passing** — the exercises suite now covers
  all 18 banks / 353 authoritative exercises): Biology badges read
  "Bank ready" for Grades 9–12; Biology 9 generates a valid SSC paper
  (Total Marks 75, 15 MCQs, full-bank pool of 220); Biology 11 generates
  a valid Intermediate paper (Total Marks 80, 20 MCQs, pool of 240);
  every Biology chapter's single topic is its book exercise (Biology 10
  = Chapters 10–18, Biology 12 = Chapters 13–25), with MCQs ≥ 20 and
  ≥ 3 shorts per chapter, and chapter header counts equal topic sums.
  All earlier Maths/Statistics/Physics/Chemistry checks still pass
  unchanged.
- Computer Science update (2026-12-09) re-verified in the DOM harness
  (**145 + 3,608 checks, all passing** — the exercises suite now covers
  all 22 banks / 388 authoritative exercises): Computer Science badges
  read "Bank ready" for Grades 9–12; Computer Science 9 generates a valid
  SSC paper (Total Marks 75, 15 MCQs, full-bank pool of 240); Computer
  Science 11 generates a valid Intermediate paper (Total Marks 80,
  20 MCQs, pool of 190); every Computer Science chapter's single topic is
  its book exercise, with MCQs ≥ 20 and ≥ 3 shorts per chapter, and
  chapter header counts equal topic sums. All earlier
  Maths/Statistics/Physics/Chemistry/Biology checks still pass unchanged.
