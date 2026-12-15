'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const C=require('../compounds.cjs');

test('systematic and everyday names resolve to the same entry',()=>{
 for(const q of ['CARBONDIOXID','kuldioxid','CO₂']) assert.equal(C.lookup(q)[0].formula,'CO2');
 for(const q of ['ethansyre','eddikesyre','CH3COOH']) assert.equal(C.lookup(q)[0].name,'ethansyre');
 assert.equal(C.lookup('saltsyre')[0].formula,'HCl(aq)');
 assert.equal(C.lookup('HCl')[0].name,'hydrogenchlorid');
 assert.deepEqual(C.lookup('jernvitriol')[0].atoms,{Fe:1,S:1,O:11,H:14});
 assert.equal(C.lookup('FeSO₄·7H₂O')[0].formula,'FeSO4·7H2O');
});
test('ion charge notations preserve the formula and charge separately',()=>{
 for(const q of ['Fe3+','Fe+3','Fe³⁺','Fe^3+','jern(3+)','jern(+3)','jern(III)']) {
  const [ion]=C.lookup(q);assert.deepEqual([ion.kind,ion.formula,ion.charge,ion.atoms],['ion','Fe',3,{Fe:1}]);
 }
 for(const q of ['SO4-2','SO4^2-','SO₄²⁻','SO42-','sulfat']) assert.equal(C.lookup(q)[0].charge,-2);
 assert.deepEqual(C.lookup('NH4+')[0].atoms,{N:1,H:4});
 assert.equal(C.lookup('NH4-').length,0);
 assert.equal(C.lookup('Fe²3+').length,0);
 assert.equal(C.lookup('Cl2-').length,0);
 assert.equal(C.lookup('O2-')[0].charge,-2);
 assert.equal(C.lookup('O₂⁻').length,0);
});
test('ground elements and compound formula case stay distinct',()=>{
 assert.equal(C.lookup('kobolt')[0].formula,'Co');
 assert.equal(C.lookup('Co')[0].kind,'element');
 assert.equal(C.lookup('CO')[0].kind,'molecule');
 assert.equal(C.lookup('26')[0].formula,'Fe');
 assert.equal(C.lookup('og')[0].formula,'Og');
 assert.equal(C.lookup('dioxygen')[0].formula,'O2');
});
test('ion compound naming supports charges and only marks curated substances as catalogued',()=>{
 for(const q of ['jern(III)chlorid','jern(3+)chlorid','jern(+3)klorid','FeCl3']) assert.equal(C.lookup(q)[0].formula,'FeCl3');
 assert.deepEqual(C.lookup('jernchlorid').map(r=>r.formula),['FeCl2','FeCl3']);
 assert.equal(C.lookup('magnesiumdichlorid')[0].formula,'MgCl2');
 assert.equal(C.lookup('strontiumphosphat')[0].kind,'ionic-model');
 assert.deepEqual(C.lookup('jern(4+)chlorid'),[]);
 assert.deepEqual(C.lookup('bare et navn'),[]);
});

test('exam ions can be looked up and combined in the ion builder',()=>{
 assert.equal(C.lookup('Ni²⁺')[0]?.charge,2);
 assert.equal(C.lookup('thiosulfat')[0]?.formula,'S2O3');
 assert.equal(C.combine('Ni2','S2O3').formula,'NiS2O3');
 assert.equal(C.combine('Na','HPO4').formula,'Na2HPO4');
});
