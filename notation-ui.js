'use strict';
(() => {
 const lower={label:'Atomindeks',values:[...'₀₁₂₃₄₅₆₇₈₉']};
 const raised=[...'⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'];
 const charge={label:'Ionladning',values:raised};
 const power={label:'10-potens',values:[' × 10',...raised]};
 const phase={label:'Tilstand og reaktionspil',values:['(ₛ)','(ₗ)','(ᵍ)','(aq)',' → ',' ⇌ ']};
 const byId=id=>document.getElementById(id);
 function palette(id,formId,groupsFor){
  const details=byId(id),form=byId(formId);
  const targetLabel=details.querySelector('.notation-target');
  const keys=details.querySelector('.notation-keys');
  let target=null;
  const eligible=el=>el instanceof HTMLInputElement&&!el.disabled&&groupsFor(el).length>0;
  function update(preferred){
   const next=eligible(preferred)?preferred:eligible(target)?target:[...form.elements].find(eligible);
   if(next===target) return;
   target=next;
   keys.replaceChildren();
   details.hidden=!target;
   if(!target) return;
   const label=[...target.labels[0].childNodes].find(n=>n.nodeType===Node.TEXT_NODE).textContent.trim();
   targetLabel.textContent=`Indsætter i: ${label}. Klik i et andet felt for at skifte.`;
   for(const {label,values} of groupsFor(target)){
    const group=document.createElement('div');
    group.className='notation-group';
    group.setAttribute('role','group');
    group.setAttribute('aria-label',label);
    group.append(Object.assign(document.createElement('span'),{textContent:label}));
    for(const text of values){
     const button=Object.assign(document.createElement('button'),{type:'button',textContent:text.trim()});
     button.setAttribute('aria-label',`Indsæt ${text.trim()}`);
     button.addEventListener('click',()=>{
      if(!eligible(target)) return;
      const start=target.selectionStart,end=target.selectionEnd;
      if(target.maxLength>=0&&target.value.length+text.length-(end-start)>target.maxLength){target.focus();return;}
      target.focus();
      target.setRangeText(text,start,end,'end');
      target.dispatchEvent(new Event('input',{bubbles:true}));
     });
     group.append(button);
    }
    keys.append(group);
   }
  }
  for(const event of ['focusin','input','change']) form.addEventListener(event,e=>update(e.target));
  update();
 }
 palette('compound-notation','formula-form',()=>[lower,charge]);
 palette('reaction-notation','reaction-form',()=>[lower,charge,{label:'Elektron',values:['e⁻']},phase]);
 palette('calc-notation','calc-form',el=>el.id==='calc-formula'?[lower]:el.inputMode==='decimal'?[power]:[]);
})();
