// Cerita Pendek Terbaik untuk Animasi AI — entri @ronasika.
// Program ini menulis satu cerita pendek (<= 1000 karakter) ke /output/entry.txt.
// Cerita ditulis tangan untuk kompetisi ini: satu adegan berbusur, premis orisinal
// (siaran radio dari masa lalu yang tertangkap alat bantu dengar bekas), dengan
// detail waktu/angka spesifik dan emosi yang lahir dari tindakan, bukan pernyataan.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Judul + cerita, dihitung agar totalnya di bawah batas 1000 karakter.
const STORY = `Siaran 21.07

Alat bantu dengar bekas yang dibeli Pak Harun di pasar loak seharga dua puluh ribu menangkap siaran yang tak ada di dial mana pun: jarum radio bergetar di antara dua stasiun kosong, lalu penyiar berkata, "Permintaan dari Bapak Harun, untuk istrinya yang baru melahirkan."

Itu suaranya sendiri. Lima puluh tiga tahun yang lalu.

Setiap malam pukul 21.07 — jam putrinya lahir, 14 Februari 1973 — Harun duduk di beranda, di bawah lampu pijar yang dikerumuni ngengat, memutar kenop volume yang berderit, dan mendengarkan dirinya yang muda meminta lagu untuk Lastri, istrinya yang tiada dua puluh tahun.

Malam ini siaran itu berubah. "Bapak Harun," kata penyiar, "ada yang menitip pesan." Lalu suara Lastri, muda dan jernih: "Terima kasih sudah menjaga anak kita."

Harun menekan alat itu ke telinganya. Untuk pertama kali dalam dua puluh tahun, ia menjawab: "Sama-sama, Sayang. Anak kita sudah besar." Lalu ia melepasnya perlahan, seperti menutup pintu kamar anak yang sudah tidur.`;

// Batas gate dari RULES.txt: UTF-8, 1..1000 karakter, bukan hanya spasi.
const MAX_CHARS = 1000;

function validate(text: string): void {
  if (text.length < 1) {
    throw new Error("Cerita kosong.");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `Cerita ${text.length} karakter, melebihi batas ${MAX_CHARS}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Cerita hanya berisi spasi.");
  }
  // Cerita utuh: harus punya pembuka, konflik/putaran, dan penutup yang mendarat.
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
  if (paragraphs.length < 4) {
    throw new Error(
      `Cerita hanya ${paragraphs.length} paragraf; butuh minimal 4 untuk busur lengkap.`,
    );
  }
}

function main(): void {
  validate(STORY);

  // Grader menjalankan program di sandbox read-only kecuali /output.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, STORY, "utf8");

  console.log(`entry.txt ditulis: ${STORY.length} karakter ke ${outPath}`);
}

main();
