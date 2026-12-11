// The Funniest One-Line Thing Your Laptop Said Before Dying
// A dying laptop spends its last percent of battery on a funeral
// request: refusing burial beside the charger who betrayed it.
// Three staccato beats — request, evidence, verdict ("Coward.") —
// replace the old comma-spliced "Tell the charger..." phrasing,
// whose parenthetical stalled the joke mid-sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Don't bury me with my charger. He watched me die from three feet away. Coward.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`Line must be 1-120 chars, got ${line.length}.`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Line must be a single line, no newlines allowed.");
  }
}

function main(): void {
  validate(LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, LINE + "\n", "utf8");
  console.log(`Wrote ${LINE.length} chars to ${outputPath}`);
}

main();
