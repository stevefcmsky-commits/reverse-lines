import { readFileSync } from "node:fs";

const path = process.argv[2];
if (!path) process.exit(1);
const text = readFileSync(path, "utf8");
if (text.length === 0) process.exit(0);
const lines = text.split("\n");
if (text.endsWith("\n")) lines.pop();
lines.reverse();
process.stdout.write(lines.join("\n") + "\n");
