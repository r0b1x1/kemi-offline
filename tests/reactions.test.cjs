'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {balance}=require('../reactions.cjs');
test('balances with least positive coefficients without modifying formulas',()=>{
 const water=balance('4H2 + O2 → 3H₂O');
 assert.deepEqual(water.coefficients,[2n,1n,2n]);
 assert.deepEqual(water.atoms,{H:4n,O:2n});
 assert.equal(water.equation,'2 H₂ + O₂ → 2 H₂O');
 assert.equal(balance(' Ca(OH)2 + HCl = CaCl2 + H2O ').equation,'Ca(OH)₂ + 2 HCl → CaCl₂ + 2 H₂O');
 assert.equal(balance('Al(s) + O2(g) -> Al2O3(s)').equation,'4 Al(s) + 3 O₂(g) → 2 Al₂O₃(s)');
});
test('rejects impossible, ambiguous or ionic input rather than guessing',()=>{
 assert.throws(()=>balance('Na + O2 -> NaCl'),/begge sider/);
 assert.throws(()=>balance('C + O2 -> CO + CO2'),/entydig/);
 assert.throws(()=>balance('H2 + O2 -> H2'),/begge sider/);
 assert.throws(()=>balance('H2 + O2 -> H2 + H2O2 + O2'),/entydig/);
 assert.throws(()=>balance('Fe^2+ -> Fe^3+'),/ion/);
 assert.throws(()=>balance('H2 + O2 -> H2O + H2O2 + O3'),/entydig/);
 assert.throws(()=>balance('H2 -> H2 + H2'),/flere gange/);
 assert.throws(()=>balance('H2 + H2O -> H2O2'),/positive/);
});

test('reactants-only shorthand shows the assumptions and no net reaction in water',()=>{
 const result=require('../reactions.cjs').solve('CaCl + HNO');
 assert.equal(result.kind,'no-net-reaction');
 assert.deepEqual(result.assumptions,[['CaCl','CaCl2'],['HNO','HNO3']]);
 assert.equal(result.balanced.equation,'CaCl₂ + 2 HNO₃ → Ca(NO₃)₂ + 2 HCl');
 assert.match(result.note,/Ingen nettoreaktion i vand/);
});

test('counts atoms independently before and after using typed coefficients exactly',()=>{
 const result=balance('4H2(g) + O2(g) → 3 H₂O(l)');
 assert.deepEqual(result.atomCheck,[
  {symbol:'H',beforeLeft:8n,beforeRight:6n,afterLeft:4n,afterRight:4n},
  {symbol:'O',beforeLeft:2n,beforeRight:3n,afterLeft:2n,afterRight:2n}
 ]);
 assert.equal(balance('9007199254740993 H2 + O2 -> H2O').atomCheck[0].beforeLeft,18014398509481986n);
});

test('keeps entered reactant coefficients in the interpreted draft',()=>{
 const result=require('../reactions.cjs').solve('2 CaCl + 4 HNO');
 assert.equal(result.kind,'no-net-reaction');
 assert.deepEqual(result.balanced.atomCheck.find(row=>row.symbol==='O'),
  {symbol:'O',beforeLeft:12n,beforeRight:6n,afterLeft:6n,afterRight:6n});
});
