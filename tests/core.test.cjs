const {test}=require('node:test');
const assert=require('node:assert/strict');
test('search finds Danish, English, symbol and exact atomic number',()=>{
 const c=require('../core.cjs'),e=require('../data/elements.js');
 for(const q of ['jern','iron','Fe','26']) assert.ok(c.search(e,q).some(x=>x.number===26));
 assert.equal(c.search(e,'26').length,1);
 assert.equal(c.search(e,'<script>nope').length,0);
 assert.equal(c.search(e,'').length,118);
});
test('properties preserve missing values, normalized density and correct Celsius conversion',()=>{
 const c=require('../core.cjs'),e=require('../data/elements.js');
 assert.equal(c.value(e[0],'melt','C'),13.99-273.15);
 assert.equal(c.value(e[0],'melt','K'),13.99);
 assert.equal(c.value(e[0],'density','C'),0.00008988);
 assert.equal(c.value(e[1],'electronegativity','C'),null);
 assert.equal(c.value(e[0],'ionization','C'),1312);
 assert.equal(c.format(null),'—');
 assert.notEqual(c.format(0),'—');
});
test('phase estimate handles boiling, sublimation, helium and unknown data',()=>{
 const c=require('../core.cjs'),e=require('../data/elements.js');
 assert.equal(c.phase(e[25],20),'Fast');
 assert.equal(c.phase(e[79],20),'Flydende');
 assert.equal(c.phase(e[0],20),'Gas');
 assert.equal(c.phase(e[5],4000),'Gas (sublimation)');
 assert.equal(c.phase(e[1],-273),'Ukendt / trykafhængig');
 assert.equal(c.phase(e[117],20),'Ukendt / teoretisk');
 assert.equal(c.phase(e[0],-300),'Ugyldig temperatur');
});
test('bundled masses do not concatenate uncertainty digits',()=>{
 const e=require('../data/elements.js');
 assert.equal(e[25].atomic_mass,55.845);
 assert.equal(e[1].atomic_mass,4.0026);
 assert.equal(e[107].atomic_mass,277);
 assert.equal(e[114].atomic_mass,290);
});
