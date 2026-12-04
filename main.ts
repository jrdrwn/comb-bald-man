import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Your golden retriever sheds a second dog every spring, sir — this comb takes it off him in minutes, $5, and you finally get to keep a comb in the house.";

// The gate allows 1-199 characters, a single line, not only white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry must be 1-199 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

if (process.argv.includes("--verify")) {
  const singleLine = !LINE.includes("\n");
  const ok =
    chars >= 1 && chars <= 199 && LINE.trim().length > 0 && singleLine;
  console.log(`line: ${LINE}`);
  console.log(`chars: ${chars} (gate 1-199)`);
  console.log(`single line: ${singleLine}`);
  console.log(ok ? "PASS" : "FAIL");
  process.exit(ok ? 0 : 1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
