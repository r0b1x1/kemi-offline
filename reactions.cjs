(function(root){
 'use strict';
 const node=typeof module!=='undefined'&&module.exports;
 const {parse,pretty,normalize,gcd}=node?require('./compounds.cjs'):root.Compounds;
 const lcm=(a,b)=>a/gcd(a,b)*b;
 function readTerm(part){
  const term=normalize(part).replace(/\(([ₛₗˢˡᵍ])\)$/u,(_,phase)=>`(${({ₛ:'s',ₗ:'l',ˢ:'s',ˡ:'l',ᵍ:'g'})[phase]})`);
  const prefix=part.trim().match(/^([1-9]\d*)\s*/);
  return {formula:term.slice(prefix?.[0].length||0),inputCoefficient:BigInt(prefix?.[1]||'1')};
 }
 function balance(input){
  const text=String(input).trim();
  if(!text||text.length>500) throw new Error('Skriv et reaktionsskema på højst 500 tegn, fx H2 + O2 -> H2O.');
  if(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻^−]/.test(text)) throw new Error('Ionladninger og ioniske reaktionsskemaer understøttes ikke her.');
  const sides=text.split(/->|→|=|⇌/);
  if(sides.length!==2) throw new Error('Skriv én pil (-> eller →) mellem reaktanter og produkter.');
  const split=s=>s.split('+').map(part=>{
   const {formula,inputCoefficient}=readTerm(part);
   if(!formula||formula.endsWith('-')) throw new Error('Tjek plus-tegnene. Brug neutrale formler, ikke ioner.');
   return {formula,inputCoefficient,atoms:parse(formula.replace(/\((aq|s|l|g)\)$/,''))};
  });
  const left=split(sides[0]),right=split(sides[1]),terms=[...left,...right],n=terms.length;
  if(n>14) throw new Error('Brug højst 14 stoffer i ét skema.');
  for(const side of [left,right]) if(new Set(side.map(t=>t.formula)).size!==side.length) throw new Error('Samme formel står flere gange på én side. Skriv den kun én gang.');
  const keys=side=>new Set(side.flatMap(t=>Object.keys(t.atoms)));
  const a=keys(left),b=keys(right);
  const missing=[...new Set([...a,...b])].filter(s=>!a.has(s)||!b.has(s));
  if(missing.length) throw new Error(`Disse grundstoffer skal findes på begge sider: ${missing.join(', ')}.`);
  const rows=[...a].map(symbol=>terms.map((t,i)=>BigInt(t.atoms[symbol]||0)*(i<left.length?1n:-1n)));
  // Integer row elimination: scale each affected row, then reduce by its common divisor.
  const pivots=[];
  for(let col=0;col<n;col++){
   const r=pivots.length,found=rows.findIndex((row,i)=>i>=r&&row[col]!==0n);
   if(found<0) continue;
   [rows[r],rows[found]]=[rows[found],rows[r]];
   const pivot=rows[r];pivots.push(col);
   for(let i=0;i<rows.length;i++) if(i!==r&&rows[i][col]!==0n){
    const row=rows[i],next=row.map((v,j)=>v*pivot[col]-pivot[j]*row[col]);
    const d=next.reduce(gcd,0n)||1n;
    rows[i]=next.map(v=>v/d);
   }
  }
  if(pivots.length===n) throw new Error('Skemaet kan ikke afstemmes med positive koefficienter. Tjek formlerne.');
  if(pivots.length!==n-1) throw new Error('Skemaet har ikke én entydig afstemning. Tjek listen over stoffer.');
  const free=terms.findIndex((_,i)=>!pivots.includes(i));
  const scale=pivots.reduce((m,col,i)=>lcm(m,rows[i][col]<0n?-rows[i][col]:rows[i][col]),1n);
  const coefficients=terms.map((_,j)=>{
   if(j===free) return scale;
   const row=rows[pivots.indexOf(j)];
   return -row[free]*scale/row[j];
  });
  if(coefficients.some(n=>n<1n)) throw new Error('Skemaet kan ikke afstemmes med positive koefficienter. Tjek formlerne.');
  const divisor=coefficients.reduce(gcd,0n);
  for(let i=0;i<n;i++) coefficients[i]/=divisor;
  const equation=terms.map((t,i)=>`${coefficients[i]===1n?'':`${coefficients[i]} `}${pretty(t.formula)}`);
  const count=(side,symbol,coefficient)=>side.reduce((sum,t,i)=>sum+BigInt(t.atoms[symbol]||0)*coefficient(t,i),0n);
  const inputCoefficient=t=>t.inputCoefficient;
  const atomCheck=[...a].map(symbol=>({symbol,
   beforeLeft:count(left,symbol,inputCoefficient),beforeRight:count(right,symbol,inputCoefficient),
   afterLeft:count(left,symbol,(_,i)=>coefficients[i]),afterRight:count(right,symbol,(_,i)=>coefficients[left.length+i])
  }));
  const atoms=Object.fromEntries(atomCheck.map(({symbol,afterLeft})=>[symbol,afterLeft]));
  return {coefficients,atoms,atomCheck,equation:equation.slice(0,left.length).join(' + ')+' → '+equation.slice(left.length).join(' + ')};
 }
 const arrow=/->|→|=|⇌/;
 const key=formulas=>[...formulas].sort().join('+');
 const saltAcid={
  products:'Ca(NO3)2 + HCl',kind:'no-net-reaction',
  note:'Ingen nettoreaktion i vand. De samme opløste ioner står på begge sider; skemaet nedenfor viser kun en formel ombytning.'
 };
 const examples=new Map([
  [['CaCl2','HNO3'],saltAcid],
  [['H2','O2'],{products:'H2O',note:'Vand er produktet, når hydrogen forbrændes i oxygen.'}],
  [['HCl','NaOH'],{products:'NaCl + H2O',note:'Syre-base-neutralisation i vand: der dannes vand, og natrium- og chloridionerne bliver i opløsningen.'}],
  [['Ca(OH)2','HCl'],{products:'CaCl2 + H2O',note:'Syre-base-neutralisation: calciumhydroxid og saltsyre giver calciumchlorid og vand.'}],
  [['BaCl2','Na2SO4'],{products:'BaSO4(s) + NaCl(aq)',note:'Ved blanding af vandige opløsninger udfældes bariumsulfat som bundfald.'}]
 ].map(([formulas,example])=>[key(formulas),example]));
 function solve(input){
  const text=String(input).trim();
  if(arrow.test(text)) return {kind:'manual',balanced:balance(text)};
  if(!text||text.length>500) throw new Error('Skriv reaktanter eller et helt skema på højst 500 tegn, fx CaCl + HNO.');
  if(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻^−]/.test(text)) throw new Error('Ionladninger og ioniske reaktionsskemaer understøttes ikke her.');
  const terms=text.split('+').map(part=>{
   const {formula,inputCoefficient}=readTerm(part);
   const state=formula.match(/\((aq|s|l|g)\)$/)?.[1];
   const plain=state?formula.slice(0,-state.length-2):formula;
   parse(plain);
   return {plain,state,inputCoefficient};
  });
  // Only infer the two shorthands in this specific school example. Never change explicit indices.
  const assumptions=[];
  if(terms.length===2&&terms.some(t=>['CaCl','CaCl2'].includes(t.plain))&&terms.some(t=>['HNO','HNO3'].includes(t.plain))){
   for(const term of terms){
    const full=term.plain==='CaCl'?'CaCl2':term.plain==='HNO'?'HNO3':null;
    if(full){assumptions.push([term.plain,full]);term.plain=full;}
   }
  }
  const formulas=terms.map(t=>t.plain),example=examples.get(key(formulas));
  const compatible=terms.every(t=>!t.state||t.state===(['H2','O2'].includes(t.plain)?'g':'aq')||(t.plain==='Ca(OH)2'&&t.state==='s'));
  if(!example||!compatible) return {kind:'unknown',assumptions:[],note:'Intet sikkert produktforslag til denne kombination. Skriv hele skemaet med en pil (→ eller ->) og produkterne, så kan appen afstemme det.'};
  const left=terms.map(t=>`${t.inputCoefficient===1n?'':`${t.inputCoefficient} `}${t.plain}${t.state?`(${t.state})`:''}`).join(' + ');
  return {kind:example.kind||'suggestion',assumptions,note:example.note,balanced:balance(`${left} -> ${example.products}`)};
 }
 const api={balance,solve};
 if(node) module.exports=api; else root.Reactions=api;
})(globalThis);
