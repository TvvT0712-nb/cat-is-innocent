import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");

test("entry.png is a real PNG with courtroom-sized dimensions", () => {
  const buf = readFileSync(join(root, "entry.png"));
  assert.deepEqual([...buf.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  assert.equal(width, 1920);
  assert.equal(height, 1280);
  assert.ok(statSync(join(root, "entry.png")).size > 500_000);
});

test("main.ts copies entry.png to the output directory", () => {
  const out = mkdtempSync(join(tmpdir(), "cat-out-"));
  execFileSync("node", [join(root, "main.ts")], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: out },
  });
  const copied = readFileSync(join(out, "entry.png"));
  const original = readFileSync(join(root, "entry.png"));
  assert.deepEqual(copied, original);
});
