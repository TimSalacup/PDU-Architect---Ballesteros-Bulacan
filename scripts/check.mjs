import { readFileSync, existsSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const pages = ["", ...readdirSync("out/projects").map(s=>"projects/"+s+"/")];
assert.equal(pages.length,10);
for (const path of pages) {
  const html=readFileSync("out/"+path+"index.html","utf8");
  assert(html.includes('noindex'));
  assert.equal([...html.matchAll(/<h1[ >]/g)].length,1);
  for (const [,link] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)){
    const dest=decodeURIComponent(link).split(/[?#]/)[0];
    assert(existsSync("out"+dest+(dest.endsWith("/")?"index.html":"")),link);
  }
}
console.log("Passed: 10 static pages, internal links, noindex, headings and assets");
