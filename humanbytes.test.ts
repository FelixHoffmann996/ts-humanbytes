import { formatBytes } from "./humanbytes.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
test("units", () => {
  assert.equal(formatBytes(0), "0B");
  assert.equal(formatBytes(1536), "1.5KB");
  assert.equal(formatBytes(1048576), "1.0MB");
});
