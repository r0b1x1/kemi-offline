'use strict';
(() => {
 const {modes,solve}=window.Calculations;
 const byId=id=>document.getElementById(id);
 const form=byId('calc-form'), mode=byId('calc-mode'), result=byId('calc-result');
 const hint=byId('calc-hint'), volumeUnit=byId('calc-volume-unit');
 const fields=Array.from(form.querySelectorAll('[data-calc-field]'));
 const element=(tag,text,className='')=>Object.assign(document.createElement(tag),{textContent:text,className});
 async function copyText(text){
  if(navigator.clipboard?.writeText){
   try{await navigator.clipboard.writeText(text);return;}catch{/* Try local clipboard fallback. */}
  }
  const focused=document.activeElement;
  const copyField=document.createElement('textarea');
  copyField.value=text;
  copyField.readOnly=true;
  copyField.tabIndex=-1;
  Object.assign(copyField.style,{position:'fixed',left:'-9999px',top:'0'});
  document.body.append(copyField);
  try{
   copyField.select();
   if(!document.execCommand('copy')) throw new Error('Clipboard unavailable');
  }finally{
   copyField.remove();
   focused?.focus({preventScroll:true});
  }
 }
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
 form.addEventListener('input',()=>result.replaceChildren());
 form.addEventListener('change',()=>result.replaceChildren());
 form.addEventListener('submit',event=>{
  event.preventDefault();
  result.replaceChildren();
  try{
   const inputs=Object.fromEntries(modes[mode.value].fields.map(key=>[key,byId(`calc-${key}`).value]));
   const answer=solve(mode.value,{...inputs,volumeUnit:volumeUnit.value});
   const lines=[`Formel: ${answer.law}`,...answer.steps];
   const finalLine=`Resultat: ${answer.text}`;
   const steps=document.createElement('ol');
   for(const line of lines) steps.append(element('li',line));
   const button=element('button','Kopiér mellemregning','tool-action');
   button.type='button';
   const status=element('span','','hint');
   status.setAttribute('role','status');
   const plainText=[modes[mode.value].label,...lines,finalLine,answer.source].filter(Boolean).join('\n');
   button.addEventListener('click',async()=>{
    status.textContent='';
    try{
     await copyText(plainText);
     status.textContent='Mellemregning kopieret.';
    }catch{
     status.textContent='Kunne ikke kopiere automatisk. Markér teksten og kopiér den manuelt.';
    }
   });
   const actions=element('div','','calc-copy');
   actions.append(button,status);
   result.append(steps,element('h3',finalLine),element('p',answer.source,'hint'),
    element('p','Tilpas selv antal betydende cifre til din opgave.','hint'),actions);
  }catch(error){result.append(element('p',error.message,'tool-error'));}
 });
 sync();
})();
