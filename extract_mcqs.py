#!/usr/bin/env python3
"""Extract MCQ banks from the MathsGuru site index.html into paper-generator data files.

v2 (2026-12-08): COMPLETE extraction — no per-chapter cap. Every exercise-wise
MCQ set on the site is taken in full, tagged per exercise (`e`).

Maths 12 note: Sunny's current printing has NO Exercise 2.7 (Ch 2 = Ex 2.1–2.6,
confirmed by Sunny from his own book, 2026-12-08). The site data (built from the
older printing) still carries 35 MCQs tagged "2.7"; they are EXCLUDED here so
they can never leak into a paper for the current printing. The discrepancy is
recorded in the README.
"""
import json, re, sys, os

SRC = os.path.expanduser("~/workspace/ts-spaces/maths-website/index.html")
OUT = os.path.expanduser("~/workspace/paper-generator/data")
os.makedirs(OUT, exist_ok=True)

data = open(SRC, encoding="utf-8", errors="replace").read()

def extract(varname):
    i = data.find("var " + varname + " =")
    if i < 0:
        i = data.find(varname + " =")
    assert i >= 0, varname
    start = data.find("[", i)
    depth = 0
    in_str = False
    esc = False
    for j in range(start, len(data)):
        c = data[j]
        if in_str:
            if esc: esc = False
            elif c == "\\": esc = True
            elif c == '"': in_str = False
        else:
            if c == '"': in_str = True
            elif c == "[": depth += 1
            elif c == "]":
                depth -= 1
                if depth == 0:
                    return json.loads(data[start:j+1])
    raise ValueError("no end " + varname)

BOOKS = {
    ("maths", 9):  "MCQ_BOOK_9",
    ("maths", 10): "MCQ_BOOK_10",
    ("maths", 11): "MCQ_BOOK_11",
    ("maths", 12): "MCQ_BOOK",
    ("stats", 11): "STATS11_MCQ_BOOK",
    ("stats", 12): "STATS12_MCQ_BOOK",
}

# Exercises that do not exist in the current printing (Sunny, 2026-12-08).
EXCLUDE = {("maths", 12): {"2.7"}}

summary = {}
for (subj, cls), var in BOOKS.items():
    try:
        book = extract(var)
    except Exception as e:
        print(f"!! {var}: {e}")
        continue
    chapters = []
    total = 0
    excluded = 0
    for unit in book:
        qs = []
        for ex in unit.get("exercises", []):
            tag = ex.get("ex", "")
            if tag in EXCLUDE.get((subj, cls), set()):
                excluded += len(ex.get("qs", []))
                continue
            for q in ex.get("qs", []):
                if len(q.get("o", [])) >= 2 and "q" in q and "a" in q:
                    qs.append({"q": q["q"], "o": q["o"], "a": q["a"], "e": tag})
        total += len(qs)
        chapters.append({"n": unit.get("unit"), "title": unit.get("name", ""), "mcqs": qs})
    key = f"{subj}-{cls}"
    bank = {"subject": subj, "class": cls, "chapters": chapters}
    fname = f"bank-{key}.js"
    with open(os.path.join(OUT, fname), "w", encoding="utf-8") as f:
        f.write(f"/* Paper Generator bank: {subj} class {cls} — COMPLETE exercise-wise MCQs extracted from MathsGuru site data (no cap). Short/Long questions live in bank-{key}-sl.js */\n")
        f.write(f"window.PG_BANKS = window.PG_BANKS || {{}};\n")
        f.write(f"window.PG_BANKS['{key}'] = ")
        f.write(json.dumps(bank, ensure_ascii=False))
        f.write(";\n")
    summary[key] = (len(chapters), total, excluded, [(c["n"], c["title"], len(c["mcqs"])) for c in chapters])

for k, (nch, tot, exc, chs) in summary.items():
    print(f"\n== {k}: {nch} chapters, {tot} MCQs" + (f" (excluded {exc})" if exc else ""))
    for n, t, c in chs:
        print(f"   Ch {n}: {t} ({c})")
