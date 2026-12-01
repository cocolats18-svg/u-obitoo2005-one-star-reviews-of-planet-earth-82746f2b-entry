// One-star review of Planet Earth.
// A tenant's complaint: the heating is broken, the ice caps are melting,
// and management blames the people paying the rent.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "One star. Gorgeous views, broken heating, melting ice caps — and the landlord blames the tenants.";

if (line.length < 1 || line.length > 159) {
  throw new Error(`entry must be 1-159 characters, got ${line.length}`);
}

const baseDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
const outDir = join(baseDir, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
