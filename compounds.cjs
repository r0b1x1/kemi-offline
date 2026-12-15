(function(root){
 'use strict';
 const node=typeof module!=='undefined'&&module.exports;
 const elements=node?require('./data/elements.js'):root.ELEMENTS;
 const reference=node?require('./data/compound-reference.js'):root.COMPOUND_REFERENCE;
 const symbols=new Set(elements.map(e=>e.symbol));
 const subs='₀₁₂₃₄₅₆₇₈₉';
 const normalize=s=>String(s).trim().replace(/[₀-₉]/g,n=>String(subs.indexOf(n)));
 const pretty=s=>String(s).replace(/[0-9]/g,n=>subs[Number(n)]);
 const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
 function parse(input){
  const s=normalize(input);
  if(!s||s.length>120) throw new Error('Skriv en formel på 1–120 tegn, fx CaCl2 eller Al2(SO4)3.');
  let pos=0;
  const count=()=>{
   const digits=s.slice(pos).match(/^\d+/)?.[0];
   if(!digits) return 1;
   if(!/^[1-9]\d{0,2}$/.test(digits)) throw new Error('Indeks skal være mellem 1 og 999 uden foranstillet nul.');
   pos+=digits.length;return Number(digits);
  };
  function group(depth){
   const atoms={};
   while(pos<s.length&&s[pos]!==')'){
    let part;
    if(s[pos]==='('){
     if(depth===4) throw new Error('For mange indlejrede parenteser.');
     pos++;part=group(depth+1);
     if(s[pos++]!==')') throw new Error('Der mangler en slutparentes.');
    }else{
     const symbol=s.slice(pos).match(/^[A-Z][a-z]?/)?.[0];
     if(!symbol) throw new Error('Brug korrekte grundstofsymboler, fx Ca og Cl, uden ionladning eller koefficient.');
     if(!symbols.has(symbol)) throw new Error(`Ukendt grundstofsymbol: ${symbol}.`);
     pos+=symbol.length;part={[symbol]:1};
    }
    const n=count();
    for(const [key,value] of Object.entries(part)){
     atoms[key]=(atoms[key]||0)+n*value;
     if(atoms[key]>1000000) throw new Error('Formlen har for mange atomer til dette værktøj.');
    }
   }
   if(!Object.keys(atoms).length) throw new Error('En formel eller parentes kan ikke være tom.');
   return atoms;
  }
  const atoms=group(0);
  if(pos!==s.length) throw new Error('Der er en slutparentes uden en startparentes.');
  return atoms;
 }
 function readNeutral(input){
  const text=normalize(input);
  if(text.length>120) throw new Error('Skriv en formel på højst 120 tegn.');
  const match=text.match(/\s*\((aq|s|l|g)\)$/);
  const state=match?.[1];
  const substance=match?text.slice(0,match.index):text;
  const hydrate=substance.match(/^(.+?)\s*[·.•-]\s*([1-9]\d{0,2})?H2O$/u);
  const atoms=parse(hydrate?hydrate[1]:substance);
  const waters=hydrate?Number(hydrate[2]||1):0;
  if(waters){
   atoms.H=(atoms.H||0)+2*waters;
   atoms.O=(atoms.O||0)+waters;
  }
  return {atoms,waters,state,formula:hydrate?`${hydrate[1].trim()}·${hydrate[2]||''}H2O`:substance};
 }
 const entries=rows=>rows.map(([id,symbol,name,charge,group=false])=>({id,symbol,name,charge,group}));
 const cations=entries([
  ['Li','Li','lithium',1],['Na','Na','natrium',1],['K','K','kalium',1],['Ag','Ag','sølv',1],['NH4','NH4','ammonium',1,true],
  ['Mg','Mg','magnesium',2],['Ca','Ca','calcium',2],['Sr','Sr','strontium',2],['Ba','Ba','barium',2],['Zn','Zn','zink',2],
  ['Al','Al','aluminium',3],['Fe2','Fe','jern(II)',2],['Fe3','Fe','jern(III)',3],['Cu1','Cu','kobber(I)',1],['Cu2','Cu','kobber(II)',2],['Pb2','Pb','bly(II)',2],['Ni2','Ni','nikkel(II)',2]
 ]);
 const anions=entries([
  ['F','F','fluorid',-1],['Cl','Cl','chlorid',-1],['Br','Br','bromid',-1],['I','I','iodid',-1],['O','O','oxid',-2],['S','S','sulfid',-2],['N','N','nitrid',-3],
  ['OH','OH','hydroxid',-1,true],['NO3','NO3','nitrat',-1,true],['NO2','NO2','nitrit',-1,true],['SO4','SO4','sulfat',-2,true],['SO3','SO3','sulfit',-2,true],['CO3','CO3','carbonat',-2,true],['HCO3','HCO3','hydrogencarbonat',-1,true],['PO4','PO4','phosphat',-3,true],['HPO4','HPO4','hydrogenphosphat',-2,true],['S2O3','S2O3','thiosulfat',-2,true]
 ]);
 function combine(positive,negative){
  const a=cations.find(i=>i.id===positive),b=anions.find(i=>i.id===negative);
  if(!a||!b) throw new Error('Vælg en positiv og en negativ ion.');
  const d=Number(gcd(BigInt(a.charge),BigInt(-b.charge)));
  const ions=[{...a,count:-b.charge/d},{...b,count:a.charge/d}];
  const unit=(ion,n)=>n===1?ion.symbol:(ion.group?`(${ion.symbol})`:ion.symbol)+n;
  return {formula:ions.map(i=>unit(i,i.count)).join(''), name:a.name+b.name, ions};
 }
 const molecules=new Map(Object.entries({H2O:'vand',CO2:'carbondioxid',CO:'carbonmonoxid',NH3:'ammoniak',CH4:'methan',H2O2:'hydrogenperoxid',SO2:'svovldioxid',SO3:'svovltrioxid',NO:'nitrogenmonoxid',NO2:'nitrogendioxid',N2O:'dinitrogenoxid',HCl:'hydrogenchlorid',H2S:'hydrogensulfid',C2H6:'ethan',C2H5OH:'ethanol',C6H12O6:'glucose (almindeligt eksempel; ikke et entydigt navn ud fra formlen)'}));
 // Compare explicit ion units, not just atom totals: a rearranged formula need not describe the same substance.
 const unitPattern=ion=>ion.group?`(?:${ion.symbol}|\\(${ion.symbol}\\)[1-9]\\d{0,2})`:`${ion.symbol}[1-9]?\\d{0,2}`;
 function inspect(input){
  const formula=normalize(input),atoms=parse(formula);
  const name=molecules.get(formula);
  if(name) return {kind:'molecule',formula,atoms,name};
  if(Object.keys(atoms).length===1) return {kind:'element',formula,atoms,name:elements.find(e=>e.symbol===Object.keys(atoms)[0]).name_da};
  const choices=[];
  for(const a of cations) for(const b of anions){
   if(!new RegExp(`^${unitPattern(a)}${unitPattern(b)}$`).test(formula)) continue;
   const choice=combine(a.id,b.id);
   choices.push({...choice,match:formula===choice.formula});
  }
  return {kind:choices.length?'ionic':'unknown',formula,atoms,choices};
 }
 const supers='⁰¹²³⁴⁵⁶⁷⁸⁹';
 const raised=n=>String(n).replace(/\d/g,d=>supers[Number(d)]);
 const unraise=s=>s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,d=>String(supers.indexOf(d))).replace(/⁺/g,'+').replace(/⁻/g,'-');
 const ionLabel=i=>pretty(i.symbol)+(Math.abs(i.charge)===1?'':raised(Math.abs(i.charge)))+(i.charge>0?'⁺':'⁻');
 const formulaLabel=s=>String(s).split('·').map((part,i)=>{
  const coefficient=i?(part.match(/^\d+/)?.[0]||''):'';
  return coefficient+pretty(part.slice(coefficient.length));
 }).join('·');
 const names=new Map(),formulas=new Map(),ionFormulas=new Map();
 const nameKey=s=>s.toLowerCase().replace(/\s+/gu,'').replace(/[−–]/gu,'-')
  .replace(/klor/g,'chlor').replace(/fosf/g,'phosph')
  .replace(/\(([+-])(\d+)\)/g,'($2$1)');
 const nameParts=ion=>{
  const base=ion.name.replace(/\([IVX]+\)$/,'');
  return [ion.name,`${base}(${Math.abs(ion.charge)}${ion.charge>0?'+':'-'})`];
 };
 function add(index,key,row){
  if(!index.has(key)) index.set(key,[]);
  const list=index.get(key);
  if(!list.includes(row)) list.push(row);
 }
 function record(row,{extraNames=[],extraFormulas=[],ionKeys=[]}={}){
  for(const name of [row.name,...(row.aliases||[]),...extraNames]) add(names,nameKey(name),row);
  if(row.kind!=='ion') for(const formula of [row.formula,...extraFormulas]) add(formulas,formula,row);
  for(const key of ionKeys) add(ionFormulas,key,row);
 }
 for(const e of elements){
  const aliases={Co:['kobolt'],C:['kulstof'],O:['ilt'],H:['brint'],N:['kvælstof'],P:['fosfor'],Cl:['klor']}[e.symbol]||[];
  record({kind:'element',formula:e.symbol,name:e.name_da,number:e.number,aliases},{extraNames:[String(e.number),e.symbol,e.name]});
 }
 const knownMolecules=new Map(reference.molecules.map(row=>[row[0],row]));
 for(const [formula,name] of molecules) if(!knownMolecules.has(formula)) knownMolecules.set(formula,[formula,name,[]]);
 for(const [formula,name,aliases,note] of knownMolecules.values()){
  record({kind:formula.endsWith('(aq)')?'solution':'molecule',formula,name,aliases,note,atoms:parse(formula.replace(/\(aq\)$/,''))});
 }
 const allIons=[...cations,...anions,...reference.extraIons.map(([id,symbol,name,charge,aliases])=>({id,symbol,name,charge,aliases}))];
 for(const ion of allIons){
  const {symbol,name,charge,aliases}=ion;
  const magnitude=Math.abs(charge),sign=charge>0?'+':'-';
  const keys=[`${symbol}${magnitude}${sign}`,`${symbol}${sign}${magnitude}`,`${symbol}^${magnitude}${sign}`,`${symbol}^${sign}${magnitude}`];
  if(magnitude===1) keys.push(symbol+sign,symbol+'^'+sign);
  const unicode=charge>0?'⁺':'⁻';
  keys.push(`${symbol}${raised(magnitude)}${unicode}`);
  if(magnitude===1) keys.push(symbol+unicode);
  record({kind:'ion',formula:symbol,name,charge,aliases,atoms:parse(symbol),label:ionLabel(ion)},
   {extraNames:[...nameParts(ion),`${name}ion`,`${name}-ion`],ionKeys:keys});
 }
 const pairs=new Map(reference.salts.map(([a,b,aliases])=>[`${a}:${b}`,aliases]));
 for(const a of cations) for(const b of anions){
  const choice=combine(a.id,b.id),aliases=pairs.get(`${a.id}:${b.id}`);
  const base=a.name.replace(/\([IVX]+\)$/,'');
  record({...choice,kind:aliases?'ionic':'ionic-model',aliases,atoms:parse(choice.formula)},
   {extraNames:[...nameParts(a).map(name=>name+b.name),base+b.name]});
 }
 for(const [a,b,count,name,aliases] of reference.hydrates){
  const choice=combine(a,b),atoms=parse(choice.formula);
  atoms.H=(atoms.H||0)+count*2;atoms.O=(atoms.O||0)+count;
  const tail=`${count}H2O`;
  record({...choice,baseFormula:choice.formula,formula:`${choice.formula}·${tail}`,kind:'hydrate',name,aliases,atoms,waters:count},
   {extraFormulas:[`${choice.formula}.${tail}`,`${choice.formula}•${tail}`,`${choice.formula}-${tail}`]});
 }
 function lookup(input){
  const raw=String(input).trim();
  if(!raw||raw.length>120) return [];
  const compact=raw.replace(/\s+/gu,'').replace(/[−–]/gu,'-')
   .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)[+-]$/u, (suffix)=>suffix.slice(0,-1)+(suffix.endsWith('+')?'⁺':'⁻'))
   .replace(/\^([⁺⁻]|[⁰¹²³⁴⁵⁶⁷⁸⁹]+[⁺⁻])$/u,'$1');
  const formula=normalize(compact);
  // Exact case for molecular formulas and ions. Names are case-insensitive.
  if(ionFormulas.has(formula)){
   // A Unicode subscript immediately before a plain sign is an atom count,
   // not an ASCII charge magnitude. Require a matching explicit ion notation.
   if(/[₀-₉][+-]$/.test(compact)) return ionFormulas.get(formula).filter(row=>row.formula===formula.slice(0,-1));
   return ionFormulas.get(formula);
  }
  const mixed=compact.match(/^(.+?)(\^?)(\d+)([⁺⁻])$/u);
  if(mixed){
   const [,base,,magnitude,sign]=mixed;
   return ionFormulas.get(normalize(base)+raised(magnitude)+sign)||[];
  }
  return formulas.get(formula)||names.get(nameKey(raw))||[];
 }
 const api={parse,readNeutral,inspect,combine,cations,anions,normalize,pretty,raised,unraise,gcd,lookup,formulaLabel,ionLabel};
 if(node) module.exports=api; else root.Compounds=api;
})(globalThis);
