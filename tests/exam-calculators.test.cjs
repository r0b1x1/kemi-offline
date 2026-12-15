'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {solve,modes}=require('../calculations.cjs');
const {findMethods}=require('../method-search.cjs');

test('isotopmasse vægtes med atomprocenter, ikke et simpelt gennemsnit',()=>{
 const result=solve('isotope-mass',{isotopeMasses:'10,01; 11,01',isotopePercents:'20; 80'});
 assert.equal(result.text,'10,81 u');
 assert.match(result.steps.join('\n'),/10,01 u × 20/);
 assert.equal(solve('isotope-mass',{isotopeMasses:'20;21;22',isotopePercents:'90,5;0,5;9'}).text,'20,185 u');
});
test('isotopdata skal være parvise, gyldige og tilsammen give 100 %',()=>{
 for(const [isotopeMasses,isotopePercents] of [['10;11','100'],['10;11','20;70'],['10;11','20;90'],['10;11','-1;101'],['0;11','20;80'],['10;','20;80'],['10;11','0,2;0,8']]){
  assert.throws(()=>solve('isotope-mass',{isotopeMasses,isotopePercents}),/masse|andel|procent|100 %/i);
 }
});

test('partikeltal: positiv ladning fjerner elektroner, negativ tilføjer',()=>{
 const inputs={atomicNumber:'17',massNumber:'37'};
 const chloride=solve('atom-particles',{...inputs,charge:'−1'});
 assert.deepEqual(chloride.value,{protons:17,neutrons:20,electrons:18});
 assert.match(chloride.text,/Cl.*17 protoner.*20 neutroner.*18 elektroner/);
 assert.deepEqual(solve('atom-particles',{...inputs,charge:'+2'}).value,{protons:17,neutrons:20,electrons:15});
 assert.deepEqual(solve('atom-particles',{atomicNumber:'1',massNumber:'1'}).value,{protons:1,neutrons:0,electrons:1});
 assert.equal(solve('atom-particles',{atomicNumber:'1',massNumber:'1',charge:'1'}).value.electrons,0);
});
test('partikeltal afviser ugyldigt Z, brøker og negative partikelantal',()=>{
 const inputs={atomicNumber:'8',massNumber:'16',charge:'0'};
 for(const invalid of [{atomicNumber:'0'},{atomicNumber:'119',massNumber:'300'},{massNumber:'7'},{massNumber:'16.5'},{charge:'9'},{charge:'1,5'},{charge:'+'},{charge:'-9007199254740991'}]){
  assert.throws(()=>solve('atom-particles',{...inputs,...invalid}),/atomnummer|massetal|ladning|elektron/i);
 }
});

test('grundstofprocent bruger atomtallene i hele formlen, også krystalvand',()=>{
 const oxygen=formula=>solve('element-percent',{formula,element:'O'});
 const nitrate=oxygen('Ca(NO₃)₂');
 assert.equal(nitrate.unit,'masse%');
 assert.ok(Math.abs(nitrate.value-58.5)<0.02);
 assert.match(nitrate.steps.join('\n'),/6 × .* \(O\)/);
 const hydrate=oxygen('CuSO₄·5H₂O');
 assert.ok(Math.abs(hydrate.value-57.67)<0.02);
 assert.match(hydrate.steps.join('\n'),/9 × .* \(O\)/);
 assert.equal(oxygen('O2').value,100);
});
test('grundstofprocent skelner mellem symbol, manglende grundstof og ugyldig formel',()=>{
 for(const element of ['','Na','OH','o','constructor']){
  assert.throws(()=>solve('element-percent',{formula:'H2O',element}),/grundstof|indgår/i);
 }
 assert.throws(()=>solve('element-percent',{formula:'2H2O',element:'O'}),/koefficient/);
});

test('ionkoncentration bygger på formel koncentration og antal af den valgte ion',()=>{
 const result=solve('ion-concentration',{concentration:'0,125',ionCount:'2'});
 assert.equal(result.text,'0,25 mol/L');
 assert.match(result.steps.join('\n'),/fuldstændig dissociation/i);
 assert.equal(solve('ion-concentration',{concentration:'0',ionCount:'1'}).value,0);
 assert.equal(solve('ion-concentration',{concentration:'2 × 10⁻³',ionCount:'3'}).text,'0,006 mol/L');
});
test('ionkoncentration kræver et helt positivt ionantal og et endeligt resultat',()=>{
 for(const ionCount of ['','0','-1','1,5','1e2']){
  assert.throws(()=>solve('ion-concentration',{concentration:'0,1',ionCount}),/helt tal/);
 }
 assert.throws(()=>solve('ion-concentration',{concentration:'-1',ionCount:'1'}),/Koncentration/);
 assert.throws(()=>solve('ion-concentration',{concentration:'1e308',ionCount:'2'}),/talområde/);
});

test('metodeopslaget finder de fire beregnere med de samme felter som formularen',()=>{
 for(const [query,key,fields] of [
  ['vægtet atommasse','isotope-mass',['isotopeMasses','isotopePercents']],
  ['neutroner','atom-particles',['atomicNumber','massNumber','charge']],
  ['masseprocent grundstof','element-percent',['formula','element']],
  ['ionkoncentration','ion-concentration',['concentration','ionCount']]
 ]){
  assert.equal(findMethods(modes,query)[0]?.key,key);
  assert.deepEqual(modes[key].fields,fields);
 }
});

test('Avogadro converts particle count and amount with the exact SI constant',()=>{
 assert.equal(solve('amount-particles',{particles:'3,01107038e23'}).value,0.5);
 const answer=solve('particles-amount',{amount:'2'});
 assert.equal(answer.value,1.204428152e24);
 assert.match(answer.text,/partikler/);
 assert.throws(()=>solve('amount-particles',{particles:'-1'}));
 assert.throws(()=>solve('particles-amount',{amount:'1e300'}),/talområde/);
});

test('given molar mass converts between mass and amount without requiring a formula',()=>{
 assert.equal(solve('amount-given-molar-mass',{molarMass:'40,0',mass:'2,50'}).value,0.0625);
 assert.equal(solve('mass-given-molar-mass',{molarMass:'40,0',amount:'0,0625'}).value,2.5);
 for(const molarMass of ['','0','-1']) assert.throws(()=>solve('amount-given-molar-mass',{molarMass,mass:'2'}),/Molarmasse/);
});

test('ion electron shells distinguish noble gas configuration and 4s loss',()=>{
 const run=(z,q)=>solve('ion-shells',{atomicNumber:String(z),charge:String(q)});
 assert.equal(run(9,-1).text,'F⁻: 2 · 8');
 assert.match(run(9,-1).steps.join(' '),/samme elektronkonfiguration som Ne/);
 assert.equal(run(26,3).text,'Fe³⁺: 2 · 8 · 13');
 assert.match(run(26,3).steps.join(' '),/3d⁵/);
 assert.equal(run(37,1).text,'Rb⁺: 2 · 8 · 18 · 8');
 assert.throws(()=>run(8,7),/understøtter/);
});
