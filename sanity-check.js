/* DOM harness for the Paper Generator — Books flow, BISE Maths 11/12 100-mark
   pattern, chapter + topic (exercise) selection, Smart Syllabus composition. */
const fs = require("fs");
const { JSDOM } = require("jsdom");

const HTML = fs.readFileSync(require("path").join(__dirname, "index.html"), "utf8");
let pass = 0, fail = 0;
function ok(cond, name) {
  if (cond) { pass++; console.log("  PASS  " + name); }
  else { fail++; console.log("  FAIL  " + name); }
}
function eq(a, b, name) { ok(a === b, name + "  [got: " + JSON.stringify(a) + ", want: " + JSON.stringify(b) + "]"); }

const dom = new JSDOM(HTML, {
  url: "file://" + require("path").join(__dirname, "index.html"),
  runScripts: "dangerously",
  resources: "usable",
  pretendToBeVisual: true,
  beforeParse(window) {
    const store = {};
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      value: {
        getItem: k => (k in store ? store[k] : null),
        setItem: (k, v) => { store[k] = String(v); },
        removeItem: k => { delete store[k]; }
      }
    });
    window.HTMLElement.prototype.scrollIntoView = function () {};
  }
});
const win = dom.window;
const doc = win.document;
const $ = id => doc.getElementById(id);
const vis = id => $(id).style.display !== "none";
const availMcqs = () => {
  const m = /Available in selected chapters & topics: (\d+) MCQs/.exec($("patternBox").textContent);
  return m ? +m[1] : null;
};
function subjBtn(name) {
  return [...doc.querySelectorAll("#subjGrid .subj-btn")].find(b => b.textContent.indexOf(name) === 0);
}
function gradeBtn(g) {
  return [...doc.querySelectorAll("#gradeGrid .grade-btn")].find(b => b.textContent === "Grade " + g);
}
function smartFilteredMcqs(bankKeyName, ch) {
  const info = win.PG_SMART[bankKeyName];
  let mcqs = ch.mcqs;
  if (info && info.status !== "none") {
    const e = (info.chapters || {})[String(ch.n)];
    if (e && e.s === "out") return [];
    if (e && e.exOut) mcqs = mcqs.filter(m => e.exOut.indexOf(m.e) < 0);
  }
  return mcqs;
}
function paperEl() { return $("paperArea").querySelector(".paper"); }
function sectionSubTexts(h3text) {
  // collect .sub texts of the section whose h3 contains h3text.
  // Questions now live inside the section's bordered tables (Lakes format),
  // so walk h3/.sub descendants in document order instead of direct children.
  const els = [...paperEl().querySelectorAll("h3, .sub")];
  let inSec = false, out = [];
  for (const el of els) {
    if (el.tagName === "H3") { inSec = el.textContent.indexOf(h3text) >= 0; continue; }
    if (inSec) out.push(el.textContent.replace(/^\([ivx]+\)\s*/, "").replace(/^\([ab]\)\s*/, ""));
  }
  return out;
}

win.addEventListener("load", () => setTimeout(run, 300));

function run() {
  try { runAll(); }
  catch (e) { fail++; console.log("  EXCEPTION: " + (e && e.stack || e)); }
  console.log("\n==== " + pass + " passed, " + fail + " failed ====");
  process.exit(fail ? 1 : 0);
}

function runAll() {
  /* ================= Books flow ================= */
  console.log("— Books flow —");
  eq(doc.querySelectorAll("#gradeGrid .grade-btn").length, 12, "grade grid has 12 grade buttons");
  ok(vis("booksCard") && !vis("subjectsCard") && !vis("setupCard") && !vis("patternCard") && !vis("soonCard"),
    "initially only the Books card is visible");

  gradeBtn(5).click();
  ok(vis("subjectsCard"), "Grade 5 shows the subjects card");
  eq([...doc.querySelectorAll("#subjGrid .subj-btn")].map(b => b.textContent.replace(/Coming soon|Bank ready/g, "").trim()).join("|"),
    "Urdu|English|Mathematics|General Science|Islamiat|Social Studies|Computer", "Grade 5 subject list (primary)");
  ok(subjBtn("Mathematics").querySelector(".badge").textContent === "Bank ready", "Grade 5 Mathematics badge: Bank ready");
  ok(subjBtn("Computer").querySelector(".badge").textContent === "Coming soon", "Grade 5 Computer badge: Coming soon (no textbook on file)");

  subjBtn("Computer").click();
  ok(vis("soonCard") && !vis("setupCard"), "Grade 5 Computer → coming-soon state, no setup form");
  ok($("soonText").textContent.indexOf("Computer") >= 0 && $("soonText").textContent.indexOf("Grade 5") >= 0,
    "coming-soon text names the subject and grade");
  $("backSubjectsBtn").click();
  ok(vis("subjectsCard") && !vis("soonCard"), "Back to Subjects returns to the subject list");

  gradeBtn(1).click();
  eq(doc.querySelectorAll("#subjGrid .subj-btn").length, 5, "Grade 1 subject list (5 primary subjects)");
  gradeBtn(3).click();
  ok(!!subjBtn("Computer"), "Grade 3 includes Computer");
  gradeBtn(6).click();
  ok(!!subjBtn("Computer Science") && !!subjBtn("Social Studies"), "Grade 6 (middle) includes Computer Science & Social Studies");

  gradeBtn(9).click();
  eq(doc.querySelectorAll("#subjGrid .subj-btn").length, 9, "Grade 9 subject list (9 subjects)");
  ok(subjBtn("Mathematics").querySelector(".badge").textContent === "Bank ready", "Grade 9 Mathematics badge: Bank ready");
  ok(subjBtn("Physics").querySelector(".badge").textContent === "Bank ready", "Grade 9 Physics badge: Bank ready");
  subjBtn("Physics").click();
  ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 9 Physics opens setup + pattern steps");
  eq($("subjSel").value, "physics", "subject select set to physics by the flow");
  $("changeFlowBtn").click();
  gradeBtn(9).click();

  gradeBtn(11).click();
  ok(!!subjBtn("Statistics") && subjBtn("Statistics").querySelector(".badge").textContent === "Bank ready", "Grade 11 Statistics present, Bank ready");
  ok(!!subjBtn("Islamiat") && !subjBtn("Pakistan Studies"), "Grade 11 has Islamiat (not Pakistan Studies)");
  gradeBtn(12).click();
  ok(!!subjBtn("Pakistan Studies") && !!subjBtn("Islamiat") && !!subjBtn("Tarjuma-tul-Qur'an"), "Grade 12 has Pakistan Studies, Islamiat and Tarjuma-tul-Qur'an (Islamiat/Tarjuma added 2026-12-14)");

  /* ================= Maths 11: pattern step ================= */
  console.log("— Maths 11 pattern (BISE 100 marks) —");
  gradeBtn(11).click();
  subjBtn("Mathematics").click();
  ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Maths 11 opens setup + pattern steps");
  eq($("classSel").value, "11", "class select set to 11 by the flow");
  eq($("subjSel").value, "maths", "subject select set to maths by the flow");
  ok($("patternTitle").textContent.indexOf("Mathematics") >= 0 && $("patternTitle").textContent.indexOf("Class 11") >= 0,
    "pattern step heading names subject + class");
  const pb = $("patternBox").textContent;
  ok(pb.indexOf("Total Marks: 100") >= 0, "Maths 11 pattern box: Total Marks 100");
  eq($("marksInp").value, "100", "Total Marks field defaults to 100 (overridable)");
  ok(/20<\/b> MCQs|20 MCQs/.test(pb) && pb.indexOf("= 20") >= 0 || pb.indexOf("MCQs × 1 = ") >= 0, "pattern box shows 20 MCQs × 1");
  ok(pb.indexOf("Q.2 — attempt any 8 of 12 (16 marks)") >= 0, "pattern box: Q.2 any 8 of 12 = 16");
  ok(pb.indexOf("Q.3 — attempt any 8 of 12 (16 marks)") >= 0, "pattern box: Q.3 any 8 of 12 = 16");
  ok(pb.indexOf("Q.4 — attempt any 9 of 13 (18 marks)") >= 0, "pattern box: Q.4 any 9 of 13 = 18");
  ok(pb.indexOf("× 10 marks (5 + 5 parts) = 30") >= 0, "pattern box: long any 3 of 5 × 10 (5+5) = 30");
  const bank11All = win.PG_BANKS["maths-11"];
  const pool11Smart = bank11All.chapters.reduce((s, c) => s + smartFilteredMcqs("maths-11", c).length, 0);
  eq(availMcqs(), pool11Smart, "Maths 11 Smart-ON available MCQ pool matches independent computation (" + pool11Smart + ")");

  /* ================= Maths 11: generated paper ================= */
  console.log("— Maths 11 generated paper —");
  $("genBtn").click();
  ok(vis("paperArea") || $("paperArea").style.display === "block", "paper area shown after Generate");
  const paper = paperEl();
  ok(paper.innerHTML.indexOf("Total Marks: 100") >= 0, "paper header shows Total Marks: 100");
  ok(paper.innerHTML.indexOf("LIC") >= 0 && paper.innerHTML.indexOf("Roll No:") >= 0, "Lakes header (LIC circle + Roll No) intact");
  ok(paper.textContent.indexOf("1st Year") >= 0, "paper class label is 1st Year");
  ok(paper.textContent.indexOf("سوال نمبر 1") >= 0, "Urdu Q.1 line present");
  eq(paper.querySelectorAll(".opts").length, 20, "paper has 20 MCQs");
  const shortTexts = sectionSubTexts("SECTION B");
  eq(shortTexts.length, 37, "paper Section B holds 12 + 12 + 13 = 37 short questions");
  ok(paper.textContent.indexOf("Attempt any 8 questions out of 12") >= 0, "paper Q.2/Q.3 note: any 8 of 12");
  ok(paper.textContent.indexOf("Attempt any 9 questions out of 13") >= 0, "paper Q.4 note: any 9 of 13");
  const longNote = [...paper.querySelectorAll(".secnote")].map(e => e.textContent).join(" ");
  ok(longNote.indexOf("(5 + 5)") >= 0, "paper Section C note shows (5 + 5) split");
  eq(sectionSubTexts("SECTION C").length, 10, "paper Section C holds 5 long questions × (a)/(b)");
  ok(paper.textContent.indexOf("Smart Syllabus (ALP) 2027") >= 0, "paper states Smart Syllabus (ALP) 2027");

  /* ================= Arranged short sections (contiguous blocks) ================= */
  console.log("— Arranged short-question sections (Maths 11) —");
  {
    // Short texts are unique per chapter in the bank, so a printed short maps
    // back to exactly one chapter.
    const chOfText = {};
    bank11All.chapters.forEach(c => ((win.PG_SL["maths-11"] || {})[String(c.n)] || { short: [] }).short.forEach(s => { chOfText[String(s.q).trim()] = c.n; }));
    // Selected chapters under Full Book + Smart ON (whole-chapter exclusions only).
    const smart11 = win.PG_SMART["maths-11"];
    const selChs = bank11All.chapters.filter(c => {
      const e = (smart11.chapters || {})[String(c.n)];
      return !(e && e.s === "out");
    });
    eq(selChs.length, 13, "arranged: Maths 11 Smart-ON selects 13 chapters (Ch 8 out)");
    // Independent block computation: contiguous blocks weighted 12:12:13
    // (largest remainder) over the 13 selected chapters.
    const specsA = [12, 12, 13], WA = 37;
    const rawA = specsA.map(e => selChs.length * e / WA);
    const sizesA = rawA.map(r => Math.floor(r));
    let remA = selChs.length - sizesA.reduce((s, b) => s + b, 0);
    rawA.map((r, i) => [r - sizesA[i], i]).sort((a, b) => b[0] - a[0]).forEach(pair => { if (remA > 0) { sizesA[pair[1]]++; remA--; } });
    eq(JSON.stringify(sizesA), JSON.stringify([4, 4, 5]), "arranged: block sizes are 4/4/5 chapters for 13 chapters at 12:12:13");
    const blocksA = [];
    { let at = 0; sizesA.forEach(sz => { blocksA.push(selChs.slice(at, at + sz).map(c => c.n)); at += sz; }); }
    // Eligible short pool of a chapter under Smart ON (exercise exclusions),
    // computed independently of the page (mirrors the MCQ smart filter).
    const smartShortCount = c => {
      const e = (smart11.chapters || {})[String(c.n)];
      const sl = (win.PG_SL["maths-11"] || {})[String(c.n)] || { short: [] };
      return sl.short.filter(s => !(e && e.exOut && e.exOut.indexOf(s.e) >= 0)).length;
    };
    // Group tables of Section B in order (Q.2, Q.3, Q.4) and their chapters.
    const bTables = [...paperEl().querySelectorAll("table.subjtab")];
    eq(bTables.length, 3, "arranged: Section B has 3 group tables");
    const groupChs = bTables.map(t => [...t.querySelectorAll(".sq-en")].map(td => chOfText[td.textContent.trim()]));
    ok(groupChs.every(arr => arr.every(n => typeof n === "number")), "arranged: every printed short maps back to a bank chapter");
    // (c) group sizes and attempt counts still match the pattern specs.
    eq(JSON.stringify(bTables.map(t => t.querySelectorAll("tr.shortq").length)), JSON.stringify([12, 12, 13]),
      "arranged: group sizes still 12/12/13");
    ok(bTables[0].textContent.indexOf("any 8") >= 0 && bTables[1].textContent.indexOf("any 8") >= 0 && bTables[2].textContent.indexOf("any 9") >= 0,
      "arranged: attempt counts still 8/8/9");
    // (a) each group draws only from its own contiguous block — valid without
    // top-up because every block's own eligible pool far exceeds its spec.
    blocksA.forEach((blk, gi) => {
      const pool = selChs.filter(c => blk.indexOf(c.n) >= 0).reduce((s, c) => s + smartShortCount(c), 0);
      ok(pool >= specsA[gi], "arranged: block " + (gi + 1) + " pool (" + pool + ") fills Q." + (gi + 2) + " alone, no top-up");
      ok(groupChs[gi].every(n => blk.indexOf(n) >= 0),
        "arranged: every Q." + (gi + 2) + " question comes from its block (Ch " + blk.join(", ") + ")");
    });
    // (b) within a group, questions run in non-decreasing chapter order.
    groupChs.forEach((arr, gi) => {
      ok(arr.every((n, i) => i === 0 || arr[i - 1] <= n),
        "arranged: Q." + (gi + 2) + " questions are in chapter order (" + arr.join(",") + ")");
    });
  }

  /* ================= Topics (exercises) ================= */
  console.log("— Topic (exercise) selection —");
  const bank11 = win.PG_BANKS["maths-11"];
  const ch1 = bank11.chapters[0], ch2 = bank11.chapters[1];
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let cards = doc.querySelectorAll("#chapList .chap");
  eq(cards.length, 14, "chapter-wise: 14 chapter cards for Maths 11");
  ok(!cards[0].querySelector("input[data-topic]"), "unticked chapter shows no topics");
  const ch1box = cards[0].querySelector("input[data-ch]");
  ch1box.click();
  cards = doc.querySelectorAll("#chapList .chap");
  const topicBoxes = cards[0].querySelectorAll("input[data-topic]");
  eq(topicBoxes.length, 5, "ticked Ch 1 opens all 5 topics (Ex 1.1–1.5, authoritative list)");
  ok([...topicBoxes].every(b => b.checked), "topics default to all ticked");
  ok(cards[0].textContent.indexOf("Ex 1.1") >= 0 && cards[0].textContent.indexOf("Ex 1.5") >= 0, "topics labelled Ex 1.1 … Ex 1.5");
  const ch1Smart = smartFilteredMcqs("maths-11", ch1).length;
  eq(availMcqs(), ch1Smart, "chapter-wise Ch 1 only: available pool = smart-filtered Ch 1 MCQs (" + ch1Smart + ")");

  const ex11 = ch1.mcqs.filter(m => m.e === "1.1");
  const ex11Smart = smartFilteredMcqs("maths-11", ch1).filter(m => m.e === "1.1").length;
  [...cards[0].querySelectorAll('input[data-topic]')].forEach(b => { if (b.checked && b.getAttribute("data-topic") !== "1.1") b.click(); });
  eq(availMcqs(), ex11Smart, "unticking every topic except Ex 1.1 shrinks the pool to Ex 1.1 only (" + ex11Smart + ")");
  ok($("chapCnt0").textContent.indexOf(ex11Smart + " MCQs") === 0, "chapter card count updates after topic untick");

  $("genBtn").click();
  const mcqTexts = sectionSubTexts("SECTION A");
  eq(mcqTexts.length, Math.min(20, ex11Smart), "topic-filtered paper draws " + Math.min(20, ex11Smart) + " MCQs");
  const ex11Set = new Set(ex11.map(m => m.q));
  ok(mcqTexts.every(t => ex11Set.has(t)), "every MCQ in the paper belongs to Ex 1.1 (exact topic filter)");

  cards = doc.querySelectorAll("#chapList .chap");
  cards[0].querySelector('input[data-topic="1.1"]').click();
  $("genBtn").click();
  ok($("warnBox").style.display === "block" && $("warnBox").textContent.indexOf("topic") >= 0,
    "all topics unticked → warning, no paper generated");
  cards = doc.querySelectorAll("#chapList .chap");
  cards[0].querySelector('input[data-topic="1.1"]').click(); // re-tick 1.1 (1.2 stays off)

  /* state survives Smart Syllabus toggles */
  $("smartChk").click(); // OFF
  eq(availMcqs(), ex11.length, "Smart OFF: pool = full Ex 1.1 count (" + ex11.length + "), topic tick preserved");
  cards = doc.querySelectorAll("#chapList .chap");
  ok(cards[0].querySelector("input[data-ch]").checked, "chapter tick survives Smart toggle");
  ok(cards[0].querySelector('input[data-topic="1.1"]').checked && !cards[0].querySelector('input[data-topic="1.2"]').checked,
    "topic ticks survive Smart toggle");
  $("smartChk").click(); // ON again
  eq(availMcqs(), ex11Smart, "Smart ON again: pool back to smart-filtered Ex 1.1");

  /* Smart Syllabus removes a topic: it stays unavailable even if ticked */
  cards = doc.querySelectorAll("#chapList .chap");
  [...cards[0].querySelectorAll('input[data-topic]')].forEach(b => { if (!b.checked && !b.disabled) b.click(); }); // re-tick all topics
  eq(availMcqs(), ch1Smart, "all topics re-ticked: pool back to full smart-filtered Ch 1");
  const ex12SmartPre = smartFilteredMcqs("maths-11", ch1).filter(m => m.e === "1.2").length;
  const smEntry = win.PG_SMART["maths-11"].chapters["1"] || (win.PG_SMART["maths-11"].chapters["1"] = { s: "partial", exOut: [] });
  const hadExOut = smEntry.exOut.slice();
  if (smEntry.exOut.indexOf("1.2") < 0) smEntry.exOut.push("1.2");
  if (smEntry.s === "full") smEntry.s = "partial";
  $("smartChk").click(); $("smartChk").click(); // refresh with smart ON
  cards = doc.querySelectorAll("#chapList .chap");
  const removedBox = cards[0].querySelector('input[data-topic="1.2"]');
  ok(removedBox.disabled && removedBox.closest("label").className.indexOf("removed") >= 0,
    "Smart-removed topic (Ex 1.2) renders disabled/marked removed");
  eq(availMcqs(), ch1Smart - ex12SmartPre, "Smart-removed topic (Ex 1.2 = " + ex12SmartPre + ") stays out of the pool even though it was ticked");
  smEntry.exOut = hadExOut; // restore
  $("smartChk").click(); $("smartChk").click();
  eq(availMcqs(), ch1Smart, "after restoring smart data, pool is the full smart-filtered Ch 1 again");

  /* Full-book mode: topics still selectable */
  doc.querySelector('input[name=ptype][value=full]').click();
  cards = doc.querySelectorAll("#chapList .chap");
  ok(!!cards[1].querySelector("input[data-topic]"), "Full Book mode: topics are shown/editable");
  const ch2Smart = smartFilteredMcqs("maths-11", ch2).length;
  [...cards[1].querySelectorAll("input[data-topic]")].forEach(b => { if (b.checked) b.click(); });
  eq(availMcqs(), pool11Smart - ch2Smart, "Full Book: unticking all Ch 2 topics removes Ch 2 from the pool");
  [...doc.querySelectorAll("#chapList .chap")[1].querySelectorAll("input[data-topic]")].forEach(b => { if (!b.checked) b.click(); });
  eq(availMcqs(), pool11Smart, "Full Book: re-ticking Ch 2 topics restores the pool");

  /* ================= Maths 12 ================= */
  console.log("— Maths 12 pattern —");
  gradeBtn(12).click();
  subjBtn("Mathematics").click();
  ok($("patternBox").textContent.indexOf("Total Marks: 100") >= 0, "Maths 12 pattern box: Total Marks 100");
  eq($("marksInp").value, "100", "Maths 12 Total Marks field defaults to 100");
  const pool12Smart = win.PG_BANKS["maths-12"].chapters.reduce((s, c) => s + smartFilteredMcqs("maths-12", c).length, 0);
  eq(availMcqs(), pool12Smart, "Maths 12 Smart-ON available pool matches independent computation (" + pool12Smart + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 100") >= 0, "Maths 12 paper header: Total Marks 100");
  eq(paperEl().querySelectorAll(".opts").length, 20, "Maths 12 paper has 20 MCQs");
  ok(paperEl().textContent.indexOf("2nd Year") >= 0, "Maths 12 paper class label is 2nd Year");

  /* ================= Statistics 11 (unchanged 80) ================= */
  console.log("— Statistics 11 (unchanged) —");
  gradeBtn(11).click();
  subjBtn("Statistics").click();
  ok($("patternBox").textContent.indexOf("Total Marks: 80") >= 0, "Stats 11 pattern stays Total Marks 80");
  ok($("patternBox").textContent.indexOf("× 8 marks (4 + 4 parts) = 24") >= 0, "Stats 11 long section stays 8 marks (4 + 4)");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 80") >= 0, "Stats 11 paper header: Total Marks 80");
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let scards = doc.querySelectorAll("#chapList .chap");
  scards[0].querySelector("input[data-ch]").click();
  scards = doc.querySelectorAll("#chapList .chap");
  const stopics = scards[0].querySelectorAll("input[data-topic]");
  eq(stopics.length, 1, "Stats 11 Ch 1 has a single topic entry (the book has one exercise per chapter)");
  ok(scards[0].textContent.indexOf("Exercise 1") >= 0, "Stats 11 Ch 1 topic is its real single exercise, labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();

  /* ================= Maths 9 (unchanged 75) ================= */
  console.log("— Maths 9 (unchanged) —");
  gradeBtn(9).click();
  subjBtn("Mathematics").click();
  ok($("patternBox").textContent.indexOf("Total Marks: 75") >= 0, "Maths 9 pattern stays Total Marks 75");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 75") >= 0, "Maths 9 paper header: Total Marks 75");
  eq(paperEl().querySelectorAll(".opts").length, 15, "Maths 9 paper has 15 MCQs");

  /* ================= Physics 9 & 11 (new banks) ================= */
  console.log("— Physics 9 (SSC 75) & Physics 11 (Intermediate 80) —");
  gradeBtn(9).click();
  subjBtn("Physics").click();
  ok($("patternBox").textContent.indexOf("Total Marks: 75") >= 0, "Physics 9 pattern: Total Marks 75");
  const poolP9 = win.PG_BANKS["physics-9"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolP9, "Physics 9 available pool = full bank (" + poolP9 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 75") >= 0, "Physics 9 paper header: Total Marks 75");
  eq(paperEl().querySelectorAll(".opts").length, 15, "Physics 9 paper has 15 MCQs");
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let pcards = doc.querySelectorAll("#chapList .chap");
  eq(pcards.length, win.PG_BANKS["physics-9"].chapters.length, "Physics 9 chapter-wise: one card per chapter");
  pcards[0].querySelector("input[data-ch]").click();
  pcards = doc.querySelectorAll("#chapList .chap");
  const ptopics = pcards[0].querySelectorAll("input[data-topic]");
  eq(ptopics.length, 1, "Physics 9 Ch 1 has a single topic (the book has one exercise per chapter)");
  ok(pcards[0].textContent.indexOf("Exercise 1") >= 0, "Physics 9 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();

  gradeBtn(11).click();
  ok(subjBtn("Physics").querySelector(".badge").textContent === "Bank ready", "Grade 11 Physics badge: Bank ready");
  subjBtn("Physics").click();
  ok($("patternBox").textContent.indexOf("Total Marks: 80") >= 0, "Physics 11 pattern: Total Marks 80 (generic Intermediate)");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 80") >= 0, "Physics 11 paper header: Total Marks 80");
  eq(paperEl().querySelectorAll(".opts").length, 20, "Physics 11 paper has 20 MCQs");

  gradeBtn(12).click();
  ok(subjBtn("Physics").querySelector(".badge").textContent === "Bank ready", "Grade 12 Physics badge: Bank ready");
  gradeBtn(10).click();
  ok(subjBtn("Physics").querySelector(".badge").textContent === "Bank ready", "Grade 10 Physics badge: Bank ready");

  /* ================= Chemistry 9–12 (new banks) ================= */
  console.log("— Chemistry 9 (SSC 75) & Chemistry 11 (Intermediate 80) —");
  gradeBtn(9).click();
  ok(subjBtn("Chemistry").querySelector(".badge").textContent === "Bank ready", "Grade 9 Chemistry badge: Bank ready");
  subjBtn("Chemistry").click();
  ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 9 Chemistry opens setup + pattern steps");
  eq($("subjSel").value, "chemistry", "subject select set to chemistry by the flow");
  ok($("patternBox").textContent.indexOf("Total Marks: 75") >= 0, "Chemistry 9 pattern: Total Marks 75");
  const poolC9 = win.PG_BANKS["chemistry-9"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolC9, "Chemistry 9 available pool = full bank (" + poolC9 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 75") >= 0, "Chemistry 9 paper header: Total Marks 75");
  eq(paperEl().querySelectorAll(".opts").length, 15, "Chemistry 9 paper has 15 MCQs");
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let ccards = doc.querySelectorAll("#chapList .chap");
  eq(ccards.length, win.PG_BANKS["chemistry-9"].chapters.length, "Chemistry 9 chapter-wise: one card per chapter");
  ccards[0].querySelector("input[data-ch]").click();
  ccards = doc.querySelectorAll("#chapList .chap");
  const ctopics = ccards[0].querySelectorAll("input[data-topic]");
  eq(ctopics.length, 1, "Chemistry 9 Ch 1 has a single topic (the book has one exercise per chapter)");
  ok(ccards[0].textContent.indexOf("Exercise 1") >= 0, "Chemistry 9 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();

  gradeBtn(11).click();
  ok(subjBtn("Chemistry").querySelector(".badge").textContent === "Bank ready", "Grade 11 Chemistry badge: Bank ready");
  subjBtn("Chemistry").click();
  ok($("patternBox").textContent.indexOf("Total Marks: 80") >= 0, "Chemistry 11 pattern: Total Marks 80 (generic Intermediate)");
  const poolC11 = win.PG_BANKS["chemistry-11"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolC11, "Chemistry 11 available pool = full bank (" + poolC11 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 80") >= 0, "Chemistry 11 paper header: Total Marks 80");
  eq(paperEl().querySelectorAll(".opts").length, 20, "Chemistry 11 paper has 20 MCQs");

  gradeBtn(12).click();
  ok(subjBtn("Chemistry").querySelector(".badge").textContent === "Bank ready", "Grade 12 Chemistry badge: Bank ready");
  gradeBtn(10).click();
  ok(subjBtn("Chemistry").querySelector(".badge").textContent === "Bank ready", "Grade 10 Chemistry badge: Bank ready");

  /* ================= Biology 9–12 (new banks) ================= */
  console.log("— Biology 9 (SSC 75) & Biology 11 (Intermediate 80) —");
  gradeBtn(9).click();
  ok(subjBtn("Biology").querySelector(".badge").textContent === "Bank ready", "Grade 9 Biology badge: Bank ready");
  subjBtn("Biology").click();
  ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 9 Biology opens setup + pattern steps");
  eq($("subjSel").value, "biology", "subject select set to biology by the flow");
  ok($("patternBox").textContent.indexOf("Total Marks: 75") >= 0, "Biology 9 pattern: Total Marks 75");
  const poolB9 = win.PG_BANKS["biology-9"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolB9, "Biology 9 available pool = full bank (" + poolB9 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 75") >= 0, "Biology 9 paper header: Total Marks 75");
  eq(paperEl().querySelectorAll(".opts").length, 15, "Biology 9 paper has 15 MCQs");
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let bcards = doc.querySelectorAll("#chapList .chap");
  eq(bcards.length, win.PG_BANKS["biology-9"].chapters.length, "Biology 9 chapter-wise: one card per chapter");
  bcards[0].querySelector("input[data-ch]").click();
  bcards = doc.querySelectorAll("#chapList .chap");
  const btopics = bcards[0].querySelectorAll("input[data-topic]");
  eq(btopics.length, 1, "Biology 9 Ch 1 has a single topic (the book has one exercise per chapter)");
  ok(bcards[0].textContent.indexOf("Exercise 1") >= 0, "Biology 9 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();

  gradeBtn(11).click();
  ok(subjBtn("Biology").querySelector(".badge").textContent === "Bank ready", "Grade 11 Biology badge: Bank ready");
  subjBtn("Biology").click();
  ok($("patternBox").textContent.indexOf("Total Marks: 80") >= 0, "Biology 11 pattern: Total Marks 80 (generic Intermediate)");
  const poolB11 = win.PG_BANKS["biology-11"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolB11, "Biology 11 available pool = full bank (" + poolB11 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 80") >= 0, "Biology 11 paper header: Total Marks 80");
  eq(paperEl().querySelectorAll(".opts").length, 20, "Biology 11 paper has 20 MCQs");

  gradeBtn(12).click();
  ok(subjBtn("Biology").querySelector(".badge").textContent === "Bank ready", "Grade 12 Biology badge: Bank ready");
  gradeBtn(10).click();
  ok(subjBtn("Biology").querySelector(".badge").textContent === "Bank ready", "Grade 10 Biology badge: Bank ready");

  /* ================= Computer Science 9–12 (new banks) ================= */
  console.log("— Computer Science 9 (SSC 75) & Computer Science 11 (Intermediate 80) —");
  gradeBtn(9).click();
  ok(subjBtn("Computer Science").querySelector(".badge").textContent === "Bank ready", "Grade 9 Computer Science badge: Bank ready");
  subjBtn("Computer Science").click();
  ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 9 Computer Science opens setup + pattern steps");
  eq($("subjSel").value, "computer", "subject select set to computer by the flow");
  ok($("patternBox").textContent.indexOf("Total Marks: 75") >= 0, "Computer Science 9 pattern: Total Marks 75");
  const poolCS9 = win.PG_BANKS["computer-9"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolCS9, "Computer Science 9 available pool = full bank (" + poolCS9 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 75") >= 0, "Computer Science 9 paper header: Total Marks 75");
  eq(paperEl().querySelectorAll(".opts").length, 15, "Computer Science 9 paper has 15 MCQs");
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let cscards = doc.querySelectorAll("#chapList .chap");
  eq(cscards.length, win.PG_BANKS["computer-9"].chapters.length, "Computer Science 9 chapter-wise: one card per chapter");
  cscards[0].querySelector("input[data-ch]").click();
  cscards = doc.querySelectorAll("#chapList .chap");
  const cstopics = cscards[0].querySelectorAll("input[data-topic]");
  eq(cstopics.length, 1, "Computer Science 9 Ch 1 has a single topic (one exercise per chapter)");
  ok(cscards[0].textContent.indexOf("Exercise 1") >= 0, "Computer Science 9 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();

  gradeBtn(11).click();
  ok(subjBtn("Computer Science").querySelector(".badge").textContent === "Bank ready", "Grade 11 Computer Science badge: Bank ready");
  subjBtn("Computer Science").click();
  ok($("patternBox").textContent.indexOf("Total Marks: 80") >= 0, "Computer Science 11 pattern: Total Marks 80 (generic Intermediate)");
  const poolCS11 = win.PG_BANKS["computer-11"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolCS11, "Computer Science 11 available pool = full bank (" + poolCS11 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 80") >= 0, "Computer Science 11 paper header: Total Marks 80");
  eq(paperEl().querySelectorAll(".opts").length, 20, "Computer Science 11 paper has 20 MCQs");

  gradeBtn(12).click();
  ok(subjBtn("Computer Science").querySelector(".badge").textContent === "Bank ready", "Grade 12 Computer Science badge: Bank ready");
  gradeBtn(10).click();
  ok(subjBtn("Computer Science").querySelector(".badge").textContent === "Bank ready", "Grade 10 Computer Science badge: Bank ready");

  /* ================= English 9–12 (new banks) ================= */
  console.log("— English 9 (SSC 75) & English 11 (Intermediate 80) —");
  gradeBtn(9).click();
  ok(subjBtn("English").querySelector(".badge").textContent === "Bank ready", "Grade 9 English badge: Bank ready");
  subjBtn("English").click();
  ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 9 English opens setup + pattern steps");
  eq($("subjSel").value, "english", "subject select set to english by the flow");
  ok($("patternBox").textContent.indexOf("Total Marks: 75") >= 0, "English 9 pattern: Total Marks 75");
  const poolE9 = win.PG_BANKS["english-9"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolE9, "English 9 available pool = full bank (" + poolE9 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 75") >= 0, "English 9 paper header: Total Marks 75");
  eq(paperEl().querySelectorAll(".opts").length, 15, "English 9 paper has 15 MCQs");
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let ecards = doc.querySelectorAll("#chapList .chap");
  eq(ecards.length, win.PG_BANKS["english-9"].chapters.length, "English 9 chapter-wise: one card per chapter");
  ecards[0].querySelector("input[data-ch]").click();
  ecards = doc.querySelectorAll("#chapList .chap");
  const etopics = ecards[0].querySelectorAll("input[data-topic]");
  eq(etopics.length, 1, "English 9 Ch 1 has a single topic (one exercise per unit)");
  ok(ecards[0].textContent.indexOf("Exercise 1") >= 0, "English 9 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();

  gradeBtn(11).click();
  ok(subjBtn("English").querySelector(".badge").textContent === "Bank ready", "Grade 11 English badge: Bank ready");
  subjBtn("English").click();
  ok($("patternBox").textContent.indexOf("Total Marks: 80") >= 0, "English 11 pattern: Total Marks 80 (generic Intermediate)");
  const poolE11 = win.PG_BANKS["english-11"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolE11, "English 11 available pool = full bank (" + poolE11 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 80") >= 0, "English 11 paper header: Total Marks 80");
  eq(paperEl().querySelectorAll(".opts").length, 20, "English 11 paper has 20 MCQs");

  gradeBtn(12).click();
  ok(subjBtn("English").querySelector(".badge").textContent === "Bank ready", "Grade 12 English badge: Bank ready");
  gradeBtn(10).click();
  ok(subjBtn("English").querySelector(".badge").textContent === "Bank ready", "Grade 10 English badge: Bank ready");

  /* ================= Urdu 9–12 (new banks) ================= */
  console.log("— Urdu 9 (SSC 75) & Urdu 11 (Intermediate 80) —");
  gradeBtn(9).click();
  ok(subjBtn("Urdu").querySelector(".badge").textContent === "Bank ready", "Grade 9 Urdu badge: Bank ready");
  subjBtn("Urdu").click();
  ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 9 Urdu opens setup + pattern steps");
  eq($("subjSel").value, "urdu", "subject select set to urdu by the flow");
  ok($("patternBox").textContent.indexOf("Total Marks: 75") >= 0, "Urdu 9 pattern: Total Marks 75");
  const poolU9 = win.PG_BANKS["urdu-9"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolU9, "Urdu 9 available pool = full bank (" + poolU9 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 75") >= 0, "Urdu 9 paper header: Total Marks 75");
  eq(paperEl().querySelectorAll(".opts").length, 15, "Urdu 9 paper has 15 MCQs");
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let ucards = doc.querySelectorAll("#chapList .chap");
  eq(ucards.length, win.PG_BANKS["urdu-9"].chapters.length, "Urdu 9 chapter-wise: one card per chapter");
  ucards[0].querySelector("input[data-ch]").click();
  ucards = doc.querySelectorAll("#chapList .chap");
  const utopics = ucards[0].querySelectorAll("input[data-topic]");
  eq(utopics.length, 1, "Urdu 9 Ch 1 has a single topic (one exercise per chapter)");
  ok(ucards[0].textContent.indexOf("Exercise 1") >= 0, "Urdu 9 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();

  gradeBtn(11).click();
  ok(subjBtn("Urdu").querySelector(".badge").textContent === "Bank ready", "Grade 11 Urdu badge: Bank ready");
  subjBtn("Urdu").click();
  ok($("patternBox").textContent.indexOf("Total Marks: 80") >= 0, "Urdu 11 pattern: Total Marks 80 (generic Intermediate)");
  const poolU11 = win.PG_BANKS["urdu-11"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolU11, "Urdu 11 available pool = full bank (" + poolU11 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 80") >= 0, "Urdu 11 paper header: Total Marks 80");
  eq(paperEl().querySelectorAll(".opts").length, 20, "Urdu 11 paper has 20 MCQs");

  gradeBtn(12).click();
  ok(subjBtn("Urdu").querySelector(".badge").textContent === "Bank ready", "Grade 12 Urdu badge: Bank ready");
  gradeBtn(10).click();
  ok(subjBtn("Urdu").querySelector(".badge").textContent === "Bank ready", "Grade 10 Urdu badge: Bank ready");

  /* ================= Islamiat 9–11 & Pakistan Studies 9, 10, 12 (new banks) ================= */
  console.log("— Islamiat 9 (SSC 75) & Islamiat 11 (Intermediate 80) —");
  gradeBtn(9).click();
  ok(subjBtn("Islamiat").querySelector(".badge").textContent === "Bank ready", "Grade 9 Islamiat badge: Bank ready");
  subjBtn("Islamiat").click();
  ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 9 Islamiat opens setup + pattern steps");
  eq($("subjSel").value, "islamiat", "subject select set to islamiat by the flow");
  ok($("patternBox").textContent.indexOf("Total Marks: 75") >= 0, "Islamiat 9 pattern: Total Marks 75");
  const poolI9 = win.PG_BANKS["islamiat-9"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolI9, "Islamiat 9 available pool = full bank (" + poolI9 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 75") >= 0, "Islamiat 9 paper header: Total Marks 75");
  eq(paperEl().querySelectorAll(".opts").length, 15, "Islamiat 9 paper has 15 MCQs");
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let icards = doc.querySelectorAll("#chapList .chap");
  eq(icards.length, win.PG_BANKS["islamiat-9"].chapters.length, "Islamiat 9 chapter-wise: one card per chapter");
  icards[0].querySelector("input[data-ch]").click();
  icards = doc.querySelectorAll("#chapList .chap");
  const itopics = icards[0].querySelectorAll("input[data-topic]");
  eq(itopics.length, 1, "Islamiat 9 Ch 1 has a single topic (one exercise per chapter)");
  ok(icards[0].textContent.indexOf("Exercise 1") >= 0, "Islamiat 9 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();

  gradeBtn(11).click();
  ok(subjBtn("Islamiat").querySelector(".badge").textContent === "Bank ready", "Grade 11 Islamiat badge: Bank ready");
  subjBtn("Islamiat").click();
  ok($("patternBox").textContent.indexOf("Total Marks: 80") >= 0, "Islamiat 11 pattern: Total Marks 80 (generic Intermediate)");
  const poolI11 = win.PG_BANKS["islamiat-11"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolI11, "Islamiat 11 available pool = full bank (" + poolI11 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 80") >= 0, "Islamiat 11 paper header: Total Marks 80");
  eq(paperEl().querySelectorAll(".opts").length, 20, "Islamiat 11 paper has 20 MCQs");

  gradeBtn(10).click();
  ok(subjBtn("Islamiat").querySelector(".badge").textContent === "Bank ready", "Grade 10 Islamiat badge: Bank ready");
  ok(subjBtn("Pakistan Studies").querySelector(".badge").textContent === "Bank ready", "Grade 10 Pakistan Studies badge: Bank ready");
  subjBtn("Pakistan Studies").click();
  ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 10 Pakistan Studies opens setup + pattern steps");
  eq($("subjSel").value, "pakstudies", "subject select set to pakstudies by the flow");
  ok($("patternBox").textContent.indexOf("Total Marks: 75") >= 0, "Pakistan Studies 10 pattern: Total Marks 75 (SSC)");
  const poolPS10 = win.PG_BANKS["pakstudies-10"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolPS10, "Pakistan Studies 10 available pool = full bank (" + poolPS10 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 75") >= 0, "Pakistan Studies 10 paper header: Total Marks 75");
  eq(paperEl().querySelectorAll(".opts").length, 15, "Pakistan Studies 10 paper has 15 MCQs");
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let ps10cards = doc.querySelectorAll("#chapList .chap");
  eq(ps10cards.length, win.PG_BANKS["pakstudies-10"].chapters.length, "Pakistan Studies 10 chapter-wise: one card per chapter");
  ps10cards[0].querySelector("input[data-ch]").click();
  ps10cards = doc.querySelectorAll("#chapList .chap");
  const ps10topics = ps10cards[0].querySelectorAll("input[data-topic]");
  eq(ps10topics.length, 1, "Pakistan Studies 10 Ch 1 has a single topic (one exercise per chapter)");
  ok(ps10cards[0].textContent.indexOf("Exercise 1") >= 0, "Pakistan Studies 10 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();

  console.log("— Pakistan Studies 12 (Intermediate 80) —");
  gradeBtn(12).click();
  ok(subjBtn("Pakistan Studies").querySelector(".badge").textContent === "Bank ready", "Grade 12 Pakistan Studies badge: Bank ready");
  subjBtn("Pakistan Studies").click();
  ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 12 Pakistan Studies opens setup + pattern steps");
  eq($("subjSel").value, "pakstudies", "subject select set to pakstudies by the flow");
  ok($("patternBox").textContent.indexOf("Total Marks: 80") >= 0, "Pakistan Studies 12 pattern: Total Marks 80 (generic Intermediate)");
  const poolPS12 = win.PG_BANKS["pakstudies-12"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolPS12, "Pakistan Studies 12 available pool = full bank (" + poolPS12 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 80") >= 0, "Pakistan Studies 12 paper header: Total Marks 80");
  eq(paperEl().querySelectorAll(".opts").length, 20, "Pakistan Studies 12 paper has 20 MCQs");
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let pscards = doc.querySelectorAll("#chapList .chap");
  eq(pscards.length, win.PG_BANKS["pakstudies-12"].chapters.length, "Pakistan Studies 12 chapter-wise: one card per chapter");
  pscards[0].querySelector("input[data-ch]").click();
  pscards = doc.querySelectorAll("#chapList .chap");
  const pstopics = pscards[0].querySelectorAll("input[data-topic]");
  eq(pstopics.length, 1, "Pakistan Studies 12 Ch 1 has a single topic (one exercise per chapter)");
  ok(pscards[0].textContent.indexOf("Exercise 1") >= 0, "Pakistan Studies 12 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();
  gradeBtn(9).click();
  ok(subjBtn("Pakistan Studies").querySelector(".badge").textContent === "Bank ready", "Grade 9 Pakistan Studies badge: Bank ready");
  subjBtn("Pakistan Studies").click();
  ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 9 Pakistan Studies opens setup + pattern steps");
  eq($("subjSel").value, "pakstudies", "subject select set to pakstudies by the flow");
  ok($("patternBox").textContent.indexOf("Total Marks: 75") >= 0, "Pakistan Studies 9 pattern: Total Marks 75 (SSC)");
  const poolPS9 = win.PG_BANKS["pakstudies-9"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolPS9, "Pakistan Studies 9 available pool = full bank (" + poolPS9 + ")");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 75") >= 0, "Pakistan Studies 9 paper header: Total Marks 75");
  eq(paperEl().querySelectorAll(".opts").length, 15, "Pakistan Studies 9 paper has 15 MCQs");
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let ps9cards = doc.querySelectorAll("#chapList .chap");
  eq(ps9cards.length, win.PG_BANKS["pakstudies-9"].chapters.length, "Pakistan Studies 9 chapter-wise: one card per chapter");
  ps9cards[0].querySelector("input[data-ch]").click();
  ps9cards = doc.querySelectorAll("#chapList .chap");
  const ps9topics = ps9cards[0].querySelectorAll("input[data-topic]");
  eq(ps9topics.length, 1, "Pakistan Studies 9 Ch 1 has a single topic (one exercise per chapter)");
  ok(ps9cards[0].textContent.indexOf("Exercise 1") >= 0, "Pakistan Studies 9 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();

  /* ================= Economics 11 & 12 (new subject, with Urdu companion) ================= */
  console.log("— Economics 11 & 12 (Intermediate 80, bilingual companion) —");
  gradeBtn(11).click();
  ok(subjBtn("Economics").querySelector(".badge").textContent === "Bank ready", "Grade 11 Economics badge: Bank ready");
  subjBtn("Economics").click();
  ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 11 Economics opens setup + pattern steps");
  eq($("subjSel").value, "economics", "subject select set to economics by the flow");
  ok($("patternBox").textContent.indexOf("Total Marks: 80") >= 0, "Economics 11 pattern: Total Marks 80 (generic Intermediate)");
  const poolEc11 = win.PG_BANKS["economics-11"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolEc11, "Economics 11 available pool = full bank (" + poolEc11 + ")");
  eq(win.PG_BANKS["economics-11"].chapters.length, 12, "Economics 11 has 12 chapters");
  ok(win.PG_BANKS["economics-11"].chapters.every(c => c.mcqs.length === 20), "Economics 11: exactly 20 MCQs per chapter");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 80") >= 0, "Economics 11 paper header: Total Marks 80");
  eq(paperEl().querySelectorAll(".opts").length, 20, "Economics 11 paper has 20 MCQs");
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let eccards = doc.querySelectorAll("#chapList .chap");
  eq(eccards.length, win.PG_BANKS["economics-11"].chapters.length, "Economics 11 chapter-wise: one card per chapter");
  eccards[0].querySelector("input[data-ch]").click();
  eccards = doc.querySelectorAll("#chapList .chap");
  const ectopics = eccards[0].querySelectorAll("input[data-topic]");
  eq(ectopics.length, 1, "Economics 11 Ch 1 has a single topic (one exercise per chapter)");
  ok(eccards[0].textContent.indexOf("Exercise 1") >= 0, "Economics 11 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();
  // Urdu companion merged onto the live bank (qu/ou on MCQs, qu on shorts, au/bu on longs)
  ok(win.PG_BANKS_UR && !!win.PG_BANKS_UR["economics-11"], "Economics 11 Urdu companion bank loaded");
  ok(win.PG_BANKS["economics-11"].chapters.every(c => c.mcqs.every(m => typeof m.qu === "string" && m.qu && Array.isArray(m.ou) && m.ou.length === m.o.length)),
    "Economics 11: every MCQ carries qu + ou after companion merge");
  ok(win.PG_BANKS["economics-11"].chapters.every(c => (c.short || []).every(s => typeof s.qu === "string" && s.qu) && (c.long || []).every(l => l.au && l.bu)),
    "Economics 11: every short carries qu and every long carries au/bu after companion merge");

  gradeBtn(12).click();
  ok(subjBtn("Economics").querySelector(".badge").textContent === "Bank ready", "Grade 12 Economics badge: Bank ready");
  subjBtn("Economics").click();
  ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 12 Economics opens setup + pattern steps");
  eq($("subjSel").value, "economics", "subject select set to economics by the flow (12)");
  ok($("patternBox").textContent.indexOf("Total Marks: 80") >= 0, "Economics 12 pattern: Total Marks 80 (generic Intermediate)");
  const poolE12 = win.PG_BANKS["economics-12"].chapters.reduce((s, c) => s + c.mcqs.length, 0);
  eq(availMcqs(), poolE12, "Economics 12 available pool = full bank (" + poolE12 + ")");
  eq(win.PG_BANKS["economics-12"].chapters.length, 13, "Economics 12 has 13 chapters");
  ok(win.PG_BANKS["economics-12"].chapters.every(c => c.mcqs.length === 20), "Economics 12: exactly 20 MCQs per chapter");
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 80") >= 0, "Economics 12 paper header: Total Marks 80");
  eq(paperEl().querySelectorAll(".opts").length, 20, "Economics 12 paper has 20 MCQs");
  ok(win.PG_BANKS_UR && !!win.PG_BANKS_UR["economics-12"], "Economics 12 Urdu companion bank loaded");
  ok(win.PG_BANKS["economics-12"].chapters.every(c => c.mcqs.every(m => typeof m.qu === "string" && m.qu && Array.isArray(m.ou) && m.ou.length === m.o.length)),
    "Economics 12: every MCQ carries qu + ou after companion merge");

  /* ================= Grade 5 banks (Primary pattern, 50 marks) ================= */
  console.log("— Grade 5: Mathematics / English / Urdu / Islamiat / General Science / Social Studies (Primary 50) —");
  gradeBtn(5).click();
  [["Mathematics", "maths-5"], ["English", "english-5"], ["Urdu", "urdu-5"], ["Islamiat", "islamiat-5"], ["General Science", "science-5"], ["Social Studies", "social-5"]].forEach(function(pair) {
    const name = pair[0], key = pair[1];
    ok(subjBtn(name).querySelector(".badge").textContent === "Bank ready", "Grade 5 " + name + " badge: Bank ready");
    subjBtn(name).click();
    ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 5 " + name + " opens setup + pattern steps");
    ok($("patternBox").textContent.indexOf("Total Marks: 50") >= 0, key + " pattern: Total Marks 50 (Primary)");
    const pool = win.PG_BANKS[key].chapters.reduce((s, c) => s + c.mcqs.length, 0);
    eq(availMcqs(), pool, key + " available pool = full bank (" + pool + ")");
    $("genBtn").click();
    ok(paperEl().innerHTML.indexOf("Total Marks: 50") >= 0, key + " paper header: Total Marks 50");
    eq(paperEl().querySelectorAll(".opts").length, 10, key + " paper has 10 MCQs (Primary pattern)");
    ok(paperEl().textContent.indexOf("5th") >= 0, key + " paper class label is 5th");
    $("changeFlowBtn").click();
    gradeBtn(5).click();
  });
  subjBtn("Mathematics").click();
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let g5cards = doc.querySelectorAll("#chapList .chap");
  eq(g5cards.length, win.PG_BANKS["maths-5"].chapters.length, "Maths 5 chapter-wise: one card per chapter");
  g5cards[0].querySelector("input[data-ch]").click();
  g5cards = doc.querySelectorAll("#chapList .chap");
  const g5topics = g5cards[0].querySelectorAll("input[data-topic]");
  eq(g5topics.length, 1, "Maths 5 Ch 1 has a single topic (one exercise per chapter)");
  ok(g5cards[0].textContent.indexOf("Exercise 1") >= 0, "Maths 5 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();
  $("changeFlowBtn").click();

  /* ================= Grade 6 banks (Middle pattern, 80 marks) ================= */
  console.log("— Grade 6: all seven subjects (Middle 80) —");
  gradeBtn(6).click();
  [["Mathematics", "maths-6"], ["English", "english-6"], ["Urdu", "urdu-6"], ["Islamiat", "islamiat-6"], ["General Science", "science-6"], ["Social Studies", "social-6"], ["Computer Science", "computer-6"]].forEach(function(pair) {
    const name = pair[0], key = pair[1];
    ok(subjBtn(name).querySelector(".badge").textContent === "Bank ready", "Grade 6 " + name + " badge: Bank ready");
    subjBtn(name).click();
    ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 6 " + name + " opens setup + pattern steps");
    ok($("patternBox").textContent.indexOf("Total Marks: 80") >= 0, key + " pattern: Total Marks 80 (Middle)");
    const pool = win.PG_BANKS[key].chapters.reduce((s, c) => s + c.mcqs.length, 0);
    eq(availMcqs(), pool, key + " available pool = full bank (" + pool + ")");
    $("genBtn").click();
    ok(paperEl().innerHTML.indexOf("Total Marks: 80") >= 0, key + " paper header: Total Marks 80");
    eq(paperEl().querySelectorAll(".opts").length, 20, key + " paper has 20 MCQs (Middle pattern)");
    ok(paperEl().textContent.indexOf("6th") >= 0, key + " paper class label is 6th");
    $("changeFlowBtn").click();
    gradeBtn(6).click();
  });
  subjBtn("Mathematics").click();
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let g6cards = doc.querySelectorAll("#chapList .chap");
  eq(g6cards.length, win.PG_BANKS["maths-6"].chapters.length, "Maths 6 chapter-wise: one card per chapter");
  g6cards[0].querySelector("input[data-ch]").click();
  g6cards = doc.querySelectorAll("#chapList .chap");
  const g6topics = g6cards[0].querySelectorAll("input[data-topic]");
  eq(g6topics.length, 1, "Maths 6 Ch 1 has a single topic (one exercise per chapter)");
  ok(g6cards[0].textContent.indexOf("Exercise 1") >= 0, "Maths 6 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();
  $("changeFlowBtn").click();

  /* ================= Grade 7 banks (Middle pattern, 80 marks) ================= */
  console.log("— Grade 7: all seven subjects (Middle 80) —");
  gradeBtn(7).click();
  [["Mathematics", "maths-7"], ["English", "english-7"], ["Urdu", "urdu-7"], ["Islamiat", "islamiat-7"], ["General Science", "science-7"], ["Social Studies", "social-7"], ["Computer Science", "computer-7"]].forEach(function(pair) {
    const name = pair[0], key = pair[1];
    ok(subjBtn(name).querySelector(".badge").textContent === "Bank ready", "Grade 7 " + name + " badge: Bank ready");
    subjBtn(name).click();
    ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 7 " + name + " opens setup + pattern steps");
    ok($("patternBox").textContent.indexOf("Total Marks: 80") >= 0, key + " pattern: Total Marks 80 (Middle)");
    const pool = win.PG_BANKS[key].chapters.reduce((s, c) => s + c.mcqs.length, 0);
    eq(availMcqs(), pool, key + " available pool = full bank (" + pool + ")");
    $("genBtn").click();
    ok(paperEl().innerHTML.indexOf("Total Marks: 80") >= 0, key + " paper header: Total Marks 80");
    eq(paperEl().querySelectorAll(".opts").length, 20, key + " paper has 20 MCQs (Middle pattern)");
    ok(paperEl().textContent.indexOf("7th") >= 0, key + " paper class label is 7th");
    $("changeFlowBtn").click();
    gradeBtn(7).click();
  });
  subjBtn("Mathematics").click();
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let g7cards = doc.querySelectorAll("#chapList .chap");
  eq(g7cards.length, win.PG_BANKS["maths-7"].chapters.length, "Maths 7 chapter-wise: one card per chapter");
  g7cards[0].querySelector("input[data-ch]").click();
  g7cards = doc.querySelectorAll("#chapList .chap");
  const g7topics = g7cards[0].querySelectorAll("input[data-topic]");
  eq(g7topics.length, 1, "Maths 7 Ch 1 has a single topic (one exercise per chapter)");
  ok(g7cards[0].textContent.indexOf("Exercise 1") >= 0, "Maths 7 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();
  $("changeFlowBtn").click();

  /* ================= Grade 8 banks (Middle pattern, 80 marks) ================= */
  console.log("— Grade 8: all seven subjects (Middle 80) —");
  gradeBtn(8).click();
  [["Mathematics", "maths-8"], ["English", "english-8"], ["Urdu", "urdu-8"], ["Islamiat", "islamiat-8"], ["General Science", "science-8"], ["Social Studies", "social-8"], ["Computer Science", "computer-8"]].forEach(function(pair) {
    const name = pair[0], key = pair[1];
    ok(subjBtn(name).querySelector(".badge").textContent === "Bank ready", "Grade 8 " + name + " badge: Bank ready");
    subjBtn(name).click();
    ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 8 " + name + " opens setup + pattern steps");
    ok($("patternBox").textContent.indexOf("Total Marks: 80") >= 0, key + " pattern: Total Marks 80 (Middle)");
    const pool = win.PG_BANKS[key].chapters.reduce((s, c) => s + c.mcqs.length, 0);
    eq(availMcqs(), pool, key + " available pool = full bank (" + pool + ")");
    $("genBtn").click();
    ok(paperEl().innerHTML.indexOf("Total Marks: 80") >= 0, key + " paper header: Total Marks 80");
    eq(paperEl().querySelectorAll(".opts").length, 20, key + " paper has 20 MCQs (Middle pattern)");
    ok(paperEl().textContent.indexOf("8th") >= 0, key + " paper class label is 8th");
    $("changeFlowBtn").click();
    gradeBtn(8).click();
  });
  subjBtn("Mathematics").click();
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let g8cards = doc.querySelectorAll("#chapList .chap");
  eq(g8cards.length, win.PG_BANKS["maths-8"].chapters.length, "Maths 8 chapter-wise: one card per chapter");
  g8cards[0].querySelector("input[data-ch]").click();
  g8cards = doc.querySelectorAll("#chapList .chap");
  const g8topics = g8cards[0].querySelectorAll("input[data-topic]");
  eq(g8topics.length, 1, "Maths 8 Ch 1 has a single topic (one exercise per chapter)");
  ok(g8cards[0].textContent.indexOf("Exercise 1") >= 0, "Maths 8 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();
  $("changeFlowBtn").click();

  /* ================= Grade 1 banks (Primary pattern, no longs, 30 marks) ================= */
  console.log("— Grade 1: all five subjects (Primary 30, no Section C) —");
  gradeBtn(1).click();
  [["Mathematics", "maths-1"], ["English", "english-1"], ["Urdu", "urdu-1"], ["Islamiat", "islamiat-1"], ["General Science", "science-1"]].forEach(function(pair) {
    const name = pair[0], key = pair[1];
    ok(subjBtn(name).querySelector(".badge").textContent === "Bank ready", "Grade 1 " + name + " badge: Bank ready");
    subjBtn(name).click();
    ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 1 " + name + " opens setup + pattern steps");
    ok($("patternBox").textContent.indexOf("Total Marks: 30") >= 0, key + " pattern: Total Marks 30 (Primary, no longs)");
    ok($("patternBox").textContent.indexOf("no long questions") >= 0, key + " pattern notes no long questions at this level");
    const pool = win.PG_BANKS[key].chapters.reduce((s, c) => s + c.mcqs.length, 0);
    eq(availMcqs(), pool, key + " available pool = full bank (" + pool + ")");
    $("genBtn").click();
    ok(paperEl().innerHTML.indexOf("Total Marks: 30") >= 0, key + " paper header: Total Marks 30");
    eq(paperEl().querySelectorAll(".opts").length, 10, key + " paper has 10 MCQs (Primary pattern)");
    ok(paperEl().textContent.indexOf("SECTION C") < 0, key + " paper omits Section C (no longs)");
    ok(paperEl().textContent.indexOf("1st") >= 0, key + " paper class label is 1st");
    $("changeFlowBtn").click();
    gradeBtn(1).click();
  });
  subjBtn("Mathematics").click();
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let g1cards = doc.querySelectorAll("#chapList .chap");
  eq(g1cards.length, win.PG_BANKS["maths-1"].chapters.length, "Maths 1 chapter-wise: one card per chapter");
  g1cards[0].querySelector("input[data-ch]").click();
  g1cards = doc.querySelectorAll("#chapList .chap");
  const g1topics = g1cards[0].querySelectorAll("input[data-topic]");
  eq(g1topics.length, 1, "Maths 1 Ch 1 has a single topic (one exercise per chapter)");
  ok(g1cards[0].textContent.indexOf("Exercise 1") >= 0, "Maths 1 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();
  $("changeFlowBtn").click();

  /* ================= Grade 2 banks (Primary pattern, no longs, 30 marks) ================= */
  console.log("— Grade 2: all five subjects (Primary 30, no Section C) —");
  gradeBtn(2).click();
  [["Mathematics", "maths-2"], ["English", "english-2"], ["Urdu", "urdu-2"], ["Islamiat", "islamiat-2"], ["General Science", "science-2"]].forEach(function(pair) {
    const name = pair[0], key = pair[1];
    ok(subjBtn(name).querySelector(".badge").textContent === "Bank ready", "Grade 2 " + name + " badge: Bank ready");
    subjBtn(name).click();
    ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 2 " + name + " opens setup + pattern steps");
    ok($("patternBox").textContent.indexOf("Total Marks: 30") >= 0, key + " pattern: Total Marks 30 (Primary, no longs)");
    ok($("patternBox").textContent.indexOf("no long questions") >= 0, key + " pattern notes no long questions at this level");
    const pool = win.PG_BANKS[key].chapters.reduce((s, c) => s + c.mcqs.length, 0);
    eq(availMcqs(), pool, key + " available pool = full bank (" + pool + ")");
    $("genBtn").click();
    ok(paperEl().innerHTML.indexOf("Total Marks: 30") >= 0, key + " paper header: Total Marks 30");
    eq(paperEl().querySelectorAll(".opts").length, 10, key + " paper has 10 MCQs (Primary pattern)");
    ok(paperEl().textContent.indexOf("SECTION C") < 0, key + " paper omits Section C (no longs)");
    ok(paperEl().textContent.indexOf("2nd") >= 0, key + " paper class label is 2nd");
    $("changeFlowBtn").click();
    gradeBtn(2).click();
  });
  subjBtn("Mathematics").click();
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let g2cards = doc.querySelectorAll("#chapList .chap");
  eq(g2cards.length, win.PG_BANKS["maths-2"].chapters.length, "Maths 2 chapter-wise: one card per chapter");
  g2cards[0].querySelector("input[data-ch]").click();
  g2cards = doc.querySelectorAll("#chapList .chap");
  const g2topics = g2cards[0].querySelectorAll("input[data-topic]");
  eq(g2topics.length, 1, "Maths 2 Ch 1 has a single topic (one exercise per chapter)");
  ok(g2cards[0].textContent.indexOf("Exercise 1") >= 0, "Maths 2 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();
  $("changeFlowBtn").click();

  /* ================= Grade 3 banks (Primary pattern, 50 marks) ================= */
  console.log("— Grade 3: five subjects ready (Primary 50); Social Studies + Computer stay Coming soon —");
  gradeBtn(3).click();
  ok(subjBtn("Social Studies").querySelector(".badge").textContent === "Coming soon", "Grade 3 Social Studies badge: Coming soon (no book on file)");
  ok(subjBtn("Computer").querySelector(".badge").textContent === "Coming soon", "Grade 3 Computer badge: Coming soon (no book on file)");
  [["Mathematics", "maths-3"], ["English", "english-3"], ["Urdu", "urdu-3"], ["Islamiat", "islamiat-3"], ["General Science", "science-3"]].forEach(function(pair) {
    const name = pair[0], key = pair[1];
    ok(subjBtn(name).querySelector(".badge").textContent === "Bank ready", "Grade 3 " + name + " badge: Bank ready");
    subjBtn(name).click();
    ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 3 " + name + " opens setup + pattern steps");
    ok($("patternBox").textContent.indexOf("Total Marks: 50") >= 0, key + " pattern: Total Marks 50 (Primary)");
    const pool = win.PG_BANKS[key].chapters.reduce((s, c) => s + c.mcqs.length, 0);
    eq(availMcqs(), pool, key + " available pool = full bank (" + pool + ")");
    $("genBtn").click();
    ok(paperEl().innerHTML.indexOf("Total Marks: 50") >= 0, key + " paper header: Total Marks 50");
    eq(paperEl().querySelectorAll(".opts").length, 10, key + " paper has 10 MCQs (Primary pattern)");
    ok(paperEl().textContent.indexOf("SECTION C") >= 0, key + " paper includes Section C (longs present)");
    ok(paperEl().textContent.indexOf("3rd") >= 0, key + " paper class label is 3rd");
    $("changeFlowBtn").click();
    gradeBtn(3).click();
  });
  subjBtn("Mathematics").click();
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let g3cards = doc.querySelectorAll("#chapList .chap");
  eq(g3cards.length, win.PG_BANKS["maths-3"].chapters.length, "Maths 3 chapter-wise: one card per chapter");
  g3cards[0].querySelector("input[data-ch]").click();
  g3cards = doc.querySelectorAll("#chapList .chap");
  const g3topics = g3cards[0].querySelectorAll("input[data-topic]");
  eq(g3topics.length, 1, "Maths 3 Ch 1 has a single topic (one exercise per chapter)");
  ok(g3cards[0].textContent.indexOf("Exercise 1") >= 0, "Maths 3 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();
  $("changeFlowBtn").click();

  /* ================= Grade 4 banks (Primary pattern, 50 marks) ================= */
  console.log("— Grade 4: six subjects ready (Primary 50); Computer stays Coming soon —");
  gradeBtn(4).click();
  ok(subjBtn("Computer").querySelector(".badge").textContent === "Coming soon", "Grade 4 Computer badge: Coming soon (no book on file)");
  [["Mathematics", "maths-4"], ["English", "english-4"], ["Urdu", "urdu-4"], ["Islamiat", "islamiat-4"], ["General Science", "science-4"], ["Social Studies", "social-4"]].forEach(function(pair) {
    const name = pair[0], key = pair[1];
    ok(subjBtn(name).querySelector(".badge").textContent === "Bank ready", "Grade 4 " + name + " badge: Bank ready");
    subjBtn(name).click();
    ok(vis("setupCard") && vis("patternCard") && !vis("soonCard"), "Grade 4 " + name + " opens setup + pattern steps");
    ok($("patternBox").textContent.indexOf("Total Marks: 50") >= 0, key + " pattern: Total Marks 50 (Primary)");
    const pool = win.PG_BANKS[key].chapters.reduce((s, c) => s + c.mcqs.length, 0);
    eq(availMcqs(), pool, key + " available pool = full bank (" + pool + ")");
    $("genBtn").click();
    ok(paperEl().innerHTML.indexOf("Total Marks: 50") >= 0, key + " paper header: Total Marks 50");
    eq(paperEl().querySelectorAll(".opts").length, 10, key + " paper has 10 MCQs (Primary pattern)");
    ok(paperEl().textContent.indexOf("SECTION C") >= 0, key + " paper includes Section C (longs present)");
    ok(paperEl().textContent.indexOf("4th") >= 0, key + " paper class label is 4th");
    $("changeFlowBtn").click();
    gradeBtn(4).click();
  });
  subjBtn("Mathematics").click();
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let g4cards = doc.querySelectorAll("#chapList .chap");
  eq(g4cards.length, win.PG_BANKS["maths-4"].chapters.length, "Maths 4 chapter-wise: one card per chapter");
  g4cards[0].querySelector("input[data-ch]").click();
  g4cards = doc.querySelectorAll("#chapList .chap");
  const g4topics = g4cards[0].querySelectorAll("input[data-topic]");
  eq(g4topics.length, 1, "Maths 4 Ch 1 has a single topic (one exercise per chapter)");
  ok(g4cards[0].textContent.indexOf("Exercise 1") >= 0, "Maths 4 Ch 1 topic labelled 'Exercise 1'");
  doc.querySelector('input[name=ptype][value=full]').click();
  $("changeFlowBtn").click();

  /* ================= Teacher-chosen counts ================= */
  console.log("— Teacher-chosen question counts —");
  function setCount(id, v) {
    const el = $(id);
    el.value = String(v);
    el.dispatchEvent(new win.Event("input", { bubbles: true }));
  }
  // SSC (Maths 9), English mode: inputs prefill with the pattern defaults
  gradeBtn(9).click();
  subjBtn("Mathematics").click();
  eq($("cntMcq").value, "15", "counts: Maths 9 MCQ input prefilled with pattern default 15");
  eq($("cntShort").value, "27", "counts: Maths 9 short input prefilled with pattern default 27 (9+9+9)");
  eq($("cntLong").value, "5", "counts: Maths 9 long input prefilled with pattern default 5");
  ok($("cntLongWrap").style.display !== "none", "counts: Long input visible for Maths 9 (longs exist)");
  setCount("cntMcq", 10); setCount("cntShort", 6); setCount("cntLong", 2);
  // 10×1 + 3 groups × (2 printed, attempt round(2×6/9)=1) × 2 + long attempt round(2×3/5)=1 × 8 = 24
  ok($("patternBox").textContent.indexOf("Total Marks: 24") >= 0, "counts: Maths 9 pattern total recomputes to 24 (10 MCQ + 3×1×2 short + 1×8 long)");
  eq($("marksInp").value, "24", "counts: Total Marks field follows the recomputed total (24)");
  $("genBtn").click();
  eq(paperEl().querySelectorAll(".opts").length, 10, "counts: Maths 9 paper prints exactly 10 MCQs");
  eq(sectionSubTexts("SECTION B").length, 6, "counts: Maths 9 paper prints exactly 6 short questions (2 per group)");
  eq(sectionSubTexts("SECTION C").length, 4, "counts: Maths 9 paper prints exactly 2 long questions × (a)/(b)");
  ok(paperEl().innerHTML.indexOf("Total Marks: 24") >= 0, "counts: Maths 9 paper header shows Total Marks: 24");
  ok(paperEl().textContent.indexOf("Attempt any 1 questions out of 2") >= 0, "counts: attempt-any scales proportionally (any 1 of 2)");

  // Both mode: the same chosen counts drive the bilingual paper
  doc.querySelector('input[name=lang][value=both]').click();
  ok($("patternBox").textContent.indexOf("Total Marks: 24") >= 0, "counts (Both): Maths 9 pattern total stays 24 after the language switch");
  $("genBtn").click();
  eq(paperEl().querySelectorAll(".opts").length, 10, "counts (Both): Maths 9 paper prints 10 MCQs");
  eq(sectionSubTexts("SECTION B").length, 6, "counts (Both): Maths 9 paper prints 6 short questions");
  eq(sectionSubTexts("SECTION C").length, 4, "counts (Both): Maths 9 paper prints 2 long questions × (a)/(b)");
  ok(paperEl().querySelector(".tmarks").textContent.indexOf("24") >= 0, "counts (Both): Maths 9 paper header Total Marks cell shows 24");
  doc.querySelector('input[name=lang][value=en]').click();

  // Intermediate (Maths 11): switching subject resets the counts to the new pattern
  gradeBtn(11).click();
  subjBtn("Mathematics").click();
  eq($("cntMcq").value, "20", "counts: Maths 11 MCQ input resets to pattern default 20");
  eq($("cntShort").value, "37", "counts: Maths 11 short input resets to pattern default 37 (12+12+13)");
  eq($("cntLong").value, "5", "counts: Maths 11 long input resets to pattern default 5");
  setCount("cntMcq", 10); setCount("cntShort", 6); setCount("cntLong", 2);
  // groups scale to 2/2/2 printed with attempts round(2×8/12)=1, round(2×8/12)=1, round(2×9/13)=1 → 3×1×2 = 6; long attempt round(2×3/5)=1 × 10 → total 10+6+10 = 26
  ok($("patternBox").textContent.indexOf("Total Marks: 26") >= 0, "counts: Maths 11 pattern total recomputes to 26");
  eq($("marksInp").value, "26", "counts: Total Marks field follows the recomputed total (26)");
  $("genBtn").click();
  eq(paperEl().querySelectorAll(".opts").length, 10, "counts: Maths 11 paper prints exactly 10 MCQs");
  eq(sectionSubTexts("SECTION B").length, 6, "counts: Maths 11 paper prints exactly 6 short questions (2+2+2)");
  eq(sectionSubTexts("SECTION C").length, 4, "counts: Maths 11 paper prints exactly 2 long questions × (a)/(b)");
  ok(paperEl().innerHTML.indexOf("Total Marks: 26") >= 0, "counts: Maths 11 paper header shows Total Marks: 26");
  doc.querySelector('input[name=lang][value=both]').click();
  $("genBtn").click();
  eq(paperEl().querySelectorAll(".opts").length, 10, "counts (Both): Maths 11 paper prints 10 MCQs");
  eq(sectionSubTexts("SECTION B").length, 6, "counts (Both): Maths 11 paper prints 6 short questions");
  ok(paperEl().querySelector(".tmarks").textContent.indexOf("26") >= 0, "counts (Both): Maths 11 paper header Total Marks cell shows 26");
  doc.querySelector('input[name=lang][value=en]').click();

  // Grades 1–2 banks carry no long questions → the Long input hides
  gradeBtn(1).click();
  subjBtn("Mathematics").click();
  eq($("cntLongWrap").style.display, "none", "counts: Long input hidden for Grade 1 (no longs at this level)");
  $("changeFlowBtn").click();

  /* ================= MCQ picker ================= */
  console.log("— MCQ picker —");
  gradeBtn(9).click();
  subjBtn("Mathematics").click();
  doc.querySelector('input[name=ptype][value=chapter]').click();
  let pkCards = doc.querySelectorAll("#chapList .chap");
  pkCards[0].querySelector("input[data-ch]").click();
  const bank9 = win.PG_BANKS["maths-9"];
  const ch1Pool = smartFilteredMcqs("maths-9", bank9.chapters[0]);
  ok(ch1Pool.length >= 10, "picker: Maths 9 Ch 1 smart-filtered pool is usable (" + ch1Pool.length + ")");
  eq($("pickCount").textContent, "0 selected of 15 MCQs", "picker: counter starts at 0 selected of 15");
  $("pickToggle").click();
  const pickLabelFor = q => [...doc.querySelectorAll("#pickList .pick-item")].find(l => l.querySelector(".pick-txt").textContent === q);
  const seenQ = new Set(), distinctPool = [];
  for (const m of ch1Pool) { if (!seenQ.has(m.q)) { seenQ.add(m.q); distinctPool.push(m); } }
  const pickTargets = [distinctPool[0], distinctPool[1], distinctPool[2]];
  ok(pickTargets.every(m => !!pickLabelFor(m.q)), "picker: lists the ticked chapter's MCQs (Smart-filtered pool)");
  const exOut1 = (((win.PG_SMART["maths-9"].chapters || {})["1"] || {}).exOut) || [];
  if (exOut1.length) {
    const removedQ = bank9.chapters[0].mcqs.find(m => m.e === exOut1[0]);
    ok(!!removedQ && !pickLabelFor(removedQ.q), "picker: Smart-removed exercise (" + exOut1[0] + ") MCQs are absent from the picker");
  }
  // pick in a non-pool order: 3rd target, 1st, 2nd — the paper must follow pick order
  const clickOrder = [pickTargets[2], pickTargets[0], pickTargets[1]];
  clickOrder.forEach(m => pickLabelFor(m.q).querySelector("input[data-pick]").click());
  eq($("pickCount").textContent, "3 selected of 15 MCQs", "picker: counter shows 3 selected of 15");
  $("genBtn").click();
  const secA = sectionSubTexts("SECTION A");
  eq(secA.length, Math.min(15, ch1Pool.length), "picker: paper MCQ total is right (" + Math.min(15, ch1Pool.length) + ")");
  ok(secA[0] === clickOrder[0].q && secA[1] === clickOrder[1].q && secA[2] === clickOrder[2].q,
    "picker: the 3 hand-picked MCQs appear first, in pick order");
  // auto-raise: drop the count below the number of picks — the count follows the picks
  setCount("cntMcq", 2);
  eq($("cntMcq").value, "3", "picker: count auto-raises to the number selected (3)");
  eq($("pickCount").textContent, "3 selected of 3 MCQs", "picker: counter follows the auto-raised count");
  $("genBtn").click();
  eq(paperEl().querySelectorAll(".opts").length, 3, "picker: paper prints exactly the 3 picked MCQs");
  ok(sectionSubTexts("SECTION A").join("|") === clickOrder.map(m => m.q).join("|"), "picker: paper is exactly the 3 picks, in pick order");
  // changing a topic clears the picks
  pkCards = doc.querySelectorAll("#chapList .chap");
  pkCards[0].querySelector("input[data-topic]:not([disabled])").click();
  eq($("pickCount").textContent.indexOf("0 selected"), 0, "picker: changing topics clears the picks");
  doc.querySelector('input[name=ptype][value=full]').click();

  /* ============ Single-language papers: no empty other-language boxes ============ */
  console.log("— Single-language layout (no empty other-language cells) —");
  gradeBtn(9).click();
  subjBtn("Mathematics").click();
  // English only
  $("genBtn").click();
  eq(paperEl().querySelectorAll(".sq-ur").length, 0, "EN paper: subjective table has NO Urdu cells");
  eq(paperEl().querySelectorAll(".lq-ur").length, 0, "EN paper: long table has NO Urdu cells");
  ok(paperEl().querySelectorAll(".sq-en").length > 0 && paperEl().querySelectorAll(".lq-en").length > 0, "EN paper: English cells present in Sections B and C");
  ok([...paperEl().querySelectorAll(".shortq .sq-en")].every(td => td.getAttribute("colspan") === "2"), "EN paper: each English short cell spans both middle columns");
  ok([...paperEl().querySelectorAll(".longq .lq-en")].every(td => td.getAttribute("colspan") === "2"), "EN paper: each English long cell spans both text columns");
  eq(paperEl().querySelectorAll(".q-ur").length + paperEl().querySelectorAll(".o-ur").length, 0, "EN paper: MCQ grid carries no Urdu statement/option lines");
  // Urdu only
  doc.querySelector('input[name=lang][value=ur]').click();
  $("genBtn").click();
  eq(paperEl().querySelectorAll(".sq-en").length, 0, "UR paper: subjective table has NO English cells");
  eq(paperEl().querySelectorAll(".lq-en").length, 0, "UR paper: long table has NO English cells");
  ok(paperEl().querySelectorAll(".sq-ur").length > 0 && paperEl().querySelectorAll(".lq-ur").length > 0, "UR paper: Urdu cells present in Sections B and C");
  ok([...paperEl().querySelectorAll(".shortq .sq-ur")].every(td => td.getAttribute("colspan") === "2"), "UR paper: each Urdu short cell spans both middle columns");
  ok([...paperEl().querySelectorAll(".longq .lq-ur")].every(td => td.getAttribute("colspan") === "2"), "UR paper: each Urdu long cell spans both text columns");
  // Both mode unchanged: side-by-side pairs remain
  doc.querySelector('input[name=lang][value=both]').click();
  $("genBtn").click();
  ok(paperEl().querySelectorAll(".sq-en").length > 0 && paperEl().querySelectorAll(".sq-ur").length > 0, "Both paper: subjective rows keep English + Urdu side by side");
  ok(paperEl().querySelectorAll(".lq-en").length > 0 && paperEl().querySelectorAll(".lq-ur").length > 0, "Both paper: long rows keep English + Urdu side by side");
  doc.querySelector('input[name=lang][value=en]').click();

  /* ============ Smart Syllabus toggle: ON filters, OFF restores the full book ============ */
  console.log("— Smart Syllabus toggle ON vs OFF (Maths 9) —");
  gradeBtn(9).click();
  subjBtn("Mathematics").click();
  doc.querySelector('input[name=ptype][value="chapter"]').click();
  const tgBank9 = win.PG_BANKS["maths-9"];
  const tgCh1 = tgBank9.chapters[0];
  const tgSmart1 = smartFilteredMcqs("maths-9", tgCh1).length;
  const tgEx13 = new Set(tgCh1.mcqs.filter(m => m.e === "1.3").map(m => m.q.replace(/\s+/g, " ").trim()));
  const tgPaperMcqs = () => [...paperEl().querySelectorAll(".mcq .stmt")].map(el => el.textContent.replace(/\s+/g, " ").trim());
  // Normalize selection state (earlier blocks leave chapState/topicState
  // behind): Ch 1 ticked with all its live topics on, every other chapter off.
  const tgChapBox = i => doc.querySelectorAll("#chapList .chap")[i].querySelector("input[data-ch]");
  if (!tgChapBox(0).checked) tgChapBox(0).click();
  for (let i = 1; i < tgBank9.chapters.length; i++) { const b = tgChapBox(i); if (b.checked && !b.disabled) b.click(); }
  doc.querySelectorAll("#chapList .chap")[0].querySelectorAll("input[data-topic]").forEach(t => { if (!t.disabled && !t.checked) t.click(); });
  let tgCards = doc.querySelectorAll("#chapList .chap");
  ok($("smartChk").checked, "toggle: Smart Syllabus starts ON (ticked by default)");
  eq(availMcqs(), tgSmart1, "toggle ON: available pool excludes Ex 1.3");
  setCount("cntMcq", 500);
  $("genBtn").click();
  ok(!tgPaperMcqs().some(t => tgEx13.has(t)), "toggle ON: paper contains NO Ex 1.3 question");
  $("smartChk").click(); // OFF
  eq(availMcqs(), tgCh1.mcqs.length, "toggle OFF: available pool is the FULL Ch 1 (Ex 1.3 back)");
  tgCards = doc.querySelectorAll("#chapList .chap");
  ok(tgCards[7].className.indexOf("out") < 0 && !tgCards[7].querySelector("input[data-ch]").disabled,
    "toggle OFF: Ch 8 (Logic) is no longer marked out and can be ticked");
  $("genBtn").click();
  ok(tgPaperMcqs().some(t => tgEx13.has(t)), "toggle OFF: Ex 1.3 questions appear in the paper again");
  $("smartChk").click(); // ON again
  tgCards = doc.querySelectorAll("#chapList .chap");
  ok(tgCards[7].className.indexOf("out") >= 0 && tgCards[7].querySelector("input[data-ch]").disabled,
    "toggle ON again: Ch 8 (Logic) marked out + disabled again");
  eq(availMcqs(), tgSmart1, "toggle ON again: pool back to the smart-filtered size");
  doc.querySelector('input[name=ptype][value="full"]').click();

  /* ================= Editable overrides still work ================= */
  console.log("— Editable overrides —");
  gradeBtn(11).click();
  subjBtn("Mathematics").click();
  $("marksInp").value = "55";
  $("marksInp").dispatchEvent(new win.Event("input", { bubbles: true }));
  $("genBtn").click();
  ok(paperEl().innerHTML.indexOf("Total Marks: 55") >= 0, "hand-edited Total Marks (55) overrides the pattern on the paper");

  $("changeFlowBtn").click();
  ok(vis("booksCard") && !vis("setupCard") && !vis("patternCard"), "Change Grade/Subject returns to the Books step");
}
