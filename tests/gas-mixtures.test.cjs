'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {solve}=require('../calculations.cjs');
test('all ideal gas rearrangements use kPa, L, K and mol',()=>{
 const inputs={gasP:'100',gasV:'24,943387854',gasT:'300',amount:'1'};
 for(const [mode,expected] of [['gas-amount',1],['gas-volume',24.943387854],['gas-pressure',100],['gas-temperature',300]]){
  assert.ok(Math.abs(solve(mode,inputs).value/expected-1)<1e-8,mode);
 }
 assert.throws(()=>solve('gas-volume',{...inputs,gasT:'0'}),/større end 0/);
});
test('mass ppm and g/L do not conflate mass and volume',()=>{
 assert.equal(solve('mass-ppm',{part:'0,0025',total:'500'}).text,'5 ppm (m/m)');
 assert.throws(()=>solve('mass-ppm',{part:'2',total:'1'}),/større end/);
 assert.equal(solve('mass-concentration',{mass:'1,5',volume:'250',volumeUnit:'mL'}).text,'6 g/L');
 assert.throws(()=>solve('mass-concentration',{mass:'1',volume:'0',volumeUnit:'L'}),/større end 0/);
});

test('idealgas læser bar og Celsius og viser begge omregninger',()=>{
 const result=solve('gas-volume',{amount:'1',gasP:'1',gasPUnit:'bar',gasT:'26,85',gasTUnit:'°C'});
 assert.equal(result.text,'24,9433879 L');
 assert.match(result.steps.join('\n'),/100 kPa/);
 assert.match(result.steps.join('\n'),/300 K/);
 assert.throws(()=>solve('gas-volume',{amount:'1',gasP:'1',gasPUnit:'bar',gasT:'-273,15',gasTUnit:'°C'}),/absolut/i);
});

test('massekoncentration i luft omregnes til mg/m³ og sammenlignes med en angivet grænse',()=>{
 const result=solve('air-concentration',{mass:'0,02',airVolume:'25',airLimit:'0,5'});
 assert.equal(result.text,'0,8 mg/m³');
 assert.match(result.steps.join('\n'),/over grænsen/);
 assert.equal(solve('air-concentration',{mass:'0,02',airVolume:'25',airLimit:'0,8'}).steps.at(-1).includes('lig med'),true);
});
