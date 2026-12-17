// The Funniest Three-Word Production Outage Alert — entry for make.fun
// Writes one three-word outage alert with a parenthetical reason to
// entry.txt. Gate: 1-140 chars.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The alert reads like a real pager line, then the reason turns it:
// the database locked everyone out by rotating its own credentials
// at 3 a.m. and telling nobody — countable time, no explained joke.
const ENTRY =
  "Database Forgot Password (it rotated its own credentials at 3 a.m. and told nobody)";

const MAX_CHARS = 140;
const MIN_CHARS = 1;
function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0 || text.endsWith("\n")) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} non-whitespace chars, got ${n}`);
  }
  // Exactly three words before the parenthetical reason.
  const head = text.split(" (")[0];
  if (head.split(" ").length !== 3) throw new Error(`alert must be three words, got: ${head}`);
  if (!text.endsWith(")")) throw new Error("entry must end with the parenthetical reason");
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY || written.endsWith("\n")) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
