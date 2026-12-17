import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { archive, demoRecords, normalizeTitle, recordScore, tier } from "../src/core.ts";
import { chartSvg } from "../src/grafico.ts";

test("demo archive", () => {
  const s = archive(demoRecords());
  assert.equal(s.count, 6);
  assert.equal(s.items[0].score, 100);
  assert.equal(s.duplicates, 2);
  assert.equal(s.flagged, 3);
});
test("scoring and tiers", () => {
  assert.equal(tier(80), "preserved"); assert.equal(tier(50), "at_risk"); assert.equal(tier(49), "urgent");
  const rec = { id: "X", title: "T", year: 2000, media: "text", fields_present: 8, checksum: true };
  assert.equal(recordScore(rec, false), 100);
  assert.equal(recordScore(rec, true), 85);
  assert.equal(normalizeTitle("  São   João "), "sao joao");
});
test("errors", () => {
  assert.throws(() => archive([]));
  assert.throws(() => archive([{ id: "X", title: "T", year: 2000, media: "text", fields_present: 9, checksum: false }]));
});
test("example file", () => {
  const data = JSON.parse(readFileSync("exemplo/dados.json", "utf-8"));
  assert.equal(archive(data.records).count, 6);
});
test("chart deterministic", () => {
  assert.equal(chartSvg(), chartSvg());
  assert.ok(chartSvg().includes("FOLK-001"));
});
