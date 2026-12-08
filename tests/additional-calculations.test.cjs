'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {solve}=require('../calculations.cjs');
test('stofmængdeforhold bruger målstoffets koefficient i tælleren',()=>{
 const inputs={amount:'0,5',knownCoef:'2',targetCoef:'3'};
 assert.equal(solve('mol-ratio',inputs).text,'0,75 mol');
 for(const knownCoef of ['0','1,5','1e2']) assert.throws(()=>solve('mol-ratio',{...inputs,knownCoef}),/helt tal/);
});
test('begrænsende reaktant findes fra n/ν og viser mol i overskud',()=>{
 const inputs={amount:'0,6',amountB:'0,4',knownCoef:'2',targetCoef:'1'};
 const result=solve('limiting-reactant',inputs);
 assert.equal(result.text,'A er begrænsende');
 assert.match(result.steps.join('\n'),/B til overs: 0,1 mol/);
 assert.equal(solve('limiting-reactant',{...inputs,amountB:'0,3'}).text,'Ingen i overskud');
 assert.equal(solve('limiting-reactant',{...inputs,amountB:'0,2'}).text,'B er begrænsende');
});
test('procentudbytte tillader målinger over 100 % men advarer',()=>{
 const inputs={actual:'3,75',theoretical:'5'};
 assert.equal(solve('percent-yield',inputs).text,'75 %');
 assert.match(solve('percent-yield',{...inputs,actual:'6'}).steps.join('\n'),/over 100 %/i);
 assert.throws(()=>solve('percent-yield',{...inputs,theoretical:'0'}),/større end 0/);
});
test('masseprocent bruger blandingens samlede masse',()=>{
 const inputs={part:'1,5',total:'30'};
 assert.equal(solve('mass-percent',inputs).text,'5 masse%');
 assert.throws(()=>solve('mass-percent',{...inputs,total:'1'}),/samlede masse/);
});
test('densitet, masse og volumen findes med samme enhedssystem',()=>{
 assert.equal(solve('density',{mass:'6',sampleVolume:'2,5'}).text,'2,4 g/mL');
 assert.equal(solve('density-mass',{density:'2,4',sampleVolume:'2,5'}).text,'6 g');
 assert.equal(solve('density-volume',{density:'2,4',mass:'6'}).text,'2,5 mL');
 assert.throws(()=>solve('density',{mass:'6',sampleVolume:'0'}),/større end 0/);
});
