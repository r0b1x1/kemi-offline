'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');

test('UI references only bundled script, stylesheet and image resources',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const assets=[...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)].map(m=>m[1]);
 for(const asset of assets){
  if(asset.startsWith('#')) continue;
  assert.ok(!/^(https?:|\/\/)/i.test(asset),`Remote resource: ${asset}`);
  assert.ok(fs.existsSync(asset),`Missing asset: ${asset}`);
 }
 assert.ok(assets.length>=3,'Bundled UI scripts/styles are declared');
 for(const script of assets.filter(asset=>/\.(?:cjs|js)$/.test(asset))) {
  assert.ok(!/\b(fetch\s*\(|XMLHttpRequest|new\s+WebSocket|serviceWorker)/.test(fs.readFileSync(script,'utf8')),`No network loaders in ${script}`);
 }
 assert.ok(!/@import|url\(\s*["']?https?:/i.test(fs.readFileSync('styles.css','utf8')),'Styles use no remote fonts/assets');
});

test('the app exposes only tools for the user’s own chemistry tasks',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const targets=[...html.matchAll(/data-panel="([^"]+)"/g)].map(([,id])=>id);
 assert.deepEqual(targets,['properties-panel','compound-panel','reaction-panel','calc-panel']);
 assert.doesNotMatch(html,/exercise-|exercises\.(?:cjs|js)|Øvelser|Tjek svar|Vis facit/i);
});
