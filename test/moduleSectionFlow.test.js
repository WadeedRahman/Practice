import test from "node:test";
import assert from "node:assert/strict";
import { clampPageNumber, formatPageFraction } from "../src/lib/moduleSectionFlow.js";

const TOTAL_PAGES = 4;

test("module section flow shows page 3 fraction", () => {
  const page = clampPageNumber(3, TOTAL_PAGES);
  const fraction = formatPageFraction(page, TOTAL_PAGES);

  assert.match(fraction, /\b3\s*\/\s*4\b/);
});
