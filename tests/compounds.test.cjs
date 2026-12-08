'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {inspect,combine,parse}=require('../compounds.cjs');
test('CaCl proposes the neutral salt without changing the entered composition',()=>{
 const result=inspect('CaCl');
 assert.deepEqual(result.atoms,{Ca:1,Cl:1});
 assert.equal(result.choices[0].formula,'CaCl2');
 assert.equal(result.choices[0].name,'calciumchlorid');
 assert.deepEqual(result.choices[0].ions.map(i=>[i.charge,i.count]),[[2,1],[-1,2]]);
 assert.equal(result.choices[0].match,false);
});
test('polyatomic ions retain their groups and ambiguous metals require a choice',()=>{
 assert.equal(combine('Al','SO4').formula,'Al2(SO4)3');
 assert.deepEqual(parse('Al₂(SO₄)₃'),{Al:2,S:3,O:12});
 assert.deepEqual(inspect('FeCl').choices.map(i=>i.formula),['FeCl2','FeCl3']);
 assert.equal(inspect('FeCl3').choices.find(i=>i.match).name,'jern(III)chlorid');
});
test('molecules, elemental substances and unsupported formulas are not assigned fictitious ions',()=>{
 assert.equal(inspect('CO₂').name,'carbondioxid');
 assert.equal(inspect('O2').kind,'element');
 assert.equal(inspect('NaClO2').kind,'unknown');
 for(const input of ['Xx2','Ca0','Ca(OH','Ca²⁺','Na()','H02']) assert.throws(()=>parse(input));
});
