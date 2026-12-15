'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const calculations=()=>require('../calculations.cjs');

test('molarmasse bruger parenteser, Unicode-indeks og viser hvert elementbidrag',()=>{
 const {value,unit,steps}=calculations().solve('molar-mass',{formula:'Ca(NO₃)₂'});
 assert.ok(Math.abs(value-164.086)<0.02);
 assert.equal(unit,'g/mol');
 assert.match(steps.join('\n'),/6 × .* \(O\)/);
});
test('masse og stofmængde kan findes i begge retninger med danske decimaltal',()=>{
 const {solve}=calculations();
 const mass=solve('mass',{formula:'H2O',amount:'0,5'});
 assert.ok(Math.abs(mass.value-9.008)<0.005);
 assert.ok(Math.abs(solve('amount-mass',{formula:'H2O',mass:String(mass.value)}).value-0.5)<1e-12);
});
test('opløsningsberegninger omregner mL og kan isolere alle tre størrelser',()=>{
 const {solve}=calculations();
 const c=solve('concentration',{amount:'0,025',volume:'125',volumeUnit:'mL'});
 assert.equal(c.value,0.2);
 assert.match(c.steps.join('\n'),/125 mL .*0,125 L/);
 assert.equal(solve('amount-solution',{concentration:'0.2',volume:'125',volumeUnit:'mL'}).value,0.025);
 assert.equal(solve('volume',{amount:'0,025',concentration:'0,200'}).value,0.125);
});
test('nul accepteres for tællere, men ikke som volumen eller koncentration i en nævner',()=>{
 const {solve}=calculations();
 assert.equal(solve('concentration',{amount:'0',volume:'1',volumeUnit:'L'}).value,0);
 assert.throws(()=>solve('concentration',{amount:'1',volume:'0',volumeUnit:'L'}),/større end 0/);
 assert.throws(()=>solve('volume',{amount:'1',concentration:'0'}),/større end 0/);
});
test('afviser tomme, negative og tvetydige tal samt ugyldige kemiske formler',()=>{
 const {solve}=calculations();
 for(const amount of ['','-1','1,2.3','1 mol','0x10','1e999','1e-999']){
  assert.throws(()=>solve('concentration',{amount,volume:'1',volumeUnit:'L'}),/Stofmængde/);
 }
 assert.throws(()=>solve('molar-mass',{formula:'Xx2'}),/Ukendt grundstofsymbol/);
 assert.throws(()=>solve('molar-mass',{formula:'2H2O'}),/uden ionladning eller koefficient/);
});

test('molarmasse tæller krystalvand med og adskiller tilstandsangivelsen fra formlen',()=>{
 const {solve}=calculations();
 for(const dot of ['·','.','•','-']){
  const result=solve('molar-mass',{formula:`CuSO₄ ${dot} 5H₂O`});
  assert.ok(Math.abs(result.value-249.677)<0.02);
  assert.match(result.steps.join('\n'),/CuSO₄·5H₂O/);
 }
 assert.equal(solve('molar-mass',{formula:'HCl(aq)'}).value,solve('molar-mass',{formula:'HCl'}).value);
 assert.match(solve('molar-mass',{formula:'HCl(aq)'}).steps.join('\n'),/ikke hele opløsningen/);
 for(const formula of ['CuSO4·0H2O','CuSO4·5NaCl','Fe³⁺','SO4^2-']) assert.throws(()=>solve('molar-mass',{formula}));
});
