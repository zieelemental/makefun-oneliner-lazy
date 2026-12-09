import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Lazy One-Liner — u-pad1221-the-funniest-lazy-one-liner-f1153ad7
//
// Why this line is funny: the setup asks a smart speaker for motivation,
// and the twist is that even the machine gives up on me — it pauses,
// then plays a lullaby. The joke lands because the laziest thing in the
// room turns out not to be me, but the device that was supposed to fix me.
// At 74 characters it is one tight line: setup, beat, punchline, nothing extra.
const LINE =
  "I asked my smart speaker for motivation. It paused, then played a lullaby.";

// The entry is exactly one line, no trailing newline, so the gate reads
// 74 characters of UTF-8 text — one joke, nothing else.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
