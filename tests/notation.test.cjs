'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const C=require('../compounds.cjs'), R=require('../reactions.cjs'), A=require('../calculations.cjs');

test('raised exponent evaluates a power of ten, not a trailing digit',()=>{
 const solve=amount=>A.solve('concentration',{amount,volume:'2',volumeUnit:'L'}).value;
 assert.equal(solve('2,5 × 10⁻³'),0.00125);
 assert.equal(solve('2,5*10^-3'),0.00125);
 assert.equal(solve('2,5e−3'),0.00125);
 assert.throws(()=>solve('10³ mol'));
 assert.throws(()=>solve('2³'));
 assert.throws(()=>solve('2 × 10-3'));
 assert.throws(()=>solve('1 × 10⁻⁹⁹⁹'));
});
test('scientific results can be pasted back as numbers',()=>{
 const solve=mass=>A.solve('density',{mass,sampleVolume:'1'});
 const result=solve('2,5e-7');
 assert.equal(result.text,'2,5 × 10⁻⁷ g/mL');
 assert.equal(solve(result.text.replace(' g/mL','')).value,result.value);
});
test('explicit raised charge stays distinct from a lowered atom count',()=>{
 const row=C.lookup('SO₄²-')[0];
 assert.equal(row?.charge,-2);
 assert.deepEqual(row?.atoms,{S:1,O:4});
 assert.equal(C.lookup('Fe3⁺')[0]?.charge,3);
 assert.deepEqual(C.lookup('Fe₃⁺'),[]);
 assert.deepEqual(C.lookup('SO₄₂⁻'),[]);
 assert.throws(()=>A.solve('molar-mass',{formula:'SO₄²⁻'}));
 assert.equal(A.solve('molar-mass',{formula:'Al₂(SO₄)₃'}).value,A.solve('molar-mass',{formula:'Al2(SO4)3'}).value);
});
test('lowered phase letters are read only as whole parenthesized phase markers',()=>{
 assert.equal(R.balance('H₂(g) + O₂(g) → H₂O(ₗ)').equation,'2 H₂(g) + O₂(g) → 2 H₂O(l)');
 assert.equal(R.balance('H₂(g) + O₂(g) → H₂O(ₛ)').equation,'2 H₂(g) + O₂(g) → 2 H₂O(s)');
 assert.equal(R.solve('H₂(g) + O₂(g)').balanced.equation.includes('H₂(g)'),true);
 assert.throws(()=>R.balance('H₂ + O₂ → H₂Oₗ'));
 assert.equal(R.balance('Fe³⁺ + Cl⁻ → FeCl₃').equation,'Fe³⁺ + 3 Cl⁻ → FeCl₃');
});
