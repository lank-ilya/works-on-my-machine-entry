// One line: the excuse right after "it works on my machine" when it
// does not work anywhere else. A specific confession beats a generic
// shrug — name the exact differing thing, hour, or person watching.
// At most 200 characters, one line, non-empty.

import * as files from "node:fs";
import * as paths from "node:path";

const excuse =
  "It works on my machine — where localhost still runs yesterday's build, the .env password was typed in by hand at 2 a.m., and nobody, unlike you watching now, has ever clicked Save twice.";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", excuse.trim().length > 0],
  ["line must stay within 200 characters", excuse.length <= 200],
  ["line must stay on one line", !excuse.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`Works-on-my-machine excuse failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), excuse, { encoding: "utf8" });
