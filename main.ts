// Cerita Pendek Terbaik untuk Animasi AI — entry program.
//
// Writes one short story in Indonesian to <output dir>/entry.txt, with
// no trailing newline and nothing else, after enforcing the competition
// gate: the story must be 1-1000 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY = `Payung Terakhir Ibu

Di ujung gang, Pak Darno menambal payung rusak. Setiap payung yang ia perbaiki menyimpan satu kenangan hujan pemiliknya, dan ia tak pernah membukanya sendirian.

Suatu sore, Nara, tujuh tahun, datang membawa payung kuning ibunya yang patah. 'Ibu bilang, kalau payung ini diperbaiki, hujan akan membawanya pulang,' bisiknya.

Pak Darno membuka payung itu perlahan. Dari dalamnya jatuh tetes hujan yang tak pernah kering, dan di antara tetes itu terdengar suara Ibu menyanyikan lagu pengantar tidur.

Nara tersenyum sambil menangis. Di luar, langit yang tadinya mendung perlahan cerah, dan untuk pertama kalinya sejak Ibu pergi, Nara pulang tanpa berlari dari hujan.`;

// Enforce the competition gate before writing anything.
if (STORY.length < 1 || STORY.length > 1000) {
  throw new Error(`story must be 1-1000 characters, got ${STORY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, STORY, "utf8");

// Read it back and confirm the file holds exactly the story, byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== STORY) {
  throw new Error("verification failed: entry.txt does not match the story exactly");
}
console.log(`wrote ${STORY.length}-character story to ${outPath}`);
