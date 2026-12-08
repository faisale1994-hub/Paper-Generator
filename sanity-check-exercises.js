/* Extension checks: authoritative exercise lists + complete bank coverage.
   Run AFTER harness.js checks (separate DOM, same setup). */
const fs = require("fs");
const { JSDOM } = require("jsdom");

const HTML = fs.readFileSync(require("path").join(__dirname, "index.html"), "utf8");
let pass = 0, fail = 0;
function ok(cond, name) {
  if (cond) { pass++; console.log("  PASS  " + name); }
  else { fail++; console.log("  FAIL  " + name); }
}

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

win.addEventListener("load", () => setTimeout(run, 300));

function run() {
  console.log("== data-level completeness (all 6 banks) ==");
  const banks = win.PG_BANKS, sl = win.PG_SL, ex = win.PG_EXERCISES;
  ok(!!ex, "PG_EXERCISES loaded");
  let totalEx = 0;
  for (const key of Object.keys(ex)) {
    const bank = banks[key];
    ok(!!bank, key + ": bank exists");
    if (!bank) continue;
    // merge SL like getBank() does
    const merged = bank.chapters.map(ch => {
      const s = (sl[key] || {})[String(ch.n)] || { short: [], long: [] };
      return { n: ch.n, mcqs: ch.mcqs, short: s.short || [], long: s.long || [] };
    });
    for (const ch of merged) {
      const want = (ex[key][String(ch.n)] || []).map(e => e.t);
      totalEx += want.length;
      // topic list from data = authoritative list
      const mcqTags = [...new Set(ch.mcqs.map(m => m.e))];
      // every authoritative exercise has MCQs > 0
      for (const t of want) {
        const c = ch.mcqs.filter(m => m.e === t).length;
        ok(c > 0, key + " Ch " + ch.n + " Ex " + t + ": MCQs = " + c + " (> 0)");
        const sc = ch.short.filter(s => s && typeof s === "object" && s.e === t).length;
        ok(sc >= 3, key + " Ch " + ch.n + " Ex " + t + ": shorts = " + sc + " (>= 3)");
      }
      // no orphan MCQ tags outside the authoritative list
      for (const t of mcqTags) ok(want.includes(t), key + " Ch " + ch.n + ": no orphan MCQ tag " + t);
      // every short is an exercise-tagged object with a listed tag
      for (const s of ch.short) {
        ok(s && typeof s === "object" && want.includes(s.e),
           key + " Ch " + ch.n + ": short tagged with listed exercise (" + (s && s.e) + ")");
      }
      // chapter total = sum of topic counts
      const sum = want.reduce((a, t) => a + ch.mcqs.filter(m => m.e === t).length, 0);
      ok(sum === ch.mcqs.length, key + " Ch " + ch.n + ": header total " + ch.mcqs.length + " = topic sum " + sum);
    }
  }
  console.log("  total authoritative exercises checked: " + totalEx);

  console.log("== page-level topic lists ==");
  const subjBtn = name => [...doc.querySelectorAll("#subjGrid .subj-btn")].find(b => b.textContent.indexOf(name) === 0);
  const gradeBtn = g => [...doc.querySelectorAll("#gradeGrid .grade-btn")].find(b => b.textContent === "Grade " + g);
  const topicsOf = i => [...doc.querySelectorAll("input[data-tch='" + i + "']")].map(x => x.getAttribute("data-topic"));

  // Maths 12 (grade 12): chapter topic lists must equal the authoritative lists
  gradeBtn(12).click();
  subjBtn("Mathematics").click();
  const bank12 = win.PG_BANKS["maths-12"];
  bank12.chapters.forEach((ch, i) => {
    const want = win.PG_EXERCISES["maths-12"][String(ch.n)].map(e => e.t);
    const got = topicsOf(i);
    ok(JSON.stringify(got) === JSON.stringify(want),
       "page: Maths 12 Ch " + ch.n + " topics = " + JSON.stringify(got));
  });
  ok(!topicsOf(1).includes("2.7"), "page: Maths 12 Ch 2 has NO Ex 2.7 (Sunny's printing)");
  ok(topicsOf(7).includes("8.4"), "page: Maths 12 Ch 8 lists Ex 8.4");
  // header count equals sum of topic counts (Maths 12 Ch 1)
  {
    const ch = bank12.chapters[0];
    const sum = win.PG_EXERCISES["maths-12"]["1"].reduce((a, e) => a + ch.mcqs.filter(m => m.e === e.t).length, 0);
    const m = new RegExp("^(\\d+) MCQs").exec($("chapCnt0").textContent);
    ok(m && +m[1] === sum && sum === ch.mcqs.length, "page: Maths 12 Ch 1 header count = topic sum = " + sum);
  }
  // no "bank coming" placeholder text anywhere
  ok(doc.body.textContent.indexOf("bank coming") < 0, "page: no 'bank coming' placeholder text");
  // Smart ON: removed exercises are listed but disabled (Maths 12: 8.4, 11.3)
  if (!$("smartChk").checked) $("smartChk").click(); // Smart is ON by default; ensure ON
  {
    const t84 = doc.querySelector("input[data-tch='7'][data-topic='8.4']");
    ok(!!t84 && t84.disabled, "smart ON: Maths 12 Ex 8.4 listed + disabled");
    const t113 = doc.querySelector("input[data-tch='10'][data-topic='11.3']");
    ok(!!t113 && t113.disabled, "smart ON: Maths 12 Ex 11.3 listed + disabled");
  }
  // (Smart left ON — the untick check below works either way)
  // Untick one topic: MCQ pool AND short pool both shrink (Maths 12 Ch 3, Ex 3.1)
  {
    const before = $("patternBox").textContent;
    const t = doc.querySelector("input[data-tch='2'][data-topic='3.1']");
    t.click();
    const after = $("patternBox").textContent;
    const bm = /(\d+) MCQs, (\d+) short/.exec(before), am = /(\d+) MCQs, (\d+) short/.exec(after);
    ok(bm && am && +am[1] < +bm[1], "untick Ex 3.1: MCQ pool shrinks " + (bm && bm[1]) + " -> " + (am && am[1]));
    ok(bm && am && +am[2] < +bm[2], "untick Ex 3.1: short pool shrinks " + (bm && bm[2]) + " -> " + (am && am[2]));
    t.click();
  }
  // Statistics 12 (grade 12): Ch 13 lists 7 exercises incl. 13.6 + 13.7 (Objective)
  subjBtn("Statistics").click();
  {
    const got = topicsOf(3);
    ok(JSON.stringify(got) === JSON.stringify(["13.1","13.2","13.3","13.4","13.5","13.6","13.7"]),
       "page: Stats 12 Ch 13 topics = " + JSON.stringify(got));
    const lbl = [...doc.querySelectorAll("label.topic")].map(l => l.textContent).join(" ");
    ok(lbl.indexOf("Ex 13.7 (Objective)") >= 0, "page: Ex 13.7 labelled Objective");
  }
  console.log("\nRESULT2: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
}
