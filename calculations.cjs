(function(root){
 'use strict';
 const node=typeof module!=='undefined'&&module.exports;
 const C=node?require('./compounds.cjs'):root.Compounds;
 const elements=node?require('./data/elements.js'):root.ELEMENTS;
 const masses=new Map(elements.map(e=>[e.symbol,e.atomic_mass]));
 const digits=new Intl.NumberFormat('da-DK',{maximumSignificantDigits:9,useGrouping:false});
 const scientific=new Intl.NumberFormat('da-DK',{notation:'scientific',maximumSignificantDigits:9});
 const fmt=x=>{
  if(x===0||(Math.abs(x)>=0.00001&&Math.abs(x)<1e9)) return digits.format(x);
  const [mantissa,exponent]=scientific.format(x).split('E');
  return `${mantissa} × 10${C.raised(exponent.replace(/[-−]/g,'⁻'))}`;
 };
 const modes={
  'limiting-reactant':{label:'Reaktion: Begrænsende reaktant (to reaktanter)',fields:['amount','knownCoef','amountB','targetCoef'],law:'Sammenlign n(A) / ν(A) og n(B) / ν(B)',hint:'A og B er reaktanterne i et afstemt skema. Brug startmængden for A i feltet Stofmængde n og koefficienterne for A (kendt) og B (målstof). Beregningen antager, at reaktionen forløber til ende.'},
  'percent-yield':{label:'Reaktion: Procentudbytte',fields:['actual','theoretical'],law:'Udbytte = m(praktisk) / m(teoretisk) × 100 %',hint:'Brug det målte og det teoretiske udbytte for samme produkt, begge i gram.'},
  'mass-percent':{label:'Blanding: Masseprocent',fields:['part','total'],law:'Masseprocent = m(stof) / m(blanding) × 100 %',hint:'Brug massen af hele blandingen, inklusive stoffet, ikke kun massen af opløsningsmidlet.'},
  density:{label:'Densitet ρ (g/mL)',fields:['mass','sampleVolume'],law:'ρ = m / V',hint:'Brug gram og mL. 1 mL svarer til 1 cm³.'},
  'density-mass':{label:'Densitet: Find masse (g)',fields:['density','sampleVolume'],law:'m = ρ × V',hint:'Brug g/mL og mL. 1 mL svarer til 1 cm³.'},
  'density-volume':{label:'Densitet: Find volumen (mL)',fields:['density','mass'],law:'V = m / ρ',hint:'Brug gram og g/mL. 1 mL svarer til 1 cm³.'},
  'mol-ratio':{label:'Reaktion: Stofmængdeforhold (mol)',fields:['amount','knownCoef','targetCoef'],law:'n(mål) = n(kendt) × ν(mål) / ν(kendt)',hint:'Brug koefficienterne foran stofferne i et afstemt skema, ikke atomindeks. Indtast 1 for en uskrevet koefficient. Brug den omsatte eller dannede mængde, ikke et eventuelt overskud.'},
  'molar-mass':{label:'Molarmasse M (g/mol)',fields:['formula'],law:'M = summen af atomernes bidrag'},
  'amount-mass':{label:'Stofmængde n ud fra masse (mol)',fields:['formula','mass'],law:'n = m / M'},
  mass:{label:'Masse m (g)',fields:['formula','amount'],law:'m = n × M'},
  concentration:{label:'Stofmængdekoncentration c (mol/L)',fields:['amount','volume'],law:'c = n / V'},
  'amount-solution':{label:'Stofmængde n i opløsning (mol)',fields:['concentration','volume'],law:'n = c × V'},
  volume:{label:'Opløsningens volumen V (L)',fields:['amount','concentration'],law:'V = n / c'},
  'dilution-start-volume':{label:'Fortynding: Volumen af stamopløsning V₁',fields:['c1','c2','v2','v2Unit','outputUnit'],law:'V₁ = c₂ × V₂ / c₁',dilution:true},
  'dilution-end-volume':{label:'Fortynding: Færdigt volumen V₂',fields:['c1','c2','v1','v1Unit','outputUnit'],law:'V₂ = c₁ × V₁ / c₂',dilution:true},
  'dilution-end-concentration':{label:'Fortynding: Slutkoncentration c₂',fields:['c1','v1','v1Unit','v2','v2Unit'],law:'c₂ = c₁ × V₁ / V₂',dilution:true}
 };
 const labels={amount:'Stofmængde n',mass:'Masse m',volume:'Opløsningens volumen V',concentration:'Koncentration c',c1:'Startkoncentration c₁',c2:'Slutkoncentration c₂',v1:'Volumen af stamopløsning V₁',v2:'Slutvolumen V₂'};
 function number(input,key,positive=false){
  const raw=String(input??'').trim().replace(/−/g,'-');
  const text=raw.replace(/\s*[×*]\s*10(?:\^([+-]?\d+)|([⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))$/u,
   (_,plain,raised)=>'e'+(plain??C.unraise(raised)));
  const valid=/^(\d+(?:[.,]\d+)?|[.,]\d+)(?:[eE][+-]?\d+)?$/.exec(text);
  const value=Number(text.replace(',','.'));
  const label=labels[key]??key;
  if(!valid||!Number.isFinite(value)||(value===0&&/[1-9]/.test(valid[1]))) throw new Error(`${label}: Skriv et gyldigt ikke-negativt tal uden enhed eller tusindtalsseparator, fx 2,5 × 10⁻³.`);
  if(positive&&value<=0) throw new Error(`${label} skal være større end 0.`);
  return value;
 }
 function coefficient(input,label){
  const text=String(input??'').trim();
  const value=Number(text);
  if(!/^\d+$/.test(text)||!Number.isSafeInteger(value)||value<1) throw new Error(`${label}: Skriv et positivt helt tal.`);
  return value;
 }
 function calculated(mode,value,unit,steps,source,nonzero=false){
  if(!Number.isFinite(value)||(nonzero&&value===0)) throw new Error('Resultatet ligger uden for beregnerens talområde.');
  return {value,unit,law:modes[mode].law,steps,source:`Basiskemi C, 3. udg., PDF-s. ${source}.`,text:`${fmt(value)} ${unit}`};
 }
 function liters(inputs,key,steps){
  const raw=number(inputs[key],key,true);
  if(inputs[`${key}Unit`]==='L') return raw;
  if(inputs[`${key}Unit`]!=='mL') throw new Error('Vælg mL eller L.');
  const value=raw/1000;
  if(value===0) throw new Error(`${labels[key]} er for lille til at omregne.`);
  steps.push(`${fmt(raw)} mL / 1000 = ${fmt(value)} L`);
  return value;
 }
 function dilution(mode,inputs){
  const {law}=modes[mode];
  const steps=['Stofmængden ændres ikke: n₁ = n₂, så c₁ × V₁ = c₂ × V₂.'];
  const c1=number(inputs.c1,'c1',true);
  const isConcentration=mode==='dilution-end-concentration';
  let base,unit,unchanged;
  if(isConcentration){
   const v1=liters(inputs,'v1',steps), v2=liters(inputs,'v2',steps);
   if(v2<v1) throw new Error('Slutvolumen kan ikke være mindre end startvolumen ved fortynding.');
   unchanged=v2===v1;
   base=c1*(v1/v2);
   unit='mol/L';
   steps.push(`Indsæt: (${fmt(c1)} mol/L × ${fmt(v1)} L) / (${fmt(v2)} L)`);
  }else{
   const c2=number(inputs.c2,'c2',true);
   if(c2>c1) throw new Error('Slutkoncentrationen kan ikke være højere end startkoncentrationen ved fortynding.');
   unchanged=c1===c2;
   unit=inputs.outputUnit;
   if(unit!=='L'&&unit!=='mL') throw new Error('Vælg mL eller L som resultatenhed.');
   const start=mode==='dilution-start-volume';
   const volume=liters(inputs,start?'v2':'v1',steps);
   const [numerator,denominator]=start?[c2,c1]:[c1,c2];
   base=(numerator/denominator)*volume;
   steps.push(`Indsæt: (${fmt(numerator)} mol/L × ${fmt(volume)} L) / (${fmt(denominator)} mol/L)`);
  }
  const value=unit==='mL'?base*1000:base;
  if(!Number.isFinite(value)||value<=0) throw new Error('Resultatet ligger uden for beregnerens talområde.');
  if(unit==='mL') steps.push(`${fmt(base)} L × 1000 = ${fmt(value)} mL`);
  if(unchanged) steps.push('Uændret koncentration: Der er ingen fortynding.');
  return {value,unit,law,steps,source:'Basiskemi C, 3. udg., PDF-s. 109–110.',text:`${fmt(value)} ${unit}`};
 }
 function solve(mode,inputs){
  if(!Object.hasOwn(modes,mode)) throw new Error('Vælg en beregning.');
  if(mode==='limiting-reactant'){
   const a=number(inputs.amount,'Stofmængde A'), b=number(inputs.amountB,'Stofmængde B');
   const ca=coefficient(inputs.knownCoef,'Koefficient A'), cb=coefficient(inputs.targetCoef,'Koefficient B');
   const x=a/ca, y=b/cb;
   if((a>0&&x===0)||(b>0&&y===0)) throw new Error('Resultatet ligger uden for beregnerens talområde.');
   const same=Math.abs(x-y)<=Math.max(x,y)*Number.EPSILON*4;
   const aLimits=x<y;
   const steps=[`A: ${fmt(a)} mol / ${ca} = ${fmt(x)} mol.`, `B: ${fmt(b)} mol / ${cb} = ${fmt(y)} mol.`];
   if(!same) steps.push(`${aLimits?'B':'A'} til overs: ${fmt(Math.min(aLimits?b:a,(aLimits?y-x:x-y)*(aLimits?cb:ca)))} mol.`);
   return {...calculated(mode,Math.min(x,y),'mol',steps,'93'),text:same?'Ingen i overskud':`${aLimits?'A':'B'} er begrænsende`};
  }
  if(mode==='percent-yield'||mode==='mass-percent'){
   const yieldMode=mode==='percent-yield';
   const a=number(yieldMode?inputs.actual:inputs.part,yieldMode?'Praktisk masse':'Stoffets masse');
   const b=number(yieldMode?inputs.theoretical:inputs.total,yieldMode?'Teoretisk masse':'Blandingens samlede masse',true);
   if(!yieldMode&&a>b) throw new Error('Stoffets masse kan ikke være større end blandingens samlede masse.');
   const steps=[`Indsæt: (${fmt(a)} g / ${fmt(b)} g) × 100.`];
   if(yieldMode&&a>b) steps.push('Over 100 %: Kontrollér enheder, vådt produkt, urenheder eller målefejl.');
   return calculated(mode,(a/b)*100,yieldMode?'%':'masse%',steps,yieldMode?'94':'104',a>0);
  }
  if(mode==='density'||mode.startsWith('density-')){
   const m=mode==='density-mass'?null:number(inputs.mass,'mass',true);
   const v=mode==='density-volume'?null:number(inputs.sampleVolume,'Prøvens volumen',true);
   const rho=mode==='density'?null:number(inputs.density,'Densitet',true);
   if(mode==='density') return calculated(mode,m/v,'g/mL',[`Indsæt: ${fmt(m)} g / ${fmt(v)} mL.`],'82–84',true);
   if(mode==='density-mass') return calculated(mode,rho*v,'g',[`Indsæt: ${fmt(rho)} g/mL × ${fmt(v)} mL.`],'82–84',true);
   return calculated(mode,m/rho,'mL',[`Indsæt: ${fmt(m)} g / (${fmt(rho)} g/mL).`],'82–84',true);
  }
  if(mode==='mol-ratio'){
   const n=number(inputs.amount,'amount');
   const known=coefficient(inputs.knownCoef,'Kendt koefficient');
   const target=coefficient(inputs.targetCoef,'Målstoffets koefficient');
   return calculated(mode,n*(target/known),'mol',[
    `Koefficientforhold (mål : kendt) = ${target} : ${known}.`,
    `Indsæt: ${fmt(n)} mol × (${target} / ${known}).`
   ],'93–94',n>0);
  }
  if(modes[mode].dilution) return dilution(mode,inputs);
  const {law,fields}=modes[mode];
  const steps=[];
  let value,unit,substitution='',source;
  if(fields.includes('formula')){
   const formula=C.normalize(inputs.formula??'');
   const atoms=C.parse(formula);
   let M=0;
   steps.push(`Aflæs atomtallene i ${C.pretty(formula)}.`);
   for(const [symbol,count] of Object.entries(atoms)){
    const mass=masses.get(symbol);
    if(!Number.isFinite(mass)||mass<=0) throw new Error(`Der mangler atommasse for ${symbol}.`);
    M+=mass*count;
    steps.push(`${count} × ${fmt(mass)} (${symbol}) = ${fmt(mass*count)} g/mol`);
   }
   steps.push(`Summen giver M = ${fmt(M)} g/mol.`);
   source='Basiskemi C, 3. udg., s. 85–87 (PDF-s. 88–90). Atommasser fra appens periodiske system.';
   if(mode==='molar-mass'){value=M;unit='g/mol';}
   if(mode==='amount-mass'){
    const m=number(inputs.mass,'mass');
    value=m/M;unit='mol';substitution=`${fmt(m)} g / ${fmt(M)} g/mol`;
   }
   if(mode==='mass'){
    const n=number(inputs.amount,'amount');
    value=n*M;unit='g';substitution=`${fmt(n)} mol × ${fmt(M)} g/mol`;
   }
  }else{
   source='Basiskemi C, 3. udg., s. 104–105 (PDF-s. 107–108).';
   const n=fields.includes('amount')?number(inputs.amount,'amount'):undefined;
   const c=fields.includes('concentration')?number(inputs.concentration,'concentration',mode==='volume'):undefined;
   let V;
   if(fields.includes('volume')){
    const raw=number(inputs.volume,'volume',true);
    if(inputs.volumeUnit==='mL'){
     V=raw/1000;
     if(V===0) throw new Error('Opløsningens volumen er for lille til at omregne.');
     steps.push(`${fmt(raw)} mL / 1000 = ${fmt(V)} L`);
    }else if(inputs.volumeUnit==='L') V=raw;
    else throw new Error('Vælg mL eller L.');
   }
   if(mode==='concentration'){value=n/V;unit='mol/L';substitution=`${fmt(n)} mol / ${fmt(V)} L`;}
   if(mode==='amount-solution'){value=c*V;unit='mol';substitution=`${fmt(c)} mol/L × ${fmt(V)} L`;}
   if(mode==='volume'){
    if(n===0) throw new Error('Ved en positiv koncentration skal stofmængden være større end 0 for at finde et positivt volumen.');
    value=n/c;unit='L';substitution=`${fmt(n)} mol / ${fmt(c)} mol/L`;
   }
  }
  if(!Number.isFinite(value)||(value===0&&substitution&&!/^0 /.test(substitution))) throw new Error('Resultatet ligger uden for beregnerens talområde.');
  if(substitution) steps.push(`Indsæt: ${substitution}`);
  return {value,unit,law,steps,source,text:`${fmt(value)} ${unit}`};
 }
 const api={modes,solve};
 if(node) module.exports=api; else root.Calculations=api;
})(globalThis);
