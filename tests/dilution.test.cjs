'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {solve}=require('../calculations.cjs');

test('finder volumen af stamopløsning og viser enhedsomregning og formel',()=>{
 const result=solve('dilution-start-volume',{c1:'0,5',c2:'0,1',v2:'250',v2Unit:'mL',outputUnit:'mL'});
 assert.equal(result.text,'50 mL');
 assert.match(result.steps.join('\n'),/0,25 L[\s\S]*0,05 L × 1000 = 50 mL/);
 assert.equal(result.law,'V₁ = c₂ × V₂ / c₁');
});

test('finder færdigt volumen i L ud fra mL stamopløsning',()=>{
 const result=solve('dilution-end-volume',{c1:'0,5',c2:'0,1',v1:'50',v1Unit:'mL',outputUnit:'L'});
 assert.equal(result.text,'0,25 L');
 assert.equal(result.law,'V₂ = c₁ × V₁ / c₂');
});
test('finder slutkoncentration med blandede mL og L',()=>{
 const result=solve('dilution-end-concentration',{c1:'0,5',v1:'50',v1Unit:'mL',v2:'0,25',v2Unit:'L'});
 assert.equal(result.text,'0,1 mol/L');
 assert.equal(result.law,'c₂ = c₁ × V₁ / V₂');
});
test('afviser stigende koncentration og faldende volumen',()=>{
 assert.throws(()=>solve('dilution-start-volume',{c1:'0,1',c2:'0,5',v2:'250',v2Unit:'mL',outputUnit:'mL'}),/kan ikke være højere/);
 assert.throws(()=>solve('dilution-end-concentration',{c1:'0,5',v1:'50',v1Unit:'mL',v2:'0,025',v2Unit:'L'}),/kan ikke være mindre/);
});
test('afviser nul, ugyldig enhed og numerisk overflow',()=>{
 const inputs={c1:'0,5',c2:'0,1',v1:'50',v1Unit:'mL',outputUnit:'L'};
 const run=change=>solve('dilution-end-volume',{...inputs,...change});
 assert.throws(()=>run({c2:'0'}),/større end 0/);
 assert.throws(()=>run({v1Unit:'dL'}),/Vælg mL eller L/);
 assert.throws(()=>run({c1:'1e300',c2:'1e-300'}),/talområde/);
});
test('ens koncentrationer giver uændret volumen og mærkes som ingen fortynding',()=>{
 const result=solve('dilution-start-volume',{c1:'0,5',c2:'0.5',v2:'250',v2Unit:'mL',outputUnit:'mL'});
 assert.equal(result.text,'250 mL');
 assert.match(result.steps.at(-1),/ingen fortynding/);
});
