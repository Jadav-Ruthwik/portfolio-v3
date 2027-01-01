import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const page=readFileSync('public/index.html','utf8');
test('credential section has 26 entries and all 26 certificate files',()=>{
  assert.equal((page.match(/class="credential-card"/g)||[]).length,26);
  const links=[...page.matchAll(/href="(\/assets\/certificates\/[^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(links).size,26);
  assert.equal(links.length,26);
  for(const link of links)assert.ok(existsSync('public'+link),link);
  assert.match(page,/href="#certificates"/);
});