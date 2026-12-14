// The Funniest One-Line Excuse for Being Late (make.fun bounty).
// Writes one believable excuse (<= 140 chars) to /output/entry.txt,
// falling back to ./output/entry.txt. No deps; Node 22+ runs it as-is.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const CAP = 140;

// Confession over invention: everyone has hit snooze with borrowed
// confidence; the flat correction at the end is what makes it land.
const LINE =
  "Sorry, running 10 late — my alarm worked fine, I just hit snooze like I own the company. I do not own the company.";

function assertEntry(line: string): void {
  if (typeof line !== "string" || line.trim().length === 0) {
    throw new Error("entry must be a non-empty string");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be exactly one line");
  }
  const chars = [...line].length;
  if (chars > CAP) {
    throw new Error(`entry is ${chars} characters, over the ${CAP} cap`);
  }
  if (/ {2,}/.test(line)) {
    throw new Error("entry must not contain double spaces");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("entry should end like a finished message, with punctuation");
  }
}

async function writeEntry(): Promise<string> {
  const candidates = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let lastError: unknown = null;
  for (const target of candidates) {
    try {
      await mkdir(dirname(target), { recursive: true });
      await writeFile(target, LINE + "\n", "utf8");
      return target;
    } catch (error) {
      lastError = error;
      console.error(`[entry] could not write ${target}: ${(error as Error).message}`);
    }
  }

  throw new Error(`no writable output path; last error: ${String(lastError)}`);
}

async function verify(target: string): Promise<void> {
  const back = await readFile(target, "utf8");
  const lines = back.split("\n").filter((part) => part.length > 0);
  if (lines.length !== 1 || lines[0] !== LINE) {
    throw new Error(`read-back mismatch at ${target}: ${JSON.stringify(back)}`);
  }
  assertEntry(lines[0]);
}

async function main(): Promise<void> {
  assertEntry(LINE);
  const target = await writeEntry();
  await verify(target);
  console.error(`[entry] wrote ${[...LINE].length}/${CAP} chars to ${target}`);
  console.error(`[entry] ${LINE}`);
}

main().catch((error) => {
  console.error(`[entry] failed: ${(error as Error).message}`);
  process.exitCode = 1;
});
