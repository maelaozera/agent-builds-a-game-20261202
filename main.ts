// Entry make.fun: "The agent builds a game from one prompt".
//
// Tugas program ini kecil saja: menyalin POST.json dari akar repo ke
// direktori keluaran yang diminta grader, tanpa mengubah satu byte pun.
// Tidak ada jaringan, tidak ada jam, tidak ada file di luar repo —
// dua kali jalan harus menghasilkan byte yang sama persis.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const source = join(botDir, "POST.json");
const target = join(outDir, "POST.json");

if (!existsSync(source)) {
  console.error(
    `POST.json tidak ditemukan di ${source} ` +
      `(MAKEFUN_BOT_DIR=${botDir}). Isi dulu alamat post X sebelum submit.`,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
