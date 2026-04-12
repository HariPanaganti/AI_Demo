import assert from "node:assert/strict";
import test from "node:test";
import { greet } from "./lib.js";

test("greet uses default when empty", () => {
  assert.equal(greet(""), "Hello, world!");
  assert.equal(greet("   "), "Hello, world!");
});

test("greet trims and interpolates", () => {
  assert.equal(greet("  CI/CD  "), "Hello, CI/CD!");
});
