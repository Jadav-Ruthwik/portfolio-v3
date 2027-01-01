import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const page=readFileSync('public/index.html','utf8');
test('credential section has all 12 uploaded certificates and 15 entries',()=>{
  assert.equal((page.match(/class="credential-card"/g)||[]).length,15);
  const links=[...page.matchAll(/href="(\/assets\/certificates\/[^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(links).size,12);
  for(const link of links)assert.ok(existsSync('public'+link),link);
  assert.match(page,/href="#certificates"/);
});