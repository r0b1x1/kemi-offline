'use strict';
(() => {
 const {modes,solve}=window.Calculations;
 const byId=id=>document.getElementById(id);
 const form=byId('calc-form'), mode=byId('calc-mode'), result=byId('calc-result');
 const hint=byId('calc-hint'), volumeUnit=byId('calc-volume-unit');
 const element=(tag,text,className='')=>Object.assign(document.createElement(tag),{textContent:text,className});
 const submit=form.querySelector('button[type="submit"]');
 for(const [key,label,placeholder,maxLength,inputMode='text'] of [
  ['isotopeMasses','Isotopmasser (u)','Fx 10,01; 11,01',512],
  ['isotopePercents','Andele af atomerne (%)','Fx 20; 80',512],
  ['atomicNumber','Atomnummer Z','Fx 17',3,'numeric'],
  ['massNumber','Massetal A','Fx 37',16,'numeric'],
  ['charge','Ladningstal q (valgfrit)','0',17],
  ['element','Grundstofsymbol','Fx O',8],
  ['ionCount','Antal af den valgte ion pr. formelenhed','Fx 2',16,'numeric'],
  ['particles','Antal partikler N','Fx 3,01107038e23',64],
  ['molarMass','Opgivet molarmasse M (g/mol)','Fx 40,0',64,'decimal']
 ]){
  const field=element('label',label);
  field.dataset.calcField=key;
  field.append(Object.assign(document.createElement('input'),{
   id:`calc-${key}`,placeholder,maxLength,inputMode,autocomplete:'off',spellcheck:false
  }));
  submit.before(field);
 }
 const fields=Array.from(form.querySelectorAll('[data-calc-field]'));

 for(const [key,{label}] of Object.entries(modes)) mode.add(new Option(label,key));
 mode.value='molar-mass';
 function sync(){
  const {fields:active,dilution,hint:modeHint}=modes[mode.value];
  for(const field of fields){
   field.hidden=!active.includes(field.dataset.calcField);
   field.firstElementChild.disabled=field.hidden;
  }
  hint.textContent=modeHint ?? (dilution
   ?'V₁ er volumen af den del af stamopløsningen, du bruger. V₂ er volumen af den færdige opløsning, ikke volumen af tilsat vand. Det opløste stof må ikke reagere eller gå tabt.'
   :active.includes('formula')
   ?'Brug den fulde formel uden koefficient eller ionladning. Appen retter ikke formlen i denne fane.'
   :'V er volumen af den færdige opløsning, ikke mængden af vand. c er den formelle koncentration, ikke koncentrationen af de enkelte ioner.');
  result.replaceChildren();
 }
 mode.addEventListener('change',sync);
 const finder=byId('method-finder'), query=byId('method-query'), matches=byId('method-results');
 function renderMethods(){
  const methods=window.KemiMethodSearch.findMethods(modes,query.value);
  byId('method-status').textContent=methods.length
   ?`${methods.length} ${methods.length===1?'metode':'metoder'}`
   :'Ingen metoder matcher. Prøv færre ord, eller ryd feltet for at se alle metoder.';
  matches.replaceChildren(...methods.map(({key,label,law})=>{
   const row=document.createElement('li');
   const button=element('button',label,'tool-action');
   button.type='button';
   button.addEventListener('click',()=>{
    mode.value=key;
    mode.dispatchEvent(new Event('change',{bubbles:true}));
    finder.open=false;
    fields.find(field=>!field.hidden)?.firstElementChild.focus();
   });
   row.append(button,element('p',law,'hint'));
   return row;
  }));
 }
 query.addEventListener('input',renderMethods);
 renderMethods();
 form.addEventListener('input',()=>result.replaceChildren());
 form.addEventListener('change',()=>result.replaceChildren());
 form.addEventListener('submit',event=>{
  event.preventDefault();
  result.replaceChildren();
  try{
   const inputs=Object.fromEntries(modes[mode.value].fields.map(key=>[key,byId(`calc-${key}`).value]));
   const answer=solve(mode.value,{...inputs,volumeUnit:volumeUnit.value,gasPUnit:byId('calc-gasP-unit').value,gasTUnit:byId('calc-gasT-unit').value});
   const lines=[`Formel: ${answer.law}`,...answer.steps];
   const finalLine=`Resultat: ${answer.text}`;
   const steps=document.createElement('ol');
   for(const line of lines) steps.append(element('li',line));
   const plainText=[modes[mode.value].label,...lines,finalLine,answer.source].filter(Boolean).join('\n');
   const actions=window.KemiClipboard.action('Kopiér mellemregning',plainText,'Mellemregning kopieret.');
   result.append(steps,element('h3',finalLine),element('p',answer.source,'hint'));
   if(mode.value!=='atom-particles') result.append(element('p','Tilpas selv antal betydende cifre til din opgave.','hint'));
   result.append(actions);
  }catch(error){result.append(element('p',error.message,'tool-error'));}
 });
 sync();
})();
