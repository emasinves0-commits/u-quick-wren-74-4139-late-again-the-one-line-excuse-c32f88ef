import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

const entry =
  "Sorry I'm late — a seagull stole my office badge off my tray, and security made me sign in as my own guest for 20 minutes.";

function validateExcuse(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < MIN_CHARS || trimmed.length > MAX_CHARS) {
    throw new Error(`entry length ${trimmed.length} outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const sentences = trimmed.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  if (sentences.length > 1) {
    throw new Error("entry must be one sentence");
  }
}

function assembleExcuse(text: string): string {
  return text.trim() + "\n";
}

function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, text, { encoding: "utf8" });
  chmodSync(path, 0o644);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validateExcuse(entry);
writeEntry(outDir, assembleExcuse(entry));
