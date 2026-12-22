import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { pretFinal } from "../src/pret.js";

/** @param {string} f */
const pagina = (f) => readFileSync(new URL(`../public/${f}`, import.meta.url), "utf8");

test("paginile au titlu, meniu și stil", () => {
  for (const f of ["index.html", "despre.html"]) {
    const h = pagina(f);
    assert.match(h, /<h1>[^<]+<\/h1>/);
    assert.match(h, /href="\/despre"/);
    assert.match(h, /href="\/stil\.css"/);
  }
});

test("prețul final scade cu reducerea", () => {
  assert.equal(pretFinal(10000, 10), 9000);
});
