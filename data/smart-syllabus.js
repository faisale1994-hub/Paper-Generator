/* Paper Generator — PECTAA Smart Syllabus (ALP) 2027 data.
   Chapter status per class+subject:
     s: "full"    — nothing deleted from this chapter in the Smart Syllabus
     s: "partial" — chapter stays, but topics/exercises were deleted;
                    exOut lists exercises deleted IN FULL (their MCQs are
                    filtered out of the pool when Smart Syllabus is ON);
                    note summarises ALL deletions (topics + selected questions)
                    for the teacher's information.
     s: "out"     — whole chapter/unit deleted in the Smart Syllabus.
   Sources: PECTAA notifications for the BISE Annual Examination 2027
   (session 2026-27), chapter-wise deletion lists as published from the
   official Annex-A of each notification:
     Grade 9 : No. PECTAA/C&C Unit/2026/1238, 06-11-2026
     Grade 10: No. PECTAA/C&C Unit/2026/1257, 14-11-2026 (re-issued No. 2026/1266, 20-11-2026)
     Grade 11: No. PECTAA/C&C Unit/2026/1239, 06-11-2026
     Grade 12: No. PECTAA/C&C Unit/2026/1258, 14-11-2026
   Chapter-wise lists cross-checked at freebooks.pk/smart-syllabus-2027
   (which reproduces the official Annex-A lists) and cti.ac.pk.
   Statistics: the Grade 11 and Grade 12 notifications do NOT include
   Statistics (Grade 11 covers 7 subjects, Grade 12 covers 8 subjects —
   Statistics is in neither), and no chapter-level Statistics smart syllabus
   could be verified from an official/board source, so no exclusions are
   applied to Statistics. */
window.PG_SMART = {
  meta: { name: "PECTAA Smart Syllabus (ALP) 2027", session: "Session 2026-27 — BISE Annual Examination 2027" },

  "maths-9": {
    notif: "PECTAA Notification No. 2026/1238 dated 06-11-2026",
    source: "https://freebooks.pk/smart-syllabus/mathematics-class-9-smart-syllabus-2027/",
    chapters: {
      "1":  { s: "partial", exOut: ["1.3"],  note: "Ex 1.3 removed in full. Also removed: §1.1 introduction, §1.3 real-life applications (temperature conversion, profit & loss), Review Ex 1 Q3, Q8–10." },
      "2":  { s: "partial", exOut: ["2.4"],  note: "Ex 2.4 removed in full. Also removed: §2.4 laws of logarithm (Examples 12–15), Review Ex 2 Q1(iv, ix, x), Q6(ii, iii), Q7–10." },
      "3":  { s: "partial", exOut: ["3.3"],  note: "Ex 3.3 removed in full. Also removed: §3.3 binary relations and functions topics, chapter introduction, Ex 3.2 Q9, Q11–13, Review Ex 3 Q1(vii–x), Q10–16." },
      "4":  { s: "partial", exOut: ["4.4"],  note: "Ex 4.4 removed in full. Also removed: §4.4 square root of an algebraic expression and real-world problems, Review Ex 4 Q1(vi), Q4, Q5." },
      "5":  { s: "partial", exOut: ["5.2"],  note: "Ex 5.2 removed in full. Also removed: §5.3 feasible solution and maximum/minimum values, Review Ex 5 Q1(vii, ix, x), Q3–5." },
      "6":  { s: "partial", exOut: ["6.6"],  note: "Ex 6.6 removed in full. Also removed: §6.6 angle of elevation and depression, Ex 6.3 Q10–12, selected questions of Ex 6.4, 6.5 and Review Ex 6." },
      "7":  { s: "partial", exOut: ["7.3"],  note: "Ex 7.3 removed in full. Also removed: §7.3 real-life applications, Ex 7.1 Q6, 9, 10, selected questions of Ex 7.2, Review Ex 7 Q4–10." },
      "8":  { s: "out",     exOut: [],       note: "Whole unit (Logic) removed completely in the Smart Syllabus." },
      "9":  { s: "partial", exOut: ["9.4"],  note: "Ex 9.4 removed in full. Also removed: §9.4 geometrical properties of polygons, Ex 9.1 Q8, 9, Ex 9.2 Q5, 8, selected questions of Review Ex 9." },
      "10": { s: "partial", exOut: ["10.2"], note: "Ex 10.2 removed in full. Also removed: §10.2 exponential growth/decay graphs, gradients of curves and real-life applications of graphs, Review Ex 10 Q3, Q5–7." },
      "11": { s: "partial", exOut: ["11.2"], note: "Ex 11.2 removed in full. Also removed: §11.5.2 intersection of loci, §11.6 real-life applications, Review Ex 11 Q1(x), Q2–8." },
      "12": { s: "partial", exOut: [],       note: "No full exercise removed. Removed: §12.2.4 weighted mean, Ex 12.1 Q8, Ex 12.2 Q11(ii) and Q13–20, Review Ex 12 Q7, Q12." },
      "13": { s: "partial", exOut: [],       note: "No full exercise removed. Removed: §13.6–13.7 expected frequency and its real-life applications, Ex 13.2 Q5–8, selected questions of Review Ex 13." }
    }
  },

  "maths-10": {
    notif: "PECTAA Notification No. 2026/1257 dated 14-11-2026 (re-issued No. 2026/1266, 20-11-2026)",
    source: "https://freebooks.pk/smart-syllabus/mathematics-class-10-smart-syllabus-2027/",
    chapters: {
      "1":  { s: "partial", exOut: [],              note: "No full exercise removed. Removed topics: §1.3.3 properties of complex conjugate, §1.4.1 properties of modulus, §1.6 simultaneous linear equations with complex coefficients; Ex 1.3 Q2–4, Ex 1.4 Q2, Review Ex 1 Q5, Q8." },
      "2":  { s: "partial", exOut: ["2.5", "2.7"],  note: "Ex 2.5 and Ex 2.7 removed in full. Also removed: §2.5 quadratic inequalities, §2.7 real-world applications, Ex 2.1 Q5, Ex 2.2 Q3, Ex 2.3 Q4, Q8, Q9." },
      "3":  { s: "partial", exOut: [],              note: "No full exercise removed. Removed topics: §3.4.2–3.4.3 multiplication laws, §3.7 applications of matrices, §3.8; selected questions of Ex 3.4, 3.5, 3.6 and Review Ex 3." },
      "4":  { s: "partial", exOut: ["4.3"],         note: "Ex 4.3 removed in full. Also removed: §4.5–4.6 real-life problems involving functions, Review Ex 4 Q9–11." },
      "5":  { s: "partial", exOut: ["5.5"],         note: "Ex 5.5 removed in full. Also removed: §5.3 types (ii)–(iv), §5.4 real-world problems, Ex 5.4 Q1(iv–xii), selected questions of Review Ex 5." },
      "6":  { s: "partial", exOut: ["6.3"],         note: "Ex 6.3 removed in full. Also removed: §6.6 translation by a vector, §6.7 geometric problems involving vectors, Review Ex 6 Q1(vii), Q6–10." },
      "7":  { s: "partial", exOut: ["7.4"],         note: "Ex 7.4 removed in full. Also removed: §7.3 simple trigonometric problems in 3-D (Ex 7.3 Q1–5), §7.5 three-figure bearing, selected questions of Review Ex 7." },
      "8":  { s: "partial", exOut: ["8.2"],         note: "Ex 8.2 removed in full. Also removed: §8.1.6–8.1.9 theorems on congruent arcs, chords and central angles, Review Ex 8 Q4–8." },
      "9":  { s: "partial", exOut: [],              note: "No full exercise removed. Removed: Ex 9.1 Q4, 5, 9, 10, Ex 9.2 Q4–7, Review Ex 9 Q4–7." },
      "10": { s: "partial", exOut: [],              note: "No full exercise removed. Removed: §10.1.4 completing a circle from an arc, Ex 10.1 Q4, 7, Ex 10.2 Q1–4, Review Ex 10 Q5, 6." },
      "11": { s: "partial", exOut: [],              note: "No full exercise removed. Removed: §11.1.1–11.1.2 cumulative frequency polygon (ogive), variance/standard deviation for grouped data (part), selected questions of Ex 11.1, 11.2 and Review Ex 11." },
      "12": { s: "partial", exOut: ["12.3"],        note: "Ex 12.3 removed in full. Also removed: §12.3 multiplication law, independent/dependent events and conditional probability, §12.2(i) addition law (part), selected questions of Ex 12.2 and Review Ex 12." }
    }
  },

  "maths-11": {
    notif: "PECTAA Notification No. 2026/1239 dated 06-11-2026",
    source: "https://freebooks.pk/smart-syllabus/mathematics-class-11-smart-syllabus-2027/",
    chapters: {
      "1":  { s: "partial", exOut: [],              note: "Removed topics: §1.4.1 polar form of a complex number and operations in polar form, §1.5 complex numbers in the real world; Ex 1.5 Q2–22." },
      "2":  { s: "partial", exOut: [],              note: "Removed: §2.5 real-life applications; Ex 2.2 Q4, Q5." },
      "3":  { s: "partial", exOut: [],              note: "Removed: §3.5 real-world problems of quadratic equations and inequalities; Ex 3.2 Q2–7." },
      "4":  { s: "partial", exOut: [],              note: "Removed topics: §4.6 elementary row operations, §4.7 echelon and reduced echelon form, §4.8–4.9 linear systems, §4.10 applications of matrices; Ex 4.3 Q1, 2, 5–11." },
      "5":  { s: "full",    exOut: [],              note: "Nothing deleted — the complete unit is in the Smart Syllabus." },
      "6":  { s: "partial", exOut: ["6.8", "6.11"], note: "Ex 6.8 and Ex 6.11 removed in full. Also removed: §6.8 arithmetico-geometric progression, §6.11 real-life problems, selected questions of Ex 6.2–6.7 and 6.9." },
      "7":  { s: "partial", exOut: [],              note: "No full exercise removed. Removed: Ex 7.2 Q6, 9, 11, Ex 7.3 Q9–11, Ex 7.4 Q4–6, 17, 18." },
      "8":  { s: "out",     exOut: [],              note: "Whole unit (Mathematical Induction and Binomial Theorem) removed completely in the Smart Syllabus." },
      "9":  { s: "full",    exOut: [],              note: "Nothing deleted — the complete unit is in the Smart Syllabus." },
      "10": { s: "partial", exOut: [],              note: "Removed: §10.6 triple-angle identities; Ex 10.3 Q2(viii, ix, x, xii) and Q5, Ex 10.4 Q6–10." },
      "11": { s: "partial", exOut: ["11.2"],        note: "Ex 11.2 removed in full. Also removed: §11.4.1–11.4.4 graphs of trigonometric functions (y = sin x, cos x, tan x)." },
      "12": { s: "partial", exOut: ["12.3"],        note: "Ex 12.3 removed in full. Also removed: §12.4 transcendental functions in real-world limit and continuity problems." },
      "13": { s: "partial", exOut: ["13.3"],        note: "Ex 13.3 removed in full. Also removed: §13.7 applications of differentiation." },
      "14": { s: "partial", exOut: ["14.4"],        note: "Ex 14.4 removed in full. Also removed: §14.4 scalar triple product; Ex 14.1 Q9, 10, Ex 14.2 Q7, 8, 12." }
    }
  },

  "maths-12": {
    notif: "PECTAA Notification No. 2026/1258 dated 14-11-2026",
    source: "https://freebooks.pk/smart-syllabus/mathematics-class-12-smart-syllabus-2027/",
    chapters: {
      "1":  { s: "partial", exOut: [],       note: "Removed topics: §1.5.2 graphs of hyperbolic functions, §1.6.1 graphical behaviour of logarithmic functions, §1.11 real-life applications, horizontal asymptote of exponential functions; selected questions of Ex 1.1–1.5." },
      "2":  { s: "partial", exOut: [],       note: "No full exercise removed — selected questions removed from Ex 2.3–2.7." },
      "3":  { s: "partial", exOut: [],       note: "No full exercise removed — selected examples and questions removed from Ex 3.1–3.7 (including some integration-by-parts and definite-integral examples)." },
      "4":  { s: "partial", exOut: [],       note: "Removed: §4.5 real-life applications of first-order differential equations; Ex 4.1 Q1(v), Q2–6, Ex 4.3 Q5–10." },
      "5":  { s: "partial", exOut: [],       note: "No full exercise removed — selected questions removed from Ex 5.1–5.3." },
      "6":  { s: "partial", exOut: [],       note: "No full exercise removed — selected examples and questions removed from Ex 6.1–6.6." },
      "7":  { s: "partial", exOut: [],       note: "Only Ex 7 Q1–5 removed; the rest of the unit stays in the Smart Syllabus." },
      "8":  { s: "partial", exOut: ["8.4"],  note: "Ex 8.4 removed in full. Also removed: selected questions of Ex 8.2 and Ex 8.3." },
      "9":  { s: "partial", exOut: [],       note: "Removed: §9.1 graphs of inverse trigonometric functions (Figures 9.1–9.15); Ex 9.2 Q11–13, 17, 18, 20, 21." },
      "10": { s: "partial", exOut: [],       note: "No full exercise removed. Removed: Ex 10.1 Q14, Q19–24, Ex 10.2 Q1–5." },
      "11": { s: "partial", exOut: ["11.3"], note: "Ex 11.3 removed in full; the rest of the unit stays in the Smart Syllabus." }
    }
  },

  "stats-11": {
    status: "none",
    note: "Statistics is NOT included in the PECTAA Grade 11 Smart Syllabus notification (No. 2026/1239 covers Urdu, English, Mathematics, Physics, Chemistry, Biology and Computer Science & Entrepreneurship only), and no chapter-level Statistics smart syllabus could be verified from an official/board source. The full book applies — no exclusions are applied.",
    chapters: {}
  },

  "stats-12": {
    status: "none",
    note: "Statistics is NOT included in the PECTAA Grade 12 Smart Syllabus notification (No. 2026/1258 covers English, Urdu, Pakistan Studies, Physics, Biology, Mathematics, Computer Science & Entrepreneurship and Chemistry only), and no chapter-level Statistics smart syllabus could be verified from an official/board source. The full book applies — no exclusions are applied.",
    chapters: {}
  }
};
