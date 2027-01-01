import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const projects=JSON.parse(readFileSync('projects.json','utf8'));
const html=readFileSync('public/index.html','utf8');
test('catalogue includes GymTrack first and all projects',()=>{
  assert.equal(projects.length,17);
  assert.equal(projects[0].title,'GymTrack');
  assert.equal(new URL(projects[0].live).origin,'https://yourgymtrack.vercel.app');
  assert.equal((html.match(/class="project-card /g)||[]).length,projects.length);
});
test('all project links use HTTPS',()=>{
  for(const p of projects)for(const key of ['live','github'])if(p[key])assert.equal(new URL(p[key]).protocol,'https:');
});
test('page includes a real-counter placeholder and main sections',()=>{
  assert.match(html,/id="visit-count"/);
  for(const id of ['home','about','research','contact','projects'])assert.ok(html.includes('id="'+id+'"'),id);
});
