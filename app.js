'use strict';
(() => {
 const C=window.ChemCore, elements=window.ELEMENTS;
 const $=id=>document.getElementById(id);
 const groups={
  'alkali metal':['Alkalimetaller','#f8c5bb'], 'alkaline earth metal':['Jordalkalimetaller','#f5d6a5'],
  'transition metal':['Overgangsmetaller','#f5d7b8'], 'post-transition metal':['Øvrige metaller','#c8dfe8'],
  'metalloid':['Halvmetaller','#d5d9ad'], 'diatomic nonmetal':['Reaktive ikke-metaller','#bce7d3'],
  'polyatomic nonmetal':['Øvrige ikke-metaller','#c9e8bc'], 'noble gas':['Ædelgasser','#cdd9f5'],
  'lanthanide':['Lanthanoider','#e5d4ee'], 'actinide':['Actinoider','#efcedc']
 };
 const properties={mass:['Atommasse','u'],electronegativity:['Elektronegativitet','Pauling'],melt:['Smeltepunkt',''],boil:['Kogepunkt',''],density:['Densitet','g/cm³'],ionization:['1. ioniseringsenergi','kJ/mol'],affinity:['Elektronaffinitet','kJ/mol'],radius:['Kovalent radius (enkeltbinding)','pm'],heat:['Molær varmekapacitet','J/(mol·K)']};
 let selected=26, category='', unit='C', cells=[];
 const elementNode=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
 const group=e=>groups[e.category]||['Ukendt klassifikation','#e1e7eb'];
 const displayUnit=k=>(k==='melt'||k==='boil')?(unit==='C'?'°C':'K'):properties[k][1];
 function build(){
  for(let n=1;n<=18;n++){const a=elementNode('span','axis',n);a.style.gridColumn=n+1;a.style.gridRow=1;$('table').append(a);}
  for(let n=1;n<=7;n++){const a=elementNode('span','axis',n);a.style.gridColumn=1;a.style.gridRow=n+1;$('table').append(a);}
  const caption=elementNode('div','table-caption');caption.append(elementNode('strong','', 'Kemi. Uden forbindelse.'),elementNode('p','', 'Et lokalt opslagsværk over grundstoffernes fysiske og elektroniske egenskaber. Vælg en farveskala ovenfor, og undersøg mønstrene.'));$('table').append(caption);
  for(const [text,row] of [['57–71',7],['89–103',8]]){const p=elementNode('div','placeholder',text);p.style.gridColumn=4;p.style.gridRow=row;$('table').append(p);}
  elements.forEach(e=>{
   const b=elementNode('button','element');b.type='button';b.dataset.number=e.number;
   b.style.gridColumn=e.xpos+1;b.style.gridRow=e.ypos+1;
   b.setAttribute('aria-label',`${e.number} ${e.symbol} ${e.name_da}`);
   b.append(elementNode('span','atomic-number',e.number),elementNode('span','symbol',e.symbol),elementNode('span','element-name',e.name_da),elementNode('span','element-value'));
   b.addEventListener('click',()=>{selected=e.number;render();});
   $('table').append(b);cells.push([e,b]);
  });
  for(const [key,[name,color]] of Object.entries(groups)){
   const b=elementNode('button','',name);b.type='button';b.dataset.category=key;
   const s=elementNode('span','swatch');s.style.background=color;b.prepend(s);
   b.addEventListener('click',()=>{category=category===key?'':key;render();});$('legend').append(b);
  }
 }
 function render(){
  const key=$('property').value;
  const matches=C.search(elements,$('search').value).filter(e=>!category||category===e.category);
  const ids=new Set(matches.map(e=>e.number));
  const vals=elements.map(e=>C.value(e,key,unit)).filter(v=>v!==null);
  const min=Math.min(...vals),max=Math.max(...vals);
  for(const [e,b] of cells){
   b.classList.toggle('dim',!ids.has(e.number));b.setAttribute('aria-pressed',String(selected===e.number));
   const v=C.value(e,key,unit);
   b.style.setProperty('--tile',key==='category'?group(e)[1]:v===null?'#e7ebee':`hsl(${195-160*(v-min)/(max-min||1)} 65% ${92-30*(v-min)/(max-min||1)}%)`);
   b.querySelector('.element-value').textContent=C.format(key==='category'?e.atomic_mass:v);
   b.title=`${e.name_da} (${e.name}) · ${key==='category'?'Atommasse':properties[key][0]}: ${C.format(key==='category'?e.atomic_mass:v)} ${key==='category'?'u':displayUnit(key)}`;
  }
  $('count').textContent=`${matches.length} / 118 matcher`;$('empty').hidden=matches.length!==0;
  $('legend').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)));
  $('scale').replaceChildren();
  if(key!=='category'){
   $('scale').append(elementNode('span','',C.format(min)),elementNode('span','scale-bar'),elementNode('span','',`${C.format(max)} ${displayUnit(key)}`),elementNode('span','', 'Grå = ukendt · lineær skala'));
  }else $('scale').textContent='Farver viser grundstofgrupper · tal under symboler er atommasser i u';
  details();
 }
 function details(){
  const e=elements[selected-1],d=$('details');d.replaceChildren();d.style.setProperty('--tile',group(e)[1]);
  const top=elementNode('div','detail-top');top.append(elementNode('span','big-symbol',e.symbol),elementNode('span','number-badge',`Z = ${e.number}`));
  d.append(top,elementNode('h2','',e.name_da),elementNode('p','english-name',e.name),elementNode('span','category-tag',group(e)[0]));
  const input=$('temperature'),raw=input.value;
  const t=raw===''?NaN:Number(raw)-(unit==='K'?273.15:0);
  const valid=Number.isFinite(t)&&t>=-273.15;input.setAttribute('aria-invalid',String(!valid));
  d.append(elementNode('p','phase',`${valid?C.phase(e,t):'Ugyldig temperatur'} · ${raw||'—'} ${unit==='C'?'°C':'K'} · skøn ved normalt tryk`));
  const dl=elementNode('dl');
  const row=(name,text,cls)=>{const div=elementNode('div','property-row');div.append(elementNode('dt','',name),elementNode('dd',cls||'',text));dl.append(div);};
  row('Placering',`Periode ${e.period} · ${e.number>=57&&e.number<=71||e.number>=89&&e.number<=103?'f-serie':`gruppe ${e.group}`} · ${e.block}-blok`);
  Object.entries(properties).forEach(([key,[name]])=>row(name,`${C.format(C.value(e,key,unit))} ${displayUnit(key)}`));
  row('Elektroner i skaller',e.shells.join(' · '));
  row('Elektronkonfiguration',e.electron_configuration_semantic||e.electron_configuration,'configuration');
  row('Fuld elektronkonfiguration',e.electron_configuration,'configuration');d.append(dl);
  let note='— = manglende data. Densitet er en fast kildeværdi; ikke korrigeret for den valgte temperatur.';
  if(e.number>=104) note='TEORETISKE / USIKRE DATA. Egenskaber for supertunge grundstoffer kan være beregnede; tilstand vises ikke som målt. '+note;
  if([6,33].includes(e.number)) note='Sublimerer ved atmosfærisk tryk. Kildens smelte- og kogepunkt angiver her sublimation. '+note;
  if(e.number===2) note='Helium størkner ikke ved normalt tryk. Kildens smeltepunkt må ikke læses som et normalt smeltepunkt. '+note;
  if(e.number===15) note='Smelte- og kogepunkt gælder hvidt fosfor. '+note;
  d.append(elementNode('p','detail-note',note),elementNode('p','source-text',`Kilde (tekst, åbnes ikke): ${e.source}`));
 }
 $('search').addEventListener('input',render);$('property').addEventListener('change',render);$('temperature').addEventListener('input',details);
 $('unit').addEventListener('change',()=>{
  const next=$('unit').value,field=$('temperature');
  if(field.value!=='') field.value=String(Number((Number(field.value)+(next==='K'?273.15:-273.15)).toFixed(6)));
  unit=next;field.min=unit==='K'?'0':'-273.15';$('temp-unit').textContent=unit==='K'?'K':'°C';render();
 });
 $('reset').addEventListener('click',()=>{category='';selected=26;unit='C';$('search').value='';$('property').value='category';$('unit').value='C';$('temperature').value='20';$('temperature').min='-273.15';$('temp-unit').textContent='°C';render();});
 build();render();
})();
