'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {solve}=require('../calculations.cjs');
test('pH and actual hydronium concentration are inverse, including signed pH',()=>{
 assert.equal(solve('ph-hydronium',{hydronium:'1,0 × 10⁻³'}).text,'3');
 assert.ok(Math.abs(solve('hydronium-ph',{ph:'−1'}).value-10)<1e-12);
 assert.throws(()=>solve('ph-hydronium',{hydronium:'0'}),/større end 0/);
 assert.throws(()=>solve('hydronium-ph',{ph:'400'}),/talområde/);
});
test('hydroxide calculation states 25 °C and uses pH + pOH = 14',()=>{
 const result=solve('ph-hydroxide',{hydroxide:'0,01'});
 assert.equal(result.value,12);
 assert.match(result.steps.join(' '),/25 °C/);
});
test('titration uses the correct ratio and independent units on both volumes',()=>{
 const data={titrantC:'0,100',titrantV:'25',titrantUnit:'mL',analyteV:'0,05',analyteUnit:'L',titrantCoef:'2',analyteCoef:'1'};
 const result=solve('titration',data);
 assert.ok(Math.abs(result.value-0.025)<1e-14);
 assert.match(result.steps.join(' '),/ækvivalens/);
 assert.throws(()=>solve('titration',{...data,analyteV:'0'}),/større end 0/);
 assert.throws(()=>solve('titration',{...data,titrantCoef:'1,5'}),/helt tal/);
 assert.throws(()=>solve('titration',{...data,analyteUnit:'cL'}),/mL eller L/);
});
