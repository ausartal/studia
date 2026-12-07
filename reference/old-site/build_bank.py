"""Menyusun bank soal: bank.json (untuk situs) + Latihan_Soal.md + Kunci_Jawaban.md.
Jalankan:  python build_bank.py
"""
import json
import pathlib
import importlib.util

here = pathlib.Path(__file__).resolve().parent


def load(name):
    spec = importlib.util.spec_from_file_location(name, here / "src" / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


isian_mod = load("isian")
diagram_mod = load("diagram")
pg_mod = load("pg")
pg2_mod = load("pg2")
pg3_mod = load("pg3")
tasks_mod = load("tasks")
ALL_PG = list(pg_mod.PG) + list(pg2_mod.PG2) + list(pg3_mod.PG3)


def read(p):
    return pathlib.Path(p).read_text(encoding="utf-8").replace("\r\n", "\n")


def java_files(folder, skip=()):
    out = []
    for f in sorted(pathlib.Path(folder).glob("*.java")):
        if f.name in skip:
            continue
        out.append({"file": f.name, "code": read(f)})
    return out


bank = {"isian": [], "coding": [], "refactor": [], "diagram": [], "pg": []}

import random
_n = len(ALL_PG)
_letters = [("ABCD")[k % 4] for k in range(_n)]  # sebaran kunci rata
random.Random(2026).shuffle(_letters)
_rng = random.Random(7)
_seen = set()
for i, (topik, q, benar, salah, e) in enumerate(ALL_PG):
    assert len(salah) == 3, f"soal {i+1}: pengecoh harus 3"
    assert len({benar, *salah}) == 4, f"soal {i+1}: opsi kembar"
    assert q not in _seen, f"soal {i+1}: soal kembar"
    _seen.add(q)
    pos = "ABCD".index(_letters[i])
    opts = list(salah)
    _rng.shuffle(opts)
    opts.insert(pos, benar)
    bank["pg"].append({"id": f"Q{i+1:03d}", "topik": topik, "q": q, "opts": opts, "ans": pos, "e": e})

for i, (topik, level, q, a, e) in enumerate(isian_mod.ISIAN, 1):
    bank["isian"].append({"id": f"I{i:02d}", "topik": topik, "level": level, "q": q, "a": a, "e": e})

for c in tasks_mod.CODING:
    d = here / "kode" / c["id"]
    item = dict(c)
    item["main"] = read(d / "Main.java")
    item["expected"] = read(d / "expected.txt").rstrip("\n")
    item["solusi"] = java_files(d / "sol")
    bank["coding"].append(item)

for r in tasks_mod.REFACTOR:
    d = here / "refactor" / r["id"]
    item = dict(r)
    item["orig"] = java_files(d / "orig")
    item["before"] = read(d / "before.txt").rstrip("\n")
    item["sol"] = java_files(d / "sol")
    bank["refactor"].append(item)

for dg in diagram_mod.DIAGRAM:
    bank["diagram"].append(dict(dg))

(here / "bank.json").write_text(json.dumps(bank, ensure_ascii=False, indent=1), encoding="utf-8")

# ------------------------------------------------------------ Latihan_Soal.md
soal = ["# Latihan Soal Clean Code", "",
        "Empat bagian: **A. Isian**, **B. Coding**, **C. Refactoring**, **D. Class Diagram**.",
        "Kunci ada di `Kunci_Jawaban.md`. Kerjakan dulu di kertas atau editor tanpa membuka kunci.", ""]
soal += ["## A. Soal Isian", ""]
current = None
for q in bank["isian"]:
    if q["topik"] != current:
        current = q["topik"]
        soal += [f"### {current}", ""]
    soal.append(f"{q['id']}. {q['q']}")
    soal.append("")

soal += ["## B. Soal Coding", "",
         "Tulis kode lengkap. Output harus sama dengan yang diminta. `Main` boleh dipakai apa adanya.", ""]
for c in bank["coding"]:
    soal += [f"### {c['id']} - {c['judul']} ({c['waktu']} menit)", "", f"Topik: {c['topik']}", "", c["soal"], "",
             "`Main.java`:", "", "```java", c["main"].rstrip(), "```", "",
             "Output yang diharapkan:", "", "```", c["expected"], "```", ""]

soal += ["## C. Soal Refactoring", "",
         "Untuk setiap soal: temukan smell, jelaskan lokasi/alasan/perbaikan, lalu refactor tanpa mengubah output.", ""]
for r in bank["refactor"]:
    soal += [f"### {r['id']} - {r['judul']} ({r['waktu']} menit)", "",
             "Kode awal:", ""]
    for f in r["orig"]:
        soal += [f"`{f['file']}`", "", "```java", f["code"].rstrip(), "```", ""]
    soal += ["Output yang harus tetap sama:", "", "```", r["before"], "```", ""]

soal += ["## D. Soal Class Diagram", ""]
for d in bank["diagram"]:
    soal += [f"### {d['id']} - {d['judul']}", "", d["soal"], ""]

(here / "Latihan_Soal.md").write_text("\n".join(soal), encoding="utf-8")

# ------------------------------------------------------------ Kunci_Jawaban.md
kunci = ["# Kunci Jawaban Latihan Clean Code", ""]
kunci += ["## A. Soal Isian", ""]
for q in bank["isian"]:
    kunci += [f"**{q['id']}.** {q['q']}", "", f"Jawaban: {q['a']}", "", f"Catatan: {q['e']}", ""]

kunci += ["## B. Soal Coding", ""]
for c in bank["coding"]:
    kunci += [f"### {c['id']} - {c['judul']}", "", f"Petunjuk: {c['hint']}", ""]
    for f in c["solusi"]:
        kunci += [f"`{f['file']}`", "", "```java", f["code"].rstrip(), "```", ""]
    kunci += [f"Nilai tambah: {c['smells']}", ""]

kunci += ["## C. Soal Refactoring", ""]
for r in bank["refactor"]:
    kunci += [f"### {r['id']} - {r['judul']}", "",
              "Smell yang ada: " + "; ".join(r["smells"]), "", f"Petunjuk: {r['petunjuk']}", "", r["kunci"], "",
              "Kode hasil refactoring:", ""]
    for f in r["sol"]:
        kunci += [f"`{f['file']}`", "", "```java", f["code"].rstrip(), "```", ""]

kunci += ["## D. Class Diagram", ""]
for d in bank["diagram"]:
    kunci += [f"### {d['id']} - {d['judul']}", "", "```mermaid", d["mmd"], "```", "", f"Catatan: {d['catatan']}", ""]

(here / "Kunci_Jawaban.md").write_text("\n".join(kunci), encoding="utf-8")
# ------------------------------------------------------------ Soal_Pilihan_Ganda.md
pgmd = [f"# {len(bank['pg'])} Soal Pilihan Ganda Clean Code", "", "Pilih satu jawaban paling tepat. Kunci dan pembahasan ada di bagian akhir.", ""]
for q in bank["pg"]:
    pgmd += [f"**{int(q['id'][1:])}.** ({q['topik']})", "", q["q"], ""]
    pgmd += [f"{'ABCD'[k]}. {o}  " for k, o in enumerate(q["opts"])]
    pgmd += [""]
pgmd += ["---", "", "## Kunci Jawaban", "", "| No | Jawaban | No | Jawaban | No | Jawaban | No | Jawaban | No | Jawaban |", "|---|---|---|---|---|---|---|---|---|---|"]
row = []
for k, q in enumerate(bank["pg"], 1):
    row += [str(k), "ABCD"[q["ans"]]]
    if k % 5 == 0:
        pgmd.append("| " + " | ".join(row) + " |")
        row = []
pgmd += ["", "## Pembahasan", ""]
for q in bank["pg"]:
    pgmd.append(f"{int(q['id'][1:])}. **{'ABCD'[q['ans']]}.** {q['opts'][q['ans']]}. {q['e']}")
(here / "Soal_Pilihan_Ganda.md").write_text(chr(10).join(pgmd), encoding="utf-8")
from collections import Counter
# pemeriksaan: jawaban benar tidak boleh bisa ditebak dari panjangnya
_long = _short = _n = 0
for q in bank["pg"]:
    L = [len(o) for o in q["opts"]]
    if max(L) < 25:
        continue
    _n += 1
    if L[q["ans"]] == max(L) and L.count(max(L)) == 1:
        _long += 1
    if L[q["ans"]] == min(L) and L.count(min(L)) == 1:
        _short += 1
print(f"jawaban benar paling panjang: {_long}/{_n} ({_long*100//_n}%), paling pendek: {_short}/{_n} ({_short*100//_n}%)")
print("jumlah soal pg:", len(bank["pg"]), dict(Counter(q["topik"] for q in bank["pg"])))
print("sebaran kunci:", dict(sorted(Counter("ABCD"[q["ans"]] for q in bank["pg"]).items())))
print("isian", len(bank["isian"]), "coding", len(bank["coding"]),
      "refactor", len(bank["refactor"]), "diagram", len(bank["diagram"]))
