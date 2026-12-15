'use strict';
(() => {
 const field=document.getElementById('topic-query');
 const output=document.getElementById('topic-results');
 const status=document.getElementById('topic-status');
 const element=(tag,text,className='')=>Object.assign(document.createElement(tag),{textContent:text,className});
 function render(){
  const query=field.value.trim().toLocaleLowerCase('da-DK');
  const methods=window.KemiExamReference.filter(({title,keywords,body})=>[title,...keywords,...body].some(text=>text.toLocaleLowerCase('da-DK').includes(query)));
  const found=[...methods,...window.KemiStudyReference.findTopics(field.value)];
  status.textContent=found.length?`${found.length} ${found.length===1?'emne':'emner'}`:'Ingen emner matcher. Prøv et kortere fagord.';
  output.replaceChildren(...found.map(({title,body,source})=>{
   const card=document.createElement('article');
   card.className='tool-result';
   card.append(element('h3',title),...body.map(line=>element('p',line)),element('p',source,'hint'));
   return card;
  }));
 }
 field.addEventListener('input',render);
 render();
})();