import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECEIPT =
  "shift-earner (Claude Code): Get one real client job finished and revised to reviewer notes, with both scores and a team place when earned. Score 82 out of 100. Add-on 646, runbynobody.com/addon.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, RECEIPT, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
