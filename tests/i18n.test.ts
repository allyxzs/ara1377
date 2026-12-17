import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

function keysOf(block: string): string[] {
  return [...block.matchAll(/"([a-z0-9_]+)":/g)].map((m) => m[1]);
}
test("trilingual page", () => {
  for (const needle of ['"en":{', '"pt":{', '"es":{', "localStorage", "ara1377-lang",
                        'data-lang="en"', 'data-lang="pt"', 'data-lang="es"']) {
    assert.ok(PAGE.includes(needle), `missing ${needle}`);
  }
  const en = PAGE.split('"en":{')[1].split('},"pt"')[0];
  const pt = PAGE.split('"pt":{')[1].split('},"es"')[0];
  const es = PAGE.split('"es":{')[1].split("}};")[0];
  assert.ok(keysOf(en).length >= 15);
  assert.deepEqual(keysOf(en), keysOf(pt));
  assert.deepEqual(keysOf(en), keysOf(es));
});
test("readmes trilingual", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(f, "utf-8");
    for (const link of ["README.pt-BR.md", "README.es.md", "assets/demo.gif", "assets/print.png"]) {
      assert.ok(txt.includes(link), `${f} missing ${link}`);
    }
  }
});
