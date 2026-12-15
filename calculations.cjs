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
 const gasHint='Idealgasmodellen: Vælg absolut tryk i kPa eller bar og temperatur i K eller °C. Volumen er i L. Modellen er en tilnærmelse for virkelige gasser.';
 const gasKeys={gasP:['Absolut tryk p','kPa'],gasV:['Gasvolumen V','L'],amount:['Stofmængde n','mol'],gasT:['Absolut temperatur T','K']};
 const gasModes={
  'gas-amount':['Stofmængde n','n = p × V / (R × T)','amount'],
  'gas-volume':['Volumen V','V = n × R × T / p','gasV'],
  'gas-pressure':['Tryk p','p = n × R × T / V','gasP'],
  'gas-temperature':['Temperatur T','T = p × V / (n × R)','gasT']
 };
 const modes={
  ...Object.fromEntries(Object.entries(gasModes).map(([key,[label,law,unknown]])=>[key,{label:`Idealgas: ${label} (${gasKeys[unknown][1]})`,law,fields:Object.keys(gasKeys).filter(field=>field!==unknown),hint:gasHint,keywords:'idealgasloven gas gasser pv nrt'}])),
  'mass-ppm':{label:'Blanding: ppm efter masse',fields:['part','total'],law:'ppm (m/m) = m(stof) / m(blanding) × 10⁶',hint:'Begge masser i gram. Gælder ppm efter masse, ikke ppm efter volumen; 1 ppm (m/m) = 1 mg/kg.',keywords:'ppm milliontedele mg/kg massefraktion'},
  'mass-concentration':{label:'Blanding: Massekoncentration (g/L)',fields:['mass','volume'],law:'Massekoncentration = m(stof) / V(opløsning)',hint:'Brug det opløste stofs masse og volumen af den færdige opløsning. Resultatet er g/L, ikke mol/L.',keywords:'gram pr liter g/l massekoncentration'},
  'air-concentration':{label:'Luft: Gennemsnitlig massekoncentration (mg/m³)',fields:['mass','airVolume','airLimit'],law:'Massekoncentration = m i mg / V i m³',hint:'Regnemodel med jævn fordeling i hele luftvolumenet. En grænse er valgfri; dette regnestykke er ikke en vurdering af faktisk eksponering eller sikkerhed.',keywords:'luft lokale mg/m³ mg/m3 mg pr kubikmeter grænseværdi'},
  'ph-hydronium':{label:'Syre-base: pH ud fra [H₃O⁺]',fields:['hydronium'],law:'pH ≈ −log₁₀([H₃O⁺] / (1 mol/L))',hint:'Brug den aktuelle oxoniumkoncentration. Brug ikke en svag syres formelle koncentration. Koncentrationsmodellen er en tilnærmelse for fortyndede vandige opløsninger.'},
  'ph-hydroxide':{label:'Syre-base: pH ud fra [OH⁻]',fields:['hydroxide'],law:'pH ≈ 14 − pOH ved 25 °C',hint:'Brug den aktuelle hydroxidkoncentration i en fortyndet vandig opløsning ved 25 °C.'},
  'hydronium-ph':{label:'Syre-base: [H₃O⁺] ud fra pH',fields:['ph'],law:'[H₃O⁺] ≈ 10⁻ᵖᴴ mol/L',hint:'Koncentrationsmodellen er en tilnærmelse for fortyndede vandige opløsninger. pH er uden enhed.'},
  titration:{label:'Titrering: Ukendt koncentration (mol/L)',fields:['titrantC','titrantV','titrantUnit','titrantCoef','analyteV','analyteUnit','analyteCoef'],law:'c(prøve) = c(titrant) × V(titrant) / V(prøve) × ν(prøve) / ν(titrant)',hint:'Brug forbruget ved ækvivalenspunktet, prøvevolumen før tilsætning og koefficienter fra det afstemte syre-base- eller redoxskema. Metoden antager én kendt, fuldstændig reaktion.'},
  'limiting-reactant':{label:'Reaktion: Begrænsende reaktant (to reaktanter)',fields:['amount','knownCoef','amountB','targetCoef'],law:'Sammenlign n(A) / ν(A) og n(B) / ν(B)',hint:'A og B er reaktanterne i et afstemt skema. Brug startmængden for A i feltet Stofmængde n og koefficienterne for A (kendt) og B (målstof). Beregningen antager, at reaktionen forløber til ende.'},
  'percent-yield':{label:'Reaktion: Procentudbytte',fields:['actual','theoretical'],law:'Udbytte = m(praktisk) / m(teoretisk) × 100 %',hint:'Brug det målte og det teoretiske udbytte for samme produkt, begge i gram.'},
  'mass-percent':{label:'Blanding: Masseprocent',fields:['part','total'],law:'Masseprocent = m(stof) / m(blanding) × 100 %',hint:'Brug massen af hele blandingen, inklusive stoffet, ikke kun massen af opløsningsmidlet.'},
  density:{label:'Densitet ρ (g/mL)',fields:['mass','sampleVolume'],law:'ρ = m / V',hint:'Brug gram og mL. 1 mL svarer til 1 cm³.'},
  'density-mass':{label:'Densitet: Find masse (g)',fields:['density','sampleVolume'],law:'m = ρ × V',hint:'Brug g/mL og mL. 1 mL svarer til 1 cm³.'},
  'density-volume':{label:'Densitet: Find volumen (mL)',fields:['density','mass'],law:'V = m / ρ',hint:'Brug gram og g/mL. 1 mL svarer til 1 cm³.'},
  'mol-ratio':{label:'Reaktion: Stofmængdeforhold (mol)',fields:['amount','knownCoef','targetCoef'],law:'n(mål) = n(kendt) × ν(mål) / ν(kendt)',hint:'Brug koefficienterne foran stofferne i et afstemt skema, ikke atomindeks. Indtast 1 for en uskrevet koefficient. Brug den omsatte eller dannede mængde, ikke et eventuelt overskud.'},
  'molar-mass':{label:'Molarmasse M (g/mol)',fields:['formula'],law:'M = summen af atomernes bidrag'},
  'element-percent':{label:'Grundstof: Masseprocent i en forbindelse',fields:['formula','element'],law:'Masseprocent = antal X × M(X) / M(forbindelse) × 100 %',hint:'Skriv hele formlen uden koefficient eller ionladning og symbolet for ét grundstof. Krystalvand tæller med. Resultatet gælder stoffet, ikke en opløsning af det.',keywords:'grundstoffets masseandel massefraktion sammensætning vægtprocent procent formel krystalvand'},
  'isotope-mass':{label:'Isotoper: Vægtet atommasse (u)',fields:['isotopeMasses','isotopePercents'],law:'Gennemsnitlig atommasse = Σ(masse × procentandel / 100)',hint:'Adskil tallene med semikolon i begge felter. Skriv isotopmasserne i u og de tilsvarende antalprocenter i samme rækkefølge. Procenterne skal give 100 % i alt.',keywords:'isotop isotopmasse isotopfordeling gennemsnit gennemsnitlig gennemsnitsmasse forekomst hyppighed'},
  'atom-particles':{label:'Atom eller ion: Protoner, neutroner og elektroner',fields:['atomicNumber','massNumber','charge'],law:'Protoner = Z, neutroner = A − Z, elektroner = Z − q',hint:'Brug heltalligt massetal for én isotop, ikke den gennemsnitlige atommasse. Angiv ladning med fortegn, fx +2 eller −1. Tomt felt betyder neutralt atom. Beregningen kontrollerer ikke, om isotopen eller ionen findes.',keywords:'isotop isotoper enatomig ionladning partikeltal partikelantal atomnummer nukleontal massetal'},
  'ion-shells':{label:'Atom eller ion: Elektronskaller og elektronkonfiguration',fields:['atomicNumber','charge'],law:'Elektroner = Z − q',hint:'Brug atomnummer og ladningstal, fx −1 eller +2. Opslaget dækker neutrale atomer og et udvalg af almindelige enatomige ioner.',keywords:'elektronstruktur elektronfordeling ædelgas ædelgasstruktur ion elektronskaller'},
  'amount-mass':{label:'Stofmængde n ud fra masse (mol)',fields:['formula','mass'],law:'n = m / M'},
  'amount-particles':{label:'Partikler: Find stofmængde (mol)',fields:['particles'],law:'n = N / Nₐ',hint:'N er antal atomer, molekyler, ioner eller formelenheder af den valgte type.',keywords:'avogadro antal molekyler atomer ioner formelenheder'},
  'particles-amount':{label:'Partikler: Find antal ud fra stofmængde',fields:['amount'],law:'N = n × Nₐ',hint:'Stofmængden skal gælde den type partikel, du vil tælle. Måledata kan give et afrundet antal.',keywords:'avogadro partikelantal antal molekyler atomer ioner formelenheder'},
  mass:{label:'Masse m (g)',fields:['formula','amount'],law:'m = n × M'},
  'amount-given-molar-mass':{label:'Stofmængde med opgivet molarmasse (mol)',fields:['mass','molarMass'],law:'n = m / M',hint:'Skriv massen i g og den opgivne molarmasse i g/mol. Ingen formel kræves.',keywords:'opgivet kendt molarmasse uden formel'},
  'mass-given-molar-mass':{label:'Masse med opgivet molarmasse (g)',fields:['amount','molarMass'],law:'m = n × M',hint:'Skriv stofmængden i mol og den opgivne molarmasse i g/mol. Ingen formel kræves.',keywords:'opgivet kendt molarmasse uden formel'},
  concentration:{label:'Stofmængdekoncentration c (mol/L)',fields:['amount','volume'],law:'c = n / V'},
  'ion-concentration':{label:'Opløsning: Ionkoncentration (mol/L)',fields:['concentration','ionCount'],law:'[ion] = c(salt) × antal af den valgte ion pr. formelenhed',hint:'Brug saltets formelle koncentration i den færdige opløsning. Tæl kun den valgte ion, ikke dens ladning. For CaCl₂ er antallet 2 for Cl⁻ og 1 for Ca²⁺. Forudsætter fuldstændig opløsning og dissociation uden efterfølgende reaktioner. Beregner ikke syre-base-ligevægte.',keywords:'aktuel koncentration ion ioner ionkoncentrationer salt dissociation formel'},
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
  return {value,unit,law:modes[mode].law,steps,source:`Basiskemi C, 3. udg., PDF-s. ${source}.`,text:unit?`${fmt(value)} ${unit}`:fmt(value)};
 }
 function liters(inputs,key,steps,unitKey=`${key}Unit`,label=labels[key]){
  const raw=number(inputs[key],label??key,true);
  if(inputs[unitKey]==='L') return raw;
  if(inputs[unitKey]!=='mL') throw new Error('Vælg mL eller L.');
  const value=raw/1000;
  if(value===0) throw new Error(`${label??key} er for lille til at omregne.`);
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
 function isotopeMass(inputs){
  const masses=String(inputs.isotopeMasses??'').split(';');
  const percents=String(inputs.isotopePercents??'').split(';');
  if(masses.length!==percents.length) throw new Error('Skriv én procentandel for hver isotopmasse. Adskil tallene med semikolon.');
  const steps=[];
  let total=0, mean=0;
  for(let i=0;i<masses.length;i++){
   const mass=number(masses[i],`Isotopmasse ${i+1}`,true);
   const percent=number(percents[i],`Procentandel ${i+1}`);
   if(percent>100) throw new Error('En procentandel kan højst være 100 %.');
   const term=mass*(percent/100);
   total+=percent;
   mean+=term;
   steps.push(`Isotop ${i+1}: ${fmt(mass)} u × ${fmt(percent)} / 100 = ${fmt(term)} u.`);
  }
  if(Math.abs(total-100)>1e-9) throw new Error(`Procentandelene giver ${fmt(total)} %. De skal give 100 % tilsammen.`);
  steps.push(`Læg bidragene sammen: ${fmt(mean)} u.`);
  return calculated('isotope-mass',mean,'u',steps,'17–20',true);
 }
 function atomParticles(inputs){
  const z=coefficient(inputs.atomicNumber,'Atomnummer Z');
  const atom=elements.find(e=>e.number===z);
  if(!atom) throw new Error('Vælg et atomnummer fra det periodiske system (1–118).');
  const a=coefficient(inputs.massNumber,'Massetal A');
  if(a<z) throw new Error('Massetallet A kan ikke være mindre end atomnummeret Z.');
  const raw=String(inputs.charge??'').trim().replace(/−/g,'-')||'0';
  const q=Number(raw);
  if(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(q)||!Number.isSafeInteger(z-q)) throw new Error('Ladningstallet skal være et helt tal inden for beregnerens talområde.');
  if(q>z) throw new Error('Ladningen kan ikke give et negativt antal elektroner.');
  const value={protons:z,neutrons:a-z,electrons:z-q};
  const steps=[`Z = ${z} svarer til ${atom.symbol} med ${z} proton${z===1?'':'er'}.`,`Neutroner: ${a} − ${z} = ${a-z}.`,`Elektroner: ${z} − (${q}) = ${z-q}.`];
  const text=`${atom.symbol}: ${z} proton${z===1?'':'er'}, ${a-z} neutron${a-z===1?'':'er'}, ${z-q} elektron${z-q===1?'':'er'}`;
  return {value,unit:'',law:modes['atom-particles'].law,steps,source:'Basiskemi C, 3. udg., PDF-s. 17–20 og 34–38.',text};
 }
 function ionShells(inputs){
  const z=coefficient(inputs.atomicNumber,'Atomnummer Z');
  const atom=elements.find(e=>e.number===z);
  if(!atom) throw new Error('Vælg et atomnummer fra det periodiske system (1–118).');
  const raw=String(inputs.charge??'').trim().replace(/−/g,'-')||'0';
  if(!/^[+-]?\d+$/.test(raw)) throw new Error('Ladningstallet skal være et helt tal.');
  const q=Number(raw);
  const noble=new Set(['He','Ne','Ar','Kr','Xe','Rn']);
  const closed=elements.find(e=>e.number===z-q&&noble.has(e.symbol));
  const transition={'26:2':'Ar 3d6','26:3':'Ar 3d5','27:2':'Ar 3d7','28:2':'Ar 3d8','29:1':'Ar 3d10','29:2':'Ar 3d9','30:2':'Ar 3d10'};
  const ions={H:[1,-1],Li:[1],Be:[2],B:[3],N:[-3],O:[-2],F:[-1],Na:[1],Mg:[2],Al:[3],P:[-3],S:[-2],Cl:[-1],K:[1],Ca:[2],Sc:[3],Se:[-2],Br:[-1],Rb:[1],Sr:[2],I:[-1],Cs:[1],Ba:[2]};
  let configuration;
  if(q===0) configuration=atom.electron_configuration;
  else if(Object.hasOwn(transition,`${z}:${q}`)) configuration=transition[`${z}:${q}`].replace('Ar',elements[17].electron_configuration);
  else if(Object.hasOwn(ions,atom.symbol)&&ions[atom.symbol].includes(q)) configuration=closed?.electron_configuration??(z-q===0?'':z-q===2?'1s2':null);
  if(configuration==null) throw new Error('Appen understøtter ikke denne ionkonfiguration. Brug metodeopslaget til at undersøge ionen.');
  const shells=[];
  for(const [,n,count] of configuration.matchAll(/(\d)[spdf](\d+)/g)) shells[n-1]=(shells[n-1]??0)+Number(count);
  if(shells.reduce((sum,n)=>sum+n,0)!==z-q) throw new Error('Der mangler sikre konfigurationsdata for denne partikel.');
  const label=q===0?atom.symbol:C.ionLabel({symbol:atom.symbol,charge:q});
  const display=configuration.replace(/([spdf])(\d+)/g,(_,orbital,n)=>orbital+C.raised(n));
  const steps=[`Elektroner: ${z} − (${q}) = ${z-q}.`,`Elektronkonfiguration: ${display||'ingen elektroner'}.`];
  if(q!==0&&closed) steps.push(`Ionen har samme elektronkonfiguration som ${closed.symbol}.`);
  if(Object.hasOwn(transition,`${z}:${q}`)) steps.push('Ved dannelse af disse overgangsmetalioner fjernes 4s-elektroner før 3d-elektroner.');
  return {value:shells,unit:'',law:modes['ion-shells'].law,steps,source:'Neutrale konfigurationer: appens grundstofdata. Metode: Basiskemi C, 3. udg., PDF-s. 34–38 og metodeopslaget Elektronkonfiguration.',text:`${label}: ${shells.join(' · ')||'ingen elektroner'}`};
 }
 function solve(mode,inputs){
  if(!Object.hasOwn(modes,mode)) throw new Error('Vælg en beregning.');
  if(mode==='ion-shells') return ionShells(inputs);
  if(mode==='amount-given-molar-mass'||mode==='mass-given-molar-mass'){
   const toAmount=mode==='amount-given-molar-mass';
   const M=number(inputs.molarMass,'Molarmasse',true);
   const x=toAmount?number(inputs.mass,'mass'):number(inputs.amount,'amount');
   const step=toAmount?`${fmt(x)} g / (${fmt(M)} g/mol)`:`${fmt(x)} mol × ${fmt(M)} g/mol`;
   return calculated(mode,toAmount?x/M:x*M,toAmount?'mol':'g',[`Indsæt: ${step}`],'88–90',x>0);
  }
  if(mode==='amount-particles'||mode==='particles-amount'){
   const fromCount=mode==='amount-particles';
   const x=fromCount?number(inputs.particles,'Antal partikler'):number(inputs.amount,'amount');
   const avogadro=6.02214076e23;
   const constant='6,02214076 × 10²³ mol⁻¹';
   const steps=[`Avogadros konstant: Nₐ = ${constant} (eksakt).`,fromCount?`${fmt(x)} / (${constant})`:`${fmt(x)} mol × (${constant})`];
   return {...calculated(mode,fromCount?x/avogadro:x*avogadro,fromCount?'mol':'partikler',steps,'88–90',x>0),source:'SI-definitionen af mol: Nₐ = 6,02214076 × 10²³ mol⁻¹ (eksakt).'};
  }
  if(mode==='isotope-mass') return isotopeMass(inputs);
  if(mode==='atom-particles') return atomParticles(inputs);
  if(mode==='ion-concentration'){
   const c=number(inputs.concentration,'concentration');
   const count=coefficient(inputs.ionCount,'Antal af den valgte ion pr. formelenhed');
   return calculated(mode,c*count,'mol/L',[
    'Antag fuldstændig dissociation af det opløste salt uden efterfølgende reaktioner eller andre kilder til ionen.',
    `Indsæt: ${fmt(c)} mol/L × ${count}.`
   ],'107–114',c>0);
  }
  if(Object.hasOwn(gasModes,mode)){
   const R=8.314462618;
   const steps=[];
   const keys=Object.keys(gasKeys).filter(key=>key!==gasModes[mode][2]);
   const data=Object.fromEntries(keys.map(k=>{
    if(k==='gasT'&&inputs.gasTUnit==='°C'){
     const raw=String(inputs[k]??'').trim().replace(/−/g,'-');
     const c=raw.startsWith('-')?-number(raw.slice(1),gasKeys[k][0]):number(raw,gasKeys[k][0]);
     const kelvin=c+273.15;
     if(kelvin<=0||!Number.isFinite(kelvin)) throw new Error('Absolut temperatur skal være større end 0 K.');
     steps.push(`${fmt(c)} °C + 273,15 = ${fmt(kelvin)} K`);
     return [k,kelvin];
    }
    const raw=number(inputs[k],gasKeys[k][0],true);
    if(k==='gasT'&&(inputs.gasTUnit??'K')!=='K') throw new Error('Vælg K eller °C.');
    if(k==='gasP'){
     const unit=inputs.gasPUnit??'kPa';
     if(unit==='bar'){
      const p=raw*100;
      if(!Number.isFinite(p)) throw new Error('Trykket ligger uden for beregnerens talområde.');
      steps.push(`${fmt(raw)} bar × 100 = ${fmt(p)} kPa`);
      return [k,p];
     }
     if(unit!=='kPa') throw new Error('Vælg kPa eller bar.');
    }
    return [k,raw];
   }));
   const {gasP:p,gasV:v,amount:n,gasT:t}=data;
   const r=fmt(R), f=fmt;
   const [value,line]={
    'gas-amount':()=>[(p/R)*(v/t),`${f(p)} × ${f(v)} / (${r} × ${f(t)})`],
    'gas-volume':()=>[(n/p)*R*t,`${f(n)} × ${r} × ${f(t)} / ${f(p)}`],
    'gas-pressure':()=>[(n/v)*R*t,`${f(n)} × ${r} × ${f(t)} / ${f(v)}`],
    'gas-temperature':()=>[(p/R)*(v/n),`${f(p)} × ${f(v)} / (${f(n)} × ${r})`]
   }[mode]();
   return calculated(mode,value,gasKeys[gasModes[mode][2]][1],[...steps,`R = ${r} kPa·L/(mol·K).`,`Indsæt: ${line}.`],'99–101',true);
  }
  if(mode==='mass-ppm'){
   const m=number(inputs.part,'Stoffets masse'), total=number(inputs.total,'Blandingens samlede masse',true);
   if(m>total) throw new Error('Stoffets masse kan ikke være større end blandingens samlede masse.');
   return calculated(mode,(m/total)*1e6,'ppm (m/m)',[`Indsæt: (${fmt(m)} g / ${fmt(total)} g) × 10⁶.`],'104–106',m>0);
  }
  if(mode==='air-concentration'){
   const m=number(inputs.mass,'Masse i gram'), v=number(inputs.airVolume,'Luftvolumen',true);
   const mg=m*1000;
   if(!Number.isFinite(mg)) throw new Error('Massen ligger uden for beregnerens talområde.');
   const value=mg/v;
   const steps=[`${fmt(m)} g × 1000 = ${fmt(mg)} mg.`,`Indsæt: ${fmt(mg)} mg / ${fmt(v)} m³.`];
   if(String(inputs.airLimit??'').trim()){
    const limit=number(inputs.airLimit,'Angivet grænse',true);
    const equal=Math.abs(limit-value)<=4*Number.EPSILON*Math.max(limit,value);
    steps.push(`Resultatet er ${equal?'lig med':value>limit?'over':'under'} grænsen på ${fmt(limit)} mg/m³.`);
   }
   const answer=calculated(mode,value,'mg/m³',steps,'104–106',m>0);
   return {...answer,source:'Generel massekoncentration: masse divideret med volumen.'};
  }
  if(mode==='mass-concentration'){
   const m=number(inputs.mass,'Stoffets masse'), steps=[];
   const V=liters(inputs,'volume',steps);
   steps.push(`Indsæt: ${fmt(m)} g / ${fmt(V)} L.`);
   return calculated(mode,m/V,'g/L',steps,'104–108',m>0);
  }
  if(mode==='ph-hydronium'||mode==='ph-hydroxide'){
   const base=mode==='ph-hydroxide';
   const c=number(base?inputs.hydroxide:inputs.hydronium,base?'[OH⁻]':'[H₃O⁺]',true);
   const negativeLog=-Math.log10(c);
   const steps=[`${base?'pOH':'pH'} ≈ −log₁₀(${fmt(c)}) = ${fmt(negativeLog)}.`];
   if(base) steps.push(`Ved 25 °C: pH ≈ 14 − (${fmt(negativeLog)}).`);
   if(c>0.1) steps.push('Ved høj koncentration kan aktivitet afvige væsentligt fra koncentration.');
   return calculated(mode,base?14-negativeLog:negativeLog||0,'',steps,'165–168');
  }
  if(mode==='hydronium-ph'){
   const raw=String(inputs.ph??'').trim().replace(/−/g,'-');
   const pH=(raw.startsWith('-')?-1:1)*number(raw.replace(/^[+-]/,''),'pH');
   const value=10**(-pH);
   const steps=[`Indsæt: 10^(−(${fmt(pH)})) mol/L.`];
   if(value>0.1) steps.push('Ved høj koncentration kan aktivitet afvige væsentligt fra koncentration.');
   return calculated(mode,value,'mol/L',steps,'165–168',true);
  }
  if(mode==='titration'){
   const steps=['Ved ækvivalenspunktet er stofmængderne i samme forhold som koefficienterne i det afstemte skema.'];
   const c=number(inputs.titrantC,'Titrantens koncentration',true);
   const t=coefficient(inputs.titrantCoef,'Titrantens koefficient');
   const a=coefficient(inputs.analyteCoef,'Prøvestoffets koefficient');
   const vt=liters(inputs,'titrantV',steps,'titrantUnit','Titrantens volumen');
   const va=liters(inputs,'analyteV',steps,'analyteUnit','Prøvens volumen');
   steps.push(`Indsæt: ${fmt(c)} mol/L × (${fmt(vt)} L / ${fmt(va)} L) × (${a} / ${t}).`);
   return calculated(mode,c*(vt/va)*(a/t),'mol/L',steps,'115–117, 170–173 og 188–189',true);
  }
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
   const {formula,atoms,waters,state}=C.readNeutral(inputs.formula??'');
   if(waters) steps.push(`Medregn ${waters} × H₂O som krystalvand.`);
   if(state) steps.push(state==='aq'?'Molarmassen gælder det opløste stof, ikke hele opløsningen.':'Tilstandsangivelsen ændrer ikke molarmassen.');
   let M=0;
   steps.push(`Aflæs atomtallene i ${C.formulaLabel(formula)}.`);
   for(const [symbol,count] of Object.entries(atoms)){
    const mass=masses.get(symbol);
    if(!Number.isFinite(mass)||mass<=0) throw new Error(`Der mangler atommasse for ${symbol}.`);
    M+=mass*count;
    steps.push(`${count} × ${fmt(mass)} (${symbol}) = ${fmt(mass*count)} g/mol`);
   }
   steps.push(`Summen giver M = ${fmt(M)} g/mol.`);
   source='Basiskemi C, 3. udg., s. 85–87 (PDF-s. 88–90). Atommasser fra appens periodiske system.';
   if(mode==='molar-mass'){value=M;unit='g/mol';}
   if(mode==='element-percent'){
    const symbol=String(inputs.element??'').trim();
    if(!masses.has(symbol)) throw new Error('Skriv ét grundstofsymbol med korrekt brug af store og små bogstaver, fx Cl.');
    if(!Object.hasOwn(atoms,symbol)) throw new Error(`${symbol} indgår ikke i den angivne formel.`);
    const contribution=atoms[symbol]*masses.get(symbol);
    value=contribution/M*100;unit='masse%';
    substitution=`${symbol}: (${fmt(contribution)} g/mol / ${fmt(M)} g/mol) × 100 %`;
   }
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
