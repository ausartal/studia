"""Menyusun data.js untuk situs belajar dari sumber Markdown, kasus, dan bank soal.
Jalankan:  python build.py   (dari folder site/)
Jalankan dulu ../bank/build_bank.py bila bank soal berubah.
"""
import importlib.util
import json
import pathlib

here = pathlib.Path(__file__).resolve().parent
root = here.parent  # Belajar/


def read(p):
    return pathlib.Path(p).read_text(encoding="utf-8").replace("\r\n", "\n")


def java_files(folder):
    return [{"file": f.name, "code": read(f)} for f in sorted(pathlib.Path(folder).glob("*.java"))]


# ---- materi
materi = []
for f in sorted((root / "materi").glob("*.md")):
    text = read(f)
    first = text.split("\n", 1)[0].lstrip("# ").strip()
    materi.append({"id": f.stem, "judul": first, "md": text})

# ---- kasus
kasus_meta = {
    "K1": ("Janji Temu Klinik Gigi", "Bloaters"),
    "K2": ("Kasir Kafe", "Object-Orientation Abusers"),
    "K3": ("Toko Buku Online", "Change Preventers"),
    "K4": ("Peminjaman Perpustakaan", "Couplers"),
    "K5": ("Stok Toko Kelontong", "Dispensables"),
}
kasus = []
for k, (judul, kategori) in kasus_meta.items():
    d = root / "kasus" / k
    kasus.append({
        "id": k, "judul": judul, "kategori": kategori,
        "soal": read(d / "soal.md"), "kunci": read(d / "kunci.md"),
        "diagram": read(d / "diagram.mmd"),
        "before": read(d / "before.txt").rstrip("\n"),
        "orig": java_files(d / "orig"), "sol": java_files(d / "sol"),
    })

# ---- bank soal dan smell
bank = json.loads(read(root / "bank" / "bank.json"))
spec = importlib.util.spec_from_file_location("smells", root / "bank" / "src" / "smells.py")
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)

data = {"materi": materi, "kasus": kasus, "bank": bank, "smells": mod.SMELLS}
(here / "data.js").write_text("window.DATA = " + json.dumps(data, ensure_ascii=False) + ";\n", encoding="utf-8")
print("data.js", (here / "data.js").stat().st_size // 1024, "KB;",
      len(materi), "bab,", len(kasus), "kasus,", len(bank["isian"]), "isian,", len(mod.SMELLS), "smell")
