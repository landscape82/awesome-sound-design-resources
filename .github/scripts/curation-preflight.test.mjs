import test from "node:test";
import assert from "node:assert/strict";
import { addedResourceCount, assess, render } from "./curation-preflight.mjs";

const addition = "+- **[Example](https://example.org)** 🆓 - Example.";
test("new resource and maintenance changes", () => {
  assert.equal(addedResourceCount(addition), 1);
  assert.equal(addedResourceCount("-" + addition.slice(1) + "\n" + addition), 0);
  assert.equal(addedResourceCount("+# Heading"), 0);
});
test("unanswered template prompts are flagged", () => {
  const result = assess("**Creative or technical value:** What makes this resource valuable?", addition);
  assert.equal(result.missing.length, 5);
  assert.equal(result.acknowledged, false);
});
test("complete answers are detected without judging quality", () => {
  const body = [
    "**Creative or technical value:** Novel resynthesis.",
    "**Differentiation:** Uses a different algorithm.",
    "**Evidence:** https://example.org/demo",
    "**Affiliation:** None.",
    "**Dependencies:** None.",
    "- [x] I have read the Editorial & Curation Policy.",
  ].join("\n");
  const result = assess(body, addition);
  assert.deepEqual(result.missing, []);
  assert.equal(result.acknowledged, true);
  assert.match(render(result), /not a quality assessment/);
});
test("maintenance only is not flagged", () => assert.deepEqual(assess("", ""), { count: 0, missing: [], acknowledged: false }));
