'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const filename=path.join(__dirname,'../data/exam-reference.js');
const entries=require(filename);
const code=fs.readFileSync(filename,'utf8');
const ids=['lewis','elektronkonfiguration','binding-elektronegativitet','uorganisk-navngivning','organisk-struktur','organisk-navngivning','isomeri','organiske-reaktioner','oploeselighed-faeldning','spaendingsraekke','oxidationstal','ph-staerk-base','titrerkurve','clp-piktogrammer','korresponderende-par','empirisk-formel','varme-reaktion','oploeselighedskurve'];
const text=id=>entries.find(entry=>entry.id===id).body.join(' ');

test('CommonJS exposes the standalone array, unique stable ids and exact schema',()=>{
 assert.ok(Array.isArray(entries));
 assert.deepEqual(entries.map(entry=>entry.id),ids);
 assert.equal(new Set(entries.map(entry=>entry.id)).size,entries.length);
 for(const entry of entries){
  assert.deepEqual(Object.keys(entry).sort(),['body','id','keywords','source','title']);
  assert.match(entry.id,/^[a-z][a-z0-9-]*$/);
  for(const key of ['title','source']) assert.ok(typeof entry[key]==='string'&&entry[key].trim());
  for(const key of ['keywords','body']){
   assert.ok(Array.isArray(entry[key])&&entry[key].length>=3);
   for(const value of entry[key]){
    assert.ok(typeof value==='string'&&value.trim());
    assert.doesNotMatch(value,/<\/?[a-z][^>]*>/i);
   }
  }
  assert.ok(entry.body.filter(line=>/^Trin \d+:/.test(line)).length>=2,entry.id);
  assert.ok(entry.body.some(line=>line.startsWith('Begrænsninger:')),entry.id);
  assert.match(entry.source,/https:\/\/(?:openstax\.org|mst\.dk)\//);
 }
});
test('browser script sets window.KemiExamReference without a DOM or external calls',()=>{
 const window={};
 const context=vm.createContext({window});
 vm.runInContext(code,context,{timeout:1000});
 assert.deepEqual(Object.keys(window),['KemiExamReference']);
 assert.deepEqual(JSON.parse(JSON.stringify(window.KemiExamReference)),entries);
});
test('worker/globalThis fallback works and CommonJS does not leak browser globals',()=>{
 const fallback=vm.createContext({});
 vm.runInContext(code,fallback,{timeout:1000});
 assert.equal(fallback.KemiExamReference.length,entries.length);
 const context=vm.createContext({module:{exports:{}},window:{}});
 vm.runInContext(code,context,{timeout:1000});
 assert.deepEqual(JSON.parse(JSON.stringify(context.module.exports)),entries);
 assert.deepEqual(Object.keys(context.window),[]);
});
test('AMD loader receives the same array',()=>{
 let exported;
 const define=(dependencies,factory)=>{assert.equal(dependencies.length,0);exported=factory();};
 define.amd={};
 vm.runInContext(code,vm.createContext({define}),{timeout:1000});
 assert.deepEqual(JSON.parse(JSON.stringify(exported)),entries);
});
test('Lewis and electron configuration retain charge accounting and transition-metal caveats',()=>{
 assert.match(text('lewis'),/formel ladning/i);
 assert.match(text('lewis'),/resonans/i);
 assert.match(text('lewis'),/hydrogen.*2/i);
 assert.match(text('elektronkonfiguration'),/Z - q/);
 assert.match(text('elektronkonfiguration'),/4s.*før.*3d/);
 assert.match(text('elektronkonfiguration'),/Cr og Cu/);
 assert.match(text('elektronkonfiguration'),/hovedkvantetal/);
 assert.match(text('binding-elektronegativitet'),/ingen universel talgrænse/);
 assert.match(text('binding-elektronegativitet'),/geometri/);
});
test('naming, structures and isomers include actual procedures and scope limits',()=>{
 assert.match(text('uorganisk-navngivning'),/krystalvand/);
 assert.match(text('uorganisk-navngivning'),/\(1\/n\)/);
 assert.match(text('uorganisk-navngivning'),/mono-, di-, tri-/);
 assert.match(text('organisk-struktur'),/stregende/);
 assert.match(text('organisk-struktur'),/bindingsorden/);
 assert.match(text('organisk-navngivning'),/alfabetisk/);
 assert.match(text('organisk-navngivning'),/hovedfunktion/);
 assert.match(text('isomeri'),/samme molekylformel/);
 assert.match(text('isomeri'),/to forskellige grupper/);
 assert.match(text('isomeri'),/rotation/);
 for(const word of ['addition','substitution','elimination','kondensation','oxidation','forbrænding']) assert.match(text('organiske-reaktioner'),new RegExp(word,'i'));
});
test('precipitation, activity and oxidation methods do not promise unconditional outcomes',()=>{
 assert.match(text('oploeselighed-faeldning'),/tilskuerioner/);
 assert.match(text('oploeselighed-faeldning'),/Q.*Ksp/);
 assert.match(text('oploeselighed-faeldning'),/Ag\+.*Pb2\+/);
 assert.match(text('spaendingsraekke'),/passivering/i);
 assert.match(text('spaendingsraekke'),/oxiderende syrer/i);
 assert.match(text('spaendingsraekke'),/hastighed/);
 assert.match(text('oxidationstal'),/peroxider/);
 assert.match(text('oxidationstal'),/metalhydrider/);
 assert.match(text('oxidationstal'),/elektron/);
});
test('pH and curve methods preserve stoichiometry, activities and graph uncertainty',()=>{
 assert.match(text('ph-staerk-base'),/\[OH-\].*z.*c/);
 assert.match(text('ph-staerk-base'),/25 °C/);
 assert.match(text('ph-staerk-base'),/aktivitet/);
 assert.match(text('ph-staerk-base'),/autoprotolyse/);
 assert.match(text('titrerkurve'),/vendepunkt/);
 assert.match(text('titrerkurve'),/n\(A\)\/a = n\(B\)\/b/);
 assert.match(text('titrerkurve'),/ikke altid 7/);
 assert.match(text('titrerkurve'),/aflæsningsusikkerhed/);
 assert.match(text('korresponderende-par'),/præcis én H\+/);
 assert.match(text('korresponderende-par'),/amfolyt/);
});
test('all CLP icons have visual recognition cues, not just hazard names',()=>{
 const body=text('clp-piktogrammer');
 for(let i=1;i<=9;i++) assert.match(body,new RegExp('GHS0'+i+':'));
 for(const cue of ['bombe','flamme over en cirkel','gasflaske','reagensglas','dødningehoved','udråbstegn','brystet','fisk']) assert.ok(body.includes(cue),cue);
 assert.match(body,/H-sætninger/);
 assert.match(body,/sikkerhedsdatablad/);
});
test('solubility-curve method distinguishes solvent mass, saturation and crystallization assumptions',()=>{
 const body=text('oploeselighedskurve');
 assert.match(body,/100 g vand/);
 assert.match(body,/m_vand/);
 assert.match(body,/m_start - m_slut/);
 assert.match(body,/umættet/);
 assert.match(body,/overmættet/);
 assert.match(body,/fordampning/);
 assert.match(body,/hydrat/);
});
test('dataset contains generic methods, not embedded exam questions, extracted documents or unsafe runtime dependencies',()=>{
 assert.doesNotMatch(JSON.stringify(entries),/Opgave \d|Eksamensterminen|facit|ADGANGSEKSAMEN|exam-.*\.pdf/i);
 assert.doesNotMatch(code,/\b(?:fetch|XMLHttpRequest|document|localStorage|eval)\b|require\s*\(/);
});

test('activity card includes a usable relative sequence and a temperature card distinguishes the two signs',()=>{
 assert.match(text('spaendingsraekke'),/Al.*Pb.*H.*Cu.*Ag/);
 assert.match(text('varme-reaktion'),/stiger.*exoterm/i);
 assert.match(text('varme-reaktion'),/falder.*endoterm/i);
});

test('empirical formula method converts mass to moles before finding whole ratios',()=>{
 assert.match(text('empirisk-formel'),/n = m \/ M/);
 assert.match(text('empirisk-formel'),/mindste/);
 assert.match(text('empirisk-formel'),/masseprocent.*tilbage/);
});
