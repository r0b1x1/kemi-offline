(function(root){
 'use strict';
 const node=typeof module!=='undefined'&&module.exports;
 const {parse,pretty,normalize,gcd}=node?require('./compounds.cjs'):root.Compounds;
 const {readNeutral,formulaLabel,raised,unraise}=node?require('./compounds.cjs'):root.Compounds;
 const lcm=(a,b)=>a/gcd(a,b)*b;
 const arrow=/(<=>|<->|⇌|↔|->|→|=)/;
 const reversible=new Set(['<=>','<->','⇌','↔']);
 function readTerm(part){
  const term=normalize(part).replace(/\(([ₛₗˢˡᵍ])\)$/u,(_,phase)=>`(${({ₛ:'s',ₗ:'l',ˢ:'s',ˡ:'l',ᵍ:'g'})[phase]})`);
  const prefix=part.trim().match(/^([1-9]\d*)\s*/);
  return {formula:term.slice(prefix?.[0].length||0),inputCoefficient:BigInt(prefix?.[1]||'1')};
 }
 function splitSide(side){
  const parts=[];
  let start=0;
  for(let i=0;i<side.length;i++) if(side[i]==='+'){
   const before=side.slice(start,i).trimEnd(),after=side.slice(i+1).trimStart();
   // A bare + can end a charged species; the following + separates terms.
   if(/\^(?:\d+)?$/.test(before)||(!/[+⁺⁻−-]$/.test(before)&&before&&/^(?:$|\+|\((?:aq|s|l|g|[ₛₗˢˡᵍ])\))/.test(after))) continue;
   parts.push(side.slice(start,i));start=i+1;
  }
  parts.push(side.slice(start));
  return parts.map(readSpecies);
 }
 function readSpecies(part){
  const {formula,inputCoefficient}=readTerm(part);
  if(!formula) throw new Error('Tjek plus-tegnene: skriv et stof på begge sider af et adskillende +.');
  const phase=formula.match(/\s*(\((?:aq|s|l|g)\))$/)?.[1]||'';
  const substance=phase?formula.slice(0,-phase.length).trimEnd():formula;
  const match=substance.match(/(\^(\d{0,3})[+−-]|([⁰¹²³⁴⁵⁶⁷⁸⁹]{0,3})[⁺⁻]|[+−-])$/u);
  const plain=match?substance.slice(0,match.index):substance;
  const ambiguous=part.trim().replace(/^[1-9]\d*\s*/,'').match(/^([A-Z][a-z]?)(\d+)[+−-](?:\s*\([^()]+\))?$/u);
  if(ambiguous){
   const [,symbol,n]=ambiguous;
   throw new Error(`Tvetydig ionladning: skriv ${symbol}^${n}${match[0].replace('−','-')} for ladning ${n}, eller brug sænket atomindeks.`);
  }
  const magnitude=Number(match?.[2]||unraise(match?.[3]||'')||1);
  if(match&&magnitude===0) throw new Error('En neutral formel skal skrives uden ladning.');
  const charge=match?magnitude*(/[+⁺]$/.test(match[0])?1:-1):0;
  if(plain==='e'){
   if(charge!==-1||phase) throw new Error('Skriv elektronen som e- eller e⁻, uden tilstand.');
   return {formula:'e⁻',inputCoefficient,atoms:{},charge};
  }
  if(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻^+−]/u.test(plain)) throw new Error('Skriv ionladningen efter formlen, fx Fe^3+ eller SO₄²⁻, før en eventuel tilstand.');
  const parsed=readNeutral(plain+phase);
  const label=charge?(magnitude===1?'':raised(magnitude))+(charge>0?'⁺':'⁻'):'';
  return {formula:formulaLabel(parsed.formula)+label+phase,inputCoefficient,atoms:parsed.atoms,charge};
 }
 function balance(input,medium='manual'){
  const text=String(input).trim();
  if(!text||text.length>500) throw new Error('Skriv et reaktionsskema på højst 500 tegn, fx H2 + O2 -> H2O.');
  const sides=text.split(arrow);
  if(sides.length!==3) throw new Error('Skriv én pil (→ eller ⇌) mellem reaktanter og produkter.');
  const [reactants,separator,products]=sides;
  if(!reactants.trim()) throw new Error('Skriv reaktanterne før pilen.');
  if(!products.trim()) throw new Error('Skriv produkterne efter pilen. Kender du dem ikke, kan du fjerne pilen og prøve produktforslag.');
  const left=splitSide(reactants),right=splitSide(products),terms=[...left,...right],n=terms.length;
  if(n>14) throw new Error('Brug højst 14 stoffer i ét skema.');
  for(const side of [left,right]) if(new Set(side.map(t=>t.formula)).size!==side.length) throw new Error('Samme formel står flere gange på én side. Skriv den kun én gang.');
  if(medium==='redox-neutral'){
   // H+ and OH- can be interconverted with water. Choose the equivalent
   // representation that does not require either ion on the reactant side.
   const acid=balance(text,'redox-acid');
   return acid.mediumIonConsumed?balance(text,'redox-base'):acid;
  }
  if(!['manual','acid','base','redox-acid','redox-base'].includes(medium)) throw new Error('Vælg en afstemningstype.');
  const keys=side=>new Set(side.flatMap(t=>Object.keys(t.atoms)));
  const a=keys(left),b=keys(right);
  const automatic=medium!=='manual';
  const half=medium==='acid'||medium==='base';
  const helperNames=automatic?['H2O',medium.endsWith('acid')?'H+':'OH-']:[];
  if(half) helperNames.push('e-');
  const helpers=helperNames.map(readSpecies);
  if(automatic&&terms.some(t=>/^(?:H₂O(?:\(l\))?|H⁺(?:\(aq\))?|OH⁻(?:\(aq\))?|e⁻)$/.test(t.formula))) throw new Error('Skriv kun de stoffer, der omdannes. Appen indsætter hjælpestofferne. Vælg Helt skema, hvis du selv vil skrive dem.');
  const symbols=[...new Set([...a,...b,...helpers.flatMap(t=>Object.keys(t.atoms))])];
  const missing=symbols.filter(s=>(!automatic||!['H','O'].includes(s))&&(!a.has(s)||!b.has(s)));
  if(missing.length) throw new Error(`Disse grundstoffer skal findes på begge sider: ${missing.join(', ')}.`);
  const columns=[...terms,...helpers];
  // Helper coefficients can be positive (left), negative (right), or zero (omit).
  const signedRow=value=>columns.map((t,i)=>BigInt(value(t))*(i>=left.length&&i<n?-1n:1n));
  const rows=symbols.map(symbol=>signedRow(t=>t.atoms[symbol]||0));
  const ionic=automatic||terms.some(t=>t.charge);
  if(ionic) rows.push(signedRow(t=>t.charge));
  const impossible=ionic?'Skemaet kan ikke afstemmes med bevarelse af både atomer og ladning. Tjek formler og ladninger.':'Skemaet kan ikke afstemmes med positive koefficienter. Tjek formlerne.';
  const values=solveRows(rows,columns.length,n,impossible);
  if(half&&!values.at(-1)) throw new Error('Der skal ingen elektroner til for at afstemme dette skema. Brug Helt skema til en almindelig reaktion.');
  const withCoefficients=(side,offset)=>side.map((term,i)=>({term,value:values[offset+i]}));
  const finalLeft=withCoefficients(left,0),finalRight=withCoefficients(right,left.length);
  for(let i=0;i<helpers.length;i++){
   const value=values[n+i];
   if(value) (value>0n?finalLeft:finalRight).push({term:helpers[i],value:value>0n?value:-value});
  }
  const label=side=>side.map(({term,value})=>`${value===1n?'':`${value} `}${term.formula}`).join(' + ');
  const check=value=>({
   beforeLeft:left.reduce((sum,t)=>sum+BigInt(value(t))*t.inputCoefficient,0n),
   beforeRight:right.reduce((sum,t)=>sum+BigInt(value(t))*t.inputCoefficient,0n),
   afterLeft:finalLeft.reduce((sum,{term,value:coefficient})=>sum+BigInt(value(term))*coefficient,0n),
   afterRight:finalRight.reduce((sum,{term,value:coefficient})=>sum+BigInt(value(term))*coefficient,0n)
  });
  const atomCheck=symbols.map(symbol=>({symbol,...check(t=>t.atoms[symbol]||0)}))
   .filter(row=>row.beforeLeft||row.beforeRight||row.afterLeft||row.afterRight);
  const atoms=Object.fromEntries(atomCheck.map(({symbol,afterLeft})=>[symbol,afterLeft]));
  const coefficients=[...finalLeft,...finalRight].map(t=>t.value);
  const chargeCheck=ionic?check(t=>t.charge):null;
  const electrons=half?{count:values.at(-1)>0n?values.at(-1):-values.at(-1),side:values.at(-1)>0n?'left':'right'}:null;
  return {coefficients,atoms,atomCheck,chargeCheck,electrons,mediumIonConsumed:automatic&&values[n+1]>0n,equation:label(finalLeft)+(reversible.has(separator)?' ⇌ ':' → ')+label(finalRight)};
 }
 function solveRows(rows,n,positiveCount,impossible){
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
  if(pivots.length===n) throw new Error(impossible);
  if(pivots.length!==n-1) throw new Error('Skemaet har ikke én entydig afstemning. Tjek listen over stoffer.');
  const free=Array.from({length:n},(_,i)=>i).find(i=>!pivots.includes(i));
  const scale=pivots.reduce((m,col,i)=>lcm(m,rows[i][col]<0n?-rows[i][col]:rows[i][col]),1n);
  const coefficients=Array.from({length:n},(_,j)=>{
   if(j===free) return scale;
   const row=rows[pivots.indexOf(j)];
   return -row[free]*scale/row[j];
  });
  if(coefficients[0]<0n) for(let i=0;i<n;i++) coefficients[i]=-coefficients[i];
  if(coefficients.slice(0,positiveCount).some(n=>n<1n)) throw new Error(impossible);
  const divisor=coefficients.reduce(gcd,0n);
  return coefficients.map(value=>value/divisor);
 }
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
 function solve(input,medium='manual'){
  const text=String(input).trim();
  if(medium!=='manual') return {kind:'manual',balanced:balance(text,medium)};
  if(arrow.test(text)) return {kind:'manual',balanced:balance(text)};
  if(!text||text.length>500) throw new Error('Skriv reaktanter eller et helt skema på højst 500 tegn, fx CaCl + HNO.');
  if(splitSide(text).some(t=>t.charge)) throw new Error('Ved ioner skal du skrive hele skemaet med en pil og produkter.');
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
