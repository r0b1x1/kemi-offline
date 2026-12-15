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
 function addMolarAction(card,formula){
  const label=C.formulaLabel(formula);
  const button=node('button',`Brug ${label} til molarmasse`,'tool-action');
  button.type='button';
  button.addEventListener('click',()=>{
   document.querySelector('[data-panel="calc-panel"]').click();
   const mode=$('calc-mode'), field=$('calc-formula');
   mode.value='molar-mass';
   field.value=label;
   mode.dispatchEvent(new Event('change',{bubbles:true}));
   field.focus();
  });
  card.append(button);
 }
 function display(resultId,render){
  const result=$(resultId);result.replaceChildren();
  try{render(result);}catch(error){result.append(node('p',error.message,'tool-error'));}
 }
 function showIon(result,choice,offerMolar=false){
  const card=node('div','','ion-summary');
  card.append(node('h3',`${C.formulaLabel(choice.formula)} · ${choice.name}`));
  if(choice.aliases?.length) card.append(node('p',`Andre navne: ${choice.aliases.join(', ')}.`));
  if(choice.kind==='ionic-model') card.append(node('p','Beregnet ionforhold. Det viser nettoladningen, ikke om stoffet findes eller er stabilt.','hint'));
  const list=node('ul','');
  for(const ion of choice.ions) list.append(node('li',`${ion.count} × ${ionLabel(ion)} (${ion.name}, ladning ${signed(ion.charge)} pr. ion)`));
  const [a,b]=choice.ions;
  if(choice.waters) list.append(node('li',`${choice.waters} × H₂O (krystalvand, nettoladning 0)`));
  card.append(list,node('p',`${a.count} × (${signed(a.charge)}) + ${b.count} × (${signed(b.charge)}) = 0 i nettoladning.`),node('p',`Atomer pr. formelenhed: ${contents(choice.atoms||C.parse(choice.formula))}.`));
  if(offerMolar) addMolarAction(card,choice.formula);

  result.append(card);
 }
 function showMatch(result,entry){
  if(entry.ions){showIon(result,entry,entry.kind==='ionic'||entry.kind==='hydrate');return;}
  const card=node('div','','ion-summary');
  card.append(node('h3',`${entry.label||C.formulaLabel(entry.formula)} · ${entry.name}`));
  if(entry.aliases?.length) card.append(node('p',`Andre navne: ${entry.aliases.join(', ')}.`));
  if(entry.kind==='element') card.append(node('p',`Grundstof · atomnummer ${entry.number}. Grundstofsymbolet alene angiver ingen ionladning.`));
  if(entry.kind==='ion') card.append(node('p',`Ion · ladning ${signed(entry.charge)}. Ladningen står øverst; indeks nederst tæller atomer.`));
  if(entry.kind==='molecule') card.append(node('p','Molekyle · nettoladning 0. Der vises ikke separate ionladninger.'));
  if(entry.note) card.append(node('p',entry.note,'hint'));
  if(entry.atoms) card.append(node('p',`Atomindhold: ${contents(entry.atoms)}.`));
  if(['element','molecule','solution'].includes(entry.kind)) addMolarAction(card,entry.formula);
  if(entry.kind==='ion') card.append(node('p','En ion kan ikke overføres som en neutral formel.','hint'));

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
    result.append(node('p','Formlen matcher ikke de viste ionmodeller. Det betyder ikke nødvendigvis, at formlen er forkert. Brug kun en af modellerne, hvis ionerne passer til din opgave.'));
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
 function atomTable(rows,charge){
  const table=node('table','','atom-table');
  table.createCaption().textContent=charge?'Atomtal og nettoladning på hver side':'Antal atomer på hver side';
  const header=table.createTHead().insertRow();
  for(const label of [charge?'Kontrol':'Stofsymbol','Før · venstre','Før · højre','Efter · venstre','Efter · højre']){
   header.append(Object.assign(node('th',label),{scope:'col'}));
  }
  const body=table.createTBody();
  for(const {symbol,beforeLeft,beforeRight,afterLeft,afterRight} of charge?[...rows,{symbol:'Nettoladning',...charge}]:rows){
   const row=body.insertRow();
   row.append(Object.assign(node('th',symbol),{scope:'row'}));
   for(const [value,mismatch] of [[beforeLeft,beforeLeft!==beforeRight],[beforeRight,beforeLeft!==beforeRight],[afterLeft,false],[afterRight,false]]){
    row.append(node('td',String(value),mismatch?'atom-mismatch':''));
   }
  }
  return table;
 }
 function updateReactionMode(){
  const medium=$('reaction-mode').value;
  const manual=medium==='manual';
  $('reaction-help').hidden=!manual;
  $('reaction-suggestion-note').hidden=!manual;

  $('reaction-input').setAttribute('aria-describedby',manual?'reaction-help reaction-mode-help':'reaction-mode-help');
  const whole=medium.startsWith('redox-');
  $('reaction-mode-help').textContent=manual?'Skriv ioner som Fe^3+ eller Fe³⁺, og elektroner som e- eller e⁻. Sæt mellemrum omkring + mellem stoffer.':whole?`Indtast reaktanter og produkter med ionladninger. Appen kan tilføje H₂O og ${medium==='redox-neutral'?'H⁺ eller OH⁻ på produktsiden':medium.endsWith('acid')?'H⁺':'OH⁻'}. Der vises ingen frie elektroner i det samlede skema.`:`Skriv reaktanten før pilen og produktet efter. Appen tilføjer H₂O, ${medium==='acid'?'H⁺':'OH⁻'} og e⁻ efter behov. Skriv ionladning som Fe^3+ eller Fe³⁺.`;
  $('reaction-input').placeholder=manual?'Fx H2 + O2 -> H2O':whole?'Indtast reaktanter → produkter':medium==='acid'?'Fx MnO4^- -> Mn^2+':'Fx MnO4^- -> MnO2';
 }
 $('reaction-mode').addEventListener('change',updateReactionMode);
 updateReactionMode();
 function reaction(){display('reaction-result',result=>{
  const medium=$('reaction-mode').value;
  const {kind,assumptions,note,balanced}=R.solve($('reaction-input').value,medium);
  const assumptionsLine=assumptions?.length?'Appen antager: '+assumptions.map(([from,to])=>`${C.pretty(from)} → ${C.pretty(to)}`).join(' · ')+'.':'';
  if(assumptionsLine) result.append(node('p',assumptionsLine));
  if(kind==='suggestion') result.append(node('p','Forslag fra det lokale opslag:'));
  if(note) result.append(node('p',note));
  if(!balanced) return;
  if(kind==='no-net-reaction') result.append(node('p','Formelt skema (kun til afstemning):','hint'));
  result.append(node('h3',balanced.equation,'reaction-equation'));
  if(kind!=='manual') result.append(node('p','Før viser udkastet med appens produktforslag.'+(assumptions.length?' Udkastet bruger de viste formelantagelser.':''),'hint'));
  const mismatches=balanced.atomCheck.filter(row=>row.beforeLeft!==row.beforeRight).map(row=>row.symbol);
  result.append(atomTable(balanced.atomCheck,balanced.chargeCheck),node('p',mismatches.length?`Forskellige atomtal før: ${mismatches.join(', ')}. Efter: samme antal på begge sider.`:'Samme atomtal på begge sider, både før og efter. Appen viser de mindste hele koefficienter.'));
  if(balanced.chargeCheck) result.append(node('p',`Efter afstemning er nettoladningen ${balanced.chargeCheck.afterLeft} på begge sider.`));
  const halfNote=balanced.electrons?`${balanced.electrons.side==='left'?'Reduktion: optager':'Oxidation: afgiver'} ${balanced.electrons.count} e⁻.`:'';
  if(halfNote) result.append(node('p',halfNote));
  result.append(node('p',`${halfNote?'Før viser kun de stoffer, du skrev. ':''}Afstemning ændrer tallene foran formlerne (koefficienterne), ikke tallene inde i formlerne (indeks).`,'hint'));
  result.append(node('p','Afstemning siger ikke i sig selv, om reaktionen finder sted.','hint'));
  const heading=halfNote?`Afstemt halvreaktion · ${medium==='acid'?'sur':'basisk'} opløsning`:kind==='manual'?'Afstemt reaktionsskema':kind==='no-net-reaction'?'Formelt skema (kun til afstemning)':'Produktforslag fra det lokale opslag';
  const text=[heading,balanced.equation,halfNote,assumptionsLine,note,'Afstemning siger ikke i sig selv, om reaktionen finder sted.'].filter(Boolean).join('\n');
  result.append(window.KemiClipboard.action('Kopiér reaktionsskema',text,'Reaktionsskema kopieret.'));
 });}
 function buildIon(){display('ion-result',result=>showIon(result,{...C.combine($('cation').value,$('anion').value),kind:'ionic-model'},true));}
 for(const [key,fn] of [['formula',formula],['ion',buildIon],['reaction',reaction]]){
  const form=$(`${key}-form`), result=$(`${key}-result`);
  const clear=()=>result.replaceChildren();
  form.addEventListener('input',clear);
  form.addEventListener('change',clear);
  form.addEventListener('submit',event=>{event.preventDefault();fn();});
 }
 for(const [key,fn] of [['formula',formula],['reaction',reaction]]){
  for(const button of document.querySelectorAll(`[data-${key}]`)) button.addEventListener('click',()=>{
   if(key==='reaction'){$('reaction-mode').value=button.dataset.mode||'manual';updateReactionMode();}
   $(`${key}-input`).value=button.dataset[key];fn();
  });
 }
})();
