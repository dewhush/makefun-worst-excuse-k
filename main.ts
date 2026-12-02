// Worst-excuse entry: one line, filed under k.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir: string = "/output";
mkdirSync(outDir, { recursive: true });

const excuse: string =
  "Sorry, my thumbs filed for divorce mid-paragraph and 'k' was the only asset they could agree to split.";

writeFileSync(`${outDir}/entry.txt`, excuse, "utf8");

// Custody of the other 25 letters is still pending in court.
