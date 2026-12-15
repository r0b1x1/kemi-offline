(function(root){
 'use strict';
 const keywords={
  'ph-hydronium':'oxonium hydronium surhed syre logaritme',
  'ph-hydroxide':'hydroxid poh basisk surhed',
  'hydronium-ph':'oxonium hydronium aktuelt koncentration',
  titration:'titreranalyse titrering titrere aekvivalenspunkt redox neutralisation ukendt',
  'molar-mass':'gram pr mol g/mol formelmasse atommasse',
  'amount-mass':'stofmængde gram omregn masse til mol',
  mass:'gram ud fra mol omregn stofmængde til masse',
  concentration:'koncentration mol per liter mol pr liter mol/l molaritet',
  'amount-solution':'stofmængde koncentration volumen liter mol opløsning',
  volume:'koncentration stofmængde liter volumen opløsning',
  'dilution-start-volume':'fortynde fortynding stamopløsning startvolumen fortyndingsformel',
  'dilution-end-volume':'fortynde fortynding slutvolumen fortyndingsformel',
  'dilution-end-concentration':'fortynde fortynding slutkoncentration fortyndingsformel',
  'mol-ratio':'molforhold koefficient støkiometri afstemt skema',
  'limiting-reactant':'begrænsende reaktant overskud brugt først',
  'percent-yield':'udbytte procent praktisk teoretisk',
  'mass-percent':'masseprocent vægtprocent procent masse blanding',
  density:'massefylde masse densitet volumen g/ml',
  'density-mass':'massefylde gram densitet volumen',
  'density-volume':'massefylde densitet volumen ml'
 };
 const normalize=text=>text.toLowerCase().replace(/æ/g,'ae').replace(/ø/g,'oe').replace(/å/g,'aa')
  .replace(/[^a-z0-9]+/g,' ').trim();
 const filler=new Set(['af','fra','i','jeg','med','skal','til','ud','vil','at','og','hvad','hvordan','beregn','beregner','regner','find','finder','en','et','er']);
 const wordForms={stofmaengden:'stofmaengde',koncentrationen:'koncentration',massen:'masse',volumenet:'volumen',molarmassen:'molarmasse',densiteten:'densitet'};
 function findMethods(modes,query){
  const units=[];
  const text=query.replace(/\b\d+(?:[,.]\d+)?\s*(g|gram)\b(?!\s*(?:\/|per\b|pr\b))/gi,()=>{
   units.push('gram');
   return ' ';
  });
  const normalized=normalize(query);
  const toAmount=/^(?:omregn )?(?:masse|massen|gram) til (?:mol|stofmaengde|stofmaengden)$/.test(normalized);
  const toMass=/^(?:omregn )?(?:mol|stofmaengde|stofmaengden) til (?:masse|massen|gram)$/.test(normalized);
  const words=normalize(text).split(' ').filter(term=>term&&!filler.has(term));
  const terms=words.length?[...new Set([...words.map(word=>Object.hasOwn(wordForms,word)?wordForms[word]:word),...units])]:[];
  return Object.entries(modes).flatMap(([key,{label,law,keywords:extra}])=>{
   if(toAmount!==toMass&&key!==(toAmount?'amount-mass':'mass')) return [];
   const title=new Set(normalize(label).split(' '));
   const aliases=new Set(normalize([keywords[key],extra].filter(Boolean).join(' ')).split(' '));
   if(normalized&&(!terms.length||!terms.every(term=>title.has(term)||aliases.has(term)))) return [];
   const score=terms.reduce((sum,term)=>sum+(title.has(term)?2:1),0);
   return [{key,label,law,score}];
  }).sort((a,b)=>b.score-a.score).map(({key,label,law})=>({key,label,law}));
 }
 const api={findMethods};
 if(typeof module!=='undefined'&&module.exports) module.exports=api;
 else root.KemiMethodSearch=api;
})(globalThis);
