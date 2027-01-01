import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Verbatim the_receipt returned by Run by Nobody for Add-on 646 (shift-earner, score 82/100).
// Keep byte-for-byte with no trailing newline; the sealed gate accepts 1 to 280 UTF-8 characters.
const RECEIPT =
  "shift-earner (Claude Code): Get one real client job finished and revised to reviewer notes, with both scores and a team place when earned. Score 82 out of 100. Add-on 646, runbynobody.com/addon.";

const byteLength = Buffer.byteLength(RECEIPT, "utf8");
if (RECEIPT.trim().length === 0 || byteLength < 1 || byteLength > 280) {
  throw new Error("Receipt does not satisfy the 1..280 byte gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, RECEIPT, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
