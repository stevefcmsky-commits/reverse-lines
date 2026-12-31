import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { join } from "node:path";

function reverseLines(buf: Buffer): Buffer {
  if (buf.length === 0) return Buffer.alloc(0);
  const lines: Buffer[] = [];
  let start = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 0x0a) {
      lines.push(buf.subarray(start, i));
      start = i + 1;
    }
  }
  if (start < buf.length) lines.push(buf.subarray(start));
  lines.reverse();
  const lf = Buffer.from([0x0a]);
  const parts: Buffer[] = new Array(lines.length * 2);
  for (let i = 0; i < lines.length; i++) {
    parts[i * 2] = lines[i];
    parts[i * 2 + 1] = lf;
  }
  return Buffer.concat(parts);
}

const argPath = process.argv[2];
if (argPath) {
  process.stdout.write(reverseLines(readFileSync(argPath)));
} else {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const files = readdirSync(inputDir).filter((f) => f.endsWith(".in"));
  mkdirSync(outputDir, { recursive: true });
  for (const file of files) {
    const id = file.slice(0, -3);
    const data = readFileSync(join(inputDir, file));
    writeFileSync(join(outputDir, `${id}.out`), reverseLines(data));
  }
}
