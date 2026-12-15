'use strict';
(() => {
 async function copyText(text){
  if(navigator.clipboard?.writeText){
   try{await navigator.clipboard.writeText(text);return;}catch{/* Try local clipboard fallback. */}
  }
  const focused=document.activeElement;
  const field=document.createElement('textarea');
  field.value=text;
  field.readOnly=true;
  field.tabIndex=-1;
  Object.assign(field.style,{position:'fixed',left:'-9999px',top:'0'});
  document.body.append(field);
  try{
   field.select();
   if(!document.execCommand('copy')) throw new Error('Clipboard unavailable');
  }finally{
   field.remove();
   focused?.focus({preventScroll:true});
  }
 }
 function action(label,text,success){
  const row=document.createElement('div');
  row.className='copy-actions';
  const button=document.createElement('button');
  button.className='tool-action';button.type='button';button.textContent=label;
  const status=document.createElement('span');
  status.className='hint';status.setAttribute('role','status');
  button.addEventListener('click',async()=>{
   status.textContent='';
   try{await copyText(text);status.textContent=success;}
   catch{status.textContent='Kunne ikke kopiere automatisk. Markér teksten og kopiér den manuelt.';}
  });
  row.append(button,status);
  return row;
 }
 window.KemiClipboard={action};
})();