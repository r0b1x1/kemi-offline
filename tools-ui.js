'use strict';
(() => {
 const C=window.Compounds,R=window.Reactions;
 const $=id=>document.getElementById(id);
 const node=(tag,text,cls)=>Object.assign(document.createElement(tag),{textContent:text,className:cls||''});
 const names=new Map(window.ELEMENTS.map(e=>[e.symbol,e.name_da]));
 const ionLabel=C.ionLabel;
 const signed=n=>n>0?`+${n}`:`−${-n}`;
 const contents=atoms=>Object.entries(atoms).map(([s,n])=>`${s} (${names.get(s)}): ${n}`).join(' · ');
 const panels=document.querySelectorAll('[data-panel]');
 for(const button of panels) button.addEventListener('click',()=>{
  for(const item of panels){
   const active=item===button;
   item.setAttribute('aria-pressed',String(active));
   $(item.dataset.panel).hidden=!active;
  }
 });
 function display(resultId,render){
  const result=$(resultId);result.replaceChildren();
  try{render(result);}catch(error){result.append(node('p',error.message,'tool-error'));}
 }
 function showIon(result,choice){
  const card=node('div','','ion-summary');
  card.append(node('h3',`${C.formulaLabel(choice.formula)} · ${choice.name}`));
  if(choice.aliases?.length) card.append(node('p',`Andre navne: ${choice.aliases.join(', ')}.`));
  if(choice.kind==='ionic-model') card.append(node('p','Beregnet ionforhold. Det viser nettoladningen, ikke om stoffet findes eller er stabilt.','hint'));
  const list=node('ul','');
  for(const ion of choice.ions) list.append(node('li',`${ion.count} × ${ionLabel(ion)} (${ion.name}, ladning ${signed(ion.charge)} pr. ion)`));
  const [a,b]=choice.ions;
  if(choice.waters) list.append(node('li',`${choice.waters} × H₂O (krystalvand, nettoladning 0)`));
  card.append(list,node('p',`${a.count} × (${signed(a.charge)}) + ${b.count} × (${signed(b.charge)}) = 0 i nettoladning.`),node('p',`Atomer pr. formelenhed: ${contents(choice.atoms||C.parse(choice.formula))}.`));
  result.append(card);
 }
 function showMatch(result,entry){
  if(entry.ions){showIon(result,entry);return;}
  const card=node('div','','ion-summary');
  card.append(node('h3',`${entry.label||C.formulaLabel(entry.formula)} · ${entry.name}`));
  if(entry.aliases?.length) card.append(node('p',`Andre navne: ${entry.aliases.join(', ')}.`));
  if(entry.kind==='element') card.append(node('p',`Grundstof · atomnummer ${entry.number}. Grundstofsymbolet alene angiver ingen ionladning.`));
  if(entry.kind==='ion') card.append(node('p',`Ion · ladning ${signed(entry.charge)}. Ladningen står øverst; indeks nederst tæller atomer.`));
  if(entry.kind==='molecule') card.append(node('p','Molekyle · nettoladning 0. Der vises ikke separate ionladninger.'));
  if(entry.note) card.append(node('p',entry.note,'hint'));
  if(entry.atoms) card.append(node('p',`Atomindhold: ${contents(entry.atoms)}.`));
  result.append(card);
 }
 function formula(){display('formula-result',result=>{
  const query=$('formula-input').value.trim();
  const matches=C.lookup(query);
  if(matches.length){
   if(matches.length>1) result.append(node('p','Flere opslag passer. Brug ladningen eller den fulde formel til at skelne dem.'));
   for(const match of matches) showMatch(result,match);
   return;
  }
  if(!query) throw new Error('Skriv en formel, et navn eller en ion, fx CaCl₂, kalksalpeter eller Fe³⁺.');
  if(!/^[A-Z][A-Za-z0-9₀-₉()]*$/.test(query)){
   result.append(node('p','Intet match i det lokale opslag. Skriv hele navnet eller kontrollér store/små bogstaver og ladningen, fx SO4^2-.'));
   return;
  }
  const info=C.inspect(query);
  result.append(node('p',`Indtastet formel: ${C.pretty(info.formula)} · ${contents(info.atoms)}`));
  if(info.kind==='ionic'){
   const exact=info.choices.find(i=>i.match);
   if(exact){result.append(node('p','Formlen passer til dette neutrale ionforhold.'));showIon(result,exact);}
   else{
    result.append(node('p',info.choices.length>1?'Flere neutrale formler er mulige. Vælg efter den ionladning, der står i opgaven.':'Det indtastede forhold passer ikke til det viste neutrale ionforhold. Forslag:'));
    for(const choice of info.choices) showIon(result,{...choice,kind:'ionic-model'});
   }
   result.append(node('p','En ionladning står øverst (Cl⁻). Et indeks står nederst (Cl₂) og tæller ioner eller atomer.','hint'));
  }else if(info.kind==='molecule'){
   result.append(node('h3',info.name),node('p','Molekyle: Indeks tæller atomer. Der vises ikke separate ionladninger.'));
  }else if(info.kind==='element'){
   result.append(node('h3',info.name),node('p','Formlen indeholder kun ét grundstof og er ikke en kemisk forbindelse.'));
  }else result.append(node('p','Intet sikkert navn eller ionforhold i det lokale opslag for denne formel. Atomtallene ovenfor er læst fra det, du skrev.'));
 });}
 for(const [id,ions] of [['cation',C.cations],['anion',C.anions]]){
  $(id).replaceChildren(...ions.map(i=>new Option(`${ionLabel(i)} · ${i.name}`,i.id)));
 }
 $('cation').value='Ca';$('anion').value='Cl';
 function atomTable(rows){
  const table=node('table','','atom-table');
  table.createCaption().textContent='Antal atomer på hver side';
  const header=table.createTHead().insertRow();
  for(const label of ['Stofsymbol','Før · venstre','Før · højre','Efter · venstre','Efter · højre']){
   header.append(Object.assign(node('th',label),{scope:'col'}));
  }
  const body=table.createTBody();
  for(const {symbol,beforeLeft,beforeRight,afterLeft,afterRight} of rows){
   const row=body.insertRow();
   row.append(Object.assign(node('th',symbol),{scope:'row'}));
   for(const [value,mismatch] of [[beforeLeft,beforeLeft!==beforeRight],[beforeRight,beforeLeft!==beforeRight],[afterLeft,false],[afterRight,false]]){
    row.append(node('td',String(value),mismatch?'atom-mismatch':''));
   }
  }
  return table;
 }
 function reaction(){display('reaction-result',result=>{
  const {kind,assumptions,note,balanced}=R.solve($('reaction-input').value);
  if(assumptions?.length) result.append(node('p','Appen antager: '+assumptions.map(([from,to])=>`${C.pretty(from)} → ${C.pretty(to)}`).join(' · ')+'.'));
  if(kind==='suggestion') result.append(node('p','Forslag fra det lokale opslag:'));
  if(note) result.append(node('p',note));
  if(!balanced) return;
  if(kind==='no-net-reaction') result.append(node('p','Formelt skema (kun til afstemning):','hint'));
  result.append(node('h3',balanced.equation));
  if(kind!=='manual') result.append(node('p','Før viser udkastet med appens produktforslag.'+(assumptions.length?' Udkastet bruger de viste formelantagelser.':''),'hint'));
  const mismatches=balanced.atomCheck.filter(row=>row.beforeLeft!==row.beforeRight).map(row=>row.symbol);
  result.append(atomTable(balanced.atomCheck),node('p',mismatches.length?`Forskellige atomtal før: ${mismatches.join(', ')}. Efter: samme antal på begge sider.`:'Samme atomtal på begge sider, både før og efter. Appen viser de mindste hele koefficienter.'));
  result.append(node('p','Afstemning ændrer tallene foran formlerne (koefficienterne), ikke tallene inde i formlerne (indeks).','hint'));
 });}
 for(const [id,fn] of [['formula-form',formula],['ion-form',()=>display('ion-result',result=>showIon(result,C.combine($('cation').value,$('anion').value)))],['reaction-form',reaction]]){
  $(id).addEventListener('submit',event=>{event.preventDefault();fn();});
 }
 for(const [key,fn] of [['formula',formula],['reaction',reaction]]){
  for(const button of document.querySelectorAll(`[data-${key}]`)) button.addEventListener('click',()=>{$(`${key}-input`).value=button.dataset[key];fn();});
 }
})();
