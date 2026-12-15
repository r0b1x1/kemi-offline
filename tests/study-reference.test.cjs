'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const referencePath=path.join(__dirname,'../data/study-reference.js');
const R=require(referencePath);

const ids=['isotoper','bindinger','polaritet','oploeselighed','faeldning','fareetiket','organiske-navne','carbonhydridformler','funktionelle-grupper','koncentrationer','oxidationstal','spaendingsraekken'];
const text=id=>R.entries.find(e=>e.id===id).body.join(' ');

test('exports only the reference collection and search function',()=>{
 assert.deepEqual(Object.keys(R).sort(),['entries','findTopics']);
 assert.equal(typeof R.findTopics,'function');
 assert.deepEqual(R.entries.map(e=>e.id),ids);
 assert.equal(new Set(R.entries.map(e=>e.id)).size,R.entries.length);
});
test('entries have the exact plain-text schema and specific PDF page references',()=>{
 for(const e of R.entries){
  assert.deepEqual(Object.keys(e).sort(),['body','id','keywords','source','title']);
  for(const key of ['id','title','source']) assert.equal(typeof e[key],'string');
  for(const key of ['keywords','body']){
   assert.ok(Array.isArray(e[key])&&e[key].length>0);
   for(const s of e[key]) {assert.equal(typeof s,'string');assert.ok(s.trim());assert.doesNotMatch(s,/<[^>]*>/);}
  }
  assert.match(e.source,/Basiskemi C, 3\. udg\., PDF-s\. \d+(?:–\d+)?\./);
 }
});
test('Danish search is case insensitive, trims and matches title, keywords and body',()=>{
 for(const [query,id] of [['  POLARITET  ','polaritet'],['FÆLDNING','faeldning'],['ÆTSENDE','fareetiket'],['nukleontal','isotoper'],['laveste','organiske-navne'],['[NH3]','koncentrationer']]){
  assert.ok(R.findTopics(query).some(e=>e.id===id),query);
 }
 assert.deepEqual(R.findTopics('et-ord-som-ikke-findes'),[]);
 assert.deepEqual(R.findTopics('.*'),[]);
});
test('empty or invalid search returns a fresh full list, never mutating entry order',()=>{
 for(const q of ['', ' \t\n',undefined,null,42,{}]){
  const results=R.findTopics(q);
  assert.deepEqual(results,R.entries);
  assert.notEqual(results,R.entries);
  results.reverse();
  assert.deepEqual(R.entries.map(e=>e.id),ids);
 }
 const results=R.findTopics('isotop');
 assert.ok(results.includes(R.entries[0]));
});
test('browser script works without CommonJS, DOM or network dependencies',()=>{
 const context=vm.createContext({});
 vm.runInContext(fs.readFileSync(referencePath,'utf8'),context);
 assert.deepEqual(Object.keys(context),['KemiStudyReference']);
 assert.equal(context.KemiStudyReference.entries.length,R.entries.length);
 assert.equal(context.KemiStudyReference.findTopics('FÆLDNING')[0].id,'faeldning');
});
test('important chemistry caveats remain present',()=>{
 assert.match(text('isotoper'),/A - Z/);
 assert.match(text('isotoper'),/Z - q/);
 assert.match(text('polaritet'),/ingen skarp talgrænse/);
 assert.match(text('polaritet'),/CO2/);
 assert.match(text('carbonhydridformler'),/C_nH_2n\+2/);
 assert.match(text('carbonhydridformler'),/én dobbeltbinding/);
 assert.match(text('carbonhydridformler'),/én tripelbinding/);
 assert.match(text('carbonhydridformler'),/ring/);
 assert.match(text('funktionelle-grupper'),/COOH/);
 assert.match(text('funktionelle-grupper'),/ikke en alkoholgruppe/);
 assert.match(text('faeldning'),/tilskuerioner/i);
 assert.match(text('oploeselighed'),/ikke nul/);
 assert.match(text('fareetiket'),/H-sætninger/);
 assert.match(text('fareetiket'),/P-sætninger/);
 assert.match(text('fareetiket'),/sikkerhedsdatablad/);
 assert.match(text('koncentrationer'),/\[NH3\] \+ \[NH4\+\]/);
 assert.match(text('koncentrationer'),/fuldstændig/);
 assert.match(text('oxidationstal'),/peroxider/);
 assert.match(text('oxidationstal'),/hydrider/);
 assert.match(text('spaendingsraekken'),/passivering/i);
 assert.match(text('spaendingsraekken'),/hastighed/);
});
