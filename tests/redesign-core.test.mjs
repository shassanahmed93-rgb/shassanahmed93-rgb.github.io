import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import vm from "node:vm";

const require = createRequire(import.meta.url);
const root = new URL("../", import.meta.url);

function loadGlobal(file, name) {
  const ctx = { window: {} };
  vm.runInNewContext(readFileSync(new URL(file, root), "utf8") + `;this.__out = typeof ${name} !== "undefined" ? ${name} : window.${name};`, ctx);
  return ctx.__out;
}

const SITE = loadGlobal("data.js", "SITE");
const SLIDES = loadGlobal("project-showcase-data.js", "PORTFOLIO_SLIDES");
const core = require("../redesign-core.js");

test("categoryFilters lists every category in the data, all first", () => {
  const filters = core.categoryFilters(SITE.projects);
  assert.deepEqual(filters.map(f => f.key), ["all", "engineering", "assurance", "governance", "security", "practice", "cloud"]);
  assert.equal(filters[0].count, 23);
  assert.equal(filters.slice(1).reduce((n, f) => n + f.count, 0), 23);
  assert.equal(filters.find(f => f.key === "engineering").label, "GRC engineering");
});

test("categoryFilters falls back to a capitalized label for unknown categories", () => {
  const filters = core.categoryFilters([{ category: "ot" }]);
  assert.equal(filters[1].label, "Ot");
});

test("pickFeatured returns the six featured slides in order", () => {
  const featured = core.pickFeatured(SLIDES, SITE.projects);
  const starts = ["Identity & Asset", "AWS Compliance", "SOC 2 Audit", "Responsible AI", "Cloud Assurance", "Third-Party"];
  assert.equal(featured.length, 6);
  featured.forEach((slide, i) => assert.ok(slide.title.startsWith(starts[i]), slide.title));
});

test("pickFeatured tags each slide with its featured id without changing the source data", () => {
  const featured = core.pickFeatured(SLIDES, SITE.projects, ["nope", "vendor-risk"]);
  assert.equal(featured[0].featuredId, "vendor-risk");
  assert.equal(SLIDES.find(s => s.title === featured[0].title).featuredId, undefined);
});

test("pickFeatured skips ids that are not in the data", () => {
  assert.equal(core.pickFeatured(SLIDES, SITE.projects, ["nope", "vendor-risk"]).length, 1);
});

test("splitPoints shows the first three and hides the rest", () => {
  assert.equal(core.splitPoints(["a", "b"]).hidden.length, 0);
  const nine = core.splitPoints("abcdefghi".split(""));
  assert.equal(nine.shown.length, 3);
  assert.equal(nine.hidden.length, 6);
});
