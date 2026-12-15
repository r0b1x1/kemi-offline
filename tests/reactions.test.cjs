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
test('rejects impossible or ambiguous input rather than guessing',()=>{
 assert.throws(()=>balance('Na + O2 -> NaCl'),/begge sider/);
 assert.throws(()=>balance('C + O2 -> CO + CO2'),/entydig/);
 assert.throws(()=>balance('H2 + O2 -> H2'),/begge sider/);
 assert.throws(()=>balance('H2 + O2 -> H2 + H2O2 + O2'),/entydig/);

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

test('bevarer ligevægtspilen og læser reversible pile fra tekst', () => {
 const {solve}=require('../reactions.cjs');
 for (const arrow of ['⇌','↔','<=>','<->']) {
  assert.equal(solve(`N₂ + H₂ ${arrow} NH₃`).balanced.equation,'N₂ + 3 H₂ ⇌ 2 NH₃');
 }
});

test('en pil uden produkter forklarer, hvad der mangler', () => {
 const {solve}=require('../reactions.cjs');
 assert.throws(()=>solve('H₂ + O₂ →'),/Skriv produkterne efter pilen/);
 assert.throws(()=>solve('→ H₂O'),/Skriv reaktanterne før pilen/);
});

test('afstemmer krystalvand uden at ændre stoffets formel',()=>{
 const result=balance('FeSO₄ · 7H₂O(s) -> FeSO4(s) + H2O(g)');
 assert.equal(result.equation,'FeSO₄·7H₂O(s) → FeSO₄(s) + 7 H₂O(g)');
 assert.deepEqual(result.coefficients,[1n,1n,7n]);
 assert.ok(result.atomCheck.every(row=>row.afterLeft===row.afterRight));
});

test('afstemmer ioner med tilstand, blandet notation og tætsiddende plusser',()=>{
 const result=balance('Fe^3+(aq)+Cl⁻(aq)->FeCl3(s)');
 assert.equal(result.equation,'Fe³⁺(aq) + 3 Cl⁻(aq) → FeCl₃(s)');
 assert.deepEqual(result.chargeCheck,{beforeLeft:2n,beforeRight:0n,afterLeft:0n,afterRight:0n});
 assert.equal(balance('Ag++Cl−→AgCl(s)').equation,'Ag⁺ + Cl⁻ → AgCl(s)');
});

test('skelner atomindeks fra ladning og afviser forkert ladningsbalance',()=>{
 assert.equal(balance('NH4++OH-->NH3+H2O').equation,'NH₄⁺ + OH⁻ → NH₃ + H₂O');
 assert.throws(()=>balance('Fe^2+ -> Fe^3+'),/ladning/i);
 assert.throws(()=>balance('Fe3+ + Cl- -> FeCl3'),/Fe\^3\+/);
});

test('halvreaktioner: tilføjer vand, hydrogenioner eller hydroxid og elektroner',()=>{
 const {solve}=require('../reactions.cjs');
 const acid=solve('MnO4^- -> Mn^2+','acid').balanced;
 assert.equal(acid.equation,'MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O');
 assert.deepEqual(acid.chargeCheck,{beforeLeft:-1n,beforeRight:2n,afterLeft:2n,afterRight:2n});
 assert.ok(acid.atomCheck.every(row=>row.afterLeft===row.afterRight));
 assert.equal(solve('MnO4^- -> MnO2','base').balanced.equation,'MnO₄⁻ + 2 H₂O + 3 e⁻ → MnO₂ + 4 OH⁻');
 assert.equal(solve('Fe^2+ -> Fe^3+','acid').balanced.equation,'Fe²⁺ → Fe³⁺ + e⁻');
 assert.equal(balance('O2 + H+ + e- -> H2O').equation,'O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O');
 assert.throws(()=>solve('Fe^2+ -> Cu^2+','acid'),/begge sider/);
 assert.throws(()=>solve('HCl -> Cl-','acid'),/ingen elektroner/i);
});

// Whole redox equations must conserve charge without leaving free electrons.
test('afstemmer et helt surt redoxskema uden frie elektroner',()=>{
 const {balance}=require('../reactions.cjs');
 const result=balance('Fe^2+ + MnO4^- -> Fe^3+ + Mn^2+','redox-acid');
 assert.deepEqual(result.coefficients,[5n,1n,8n,5n,1n,4n]);
 assert.match(result.equation,/8 H⁺/);
 assert.equal(result.chargeCheck.afterLeft,result.chargeCheck.afterRight);
 assert.equal(result.electrons,null);
});
test('neutral start rapporterer om H+ eller OH- dannes, i stedet for at bruge dem som reaktanter',()=>{
 const {balance}=require('../reactions.cjs');
 assert.match(balance('Fe^2+ + MnO4^- -> Fe^3+ + MnO2','redox-neutral').equation,/→.*4 OH⁻$/);
 assert.match(balance('IO3^- + SO2 -> I^- + SO4^2-','redox-neutral').equation,/→.*6 H⁺$/);
 assert.throws(()=>balance('Fe^2+ -> Fe^3+','redox-acid'),/ladning|afstemmes/);
});

test('viser et helt basisk redoxskema med vand og hydroxid, uden elektroner',()=>{
 const {balance}=require('../reactions.cjs');
 const r=balance('ClO^- + Br^- -> Cl^- + BrO3^-','redox-base');
 assert.equal(r.equation,'3 ClO⁻ + Br⁻ → 3 Cl⁻ + BrO₃⁻');
 assert.equal(r.chargeCheck.afterLeft,-4n);
 assert.equal(r.electrons,null);
 const s=balance('Cl2 -> Cl^- + ClO^-','redox-base');
 assert.equal(s.equation,'Cl₂ + 2 OH⁻ → Cl⁻ + ClO⁻ + H₂O');
});
