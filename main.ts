// Cerita Pendek untuk Animasi AI — one complete short story in Indonesian.
// The program writes the story text to <output>/entry.txt (UTF-8, 1-1000 chars).
// Draft text (tournament winner, pending independent judge pick): C04.
// Final text (revised C04, independent judge #1 + internal tournament #1): C04-rev.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const STORY = `Mang Udin mengayuh becak tuanya menyusuri kota yang tak lagi mengenal becak. Penumpang terakhirnya hari itu seorang anak kecil yang tersesat, menangis di depan toko yang sudah tutup. Udin mengantarnya pulang tanpa dibayar, melewati gang-gang yang ia hafal sejak muda. Di depan sebuah rumah berpagar hijau, anak itu berlari masuk, dan di dinding ruang tamu tergantung foto seorang pemuda berseragam becak. Udin menatap foto itu lama. Itu dirinya, tiga puluh tahun lalu. Ibu anak itu keluar, menatap Udin, lalu berkata, "Ayah?" Malam itu, untuk pertama kalinya setelah dua puluh tahun, Udin makan malam di rumah anaknya sendiri.`;

function main(): void {
  // Gate: 1-1000 characters, not only whitespace, one complete story.
  const chars = [...STORY].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`story length ${chars} is outside the 1-1000 gate`);
  }
  if (STORY.trim().length === 0) {
    throw new Error("story must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, STORY, "utf8");
  chmodSync(outPath, 0o644);
  console.log(`wrote ${outPath} (${chars} chars)`);
}

main();
