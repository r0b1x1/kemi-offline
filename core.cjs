(function(root){
 'use strict';
 function search(elements,query){
  const q=String(query).trim().toLocaleLowerCase('da');
  if(!q) return elements;
  if(/^\d+$/.test(q)) return elements.filter(e=>e.number===Number(q));
  return elements.filter(e=>[e.symbol,e.name,e.name_da].some(v=>v.toLocaleLowerCase('da').includes(q)));
 }
 function value(e,key,unit='C'){
  const map={mass:'atomic_mass',electronegativity:'electronegativity_pauling',density:'density_g_cm3',affinity:'electron_affinity',heat:'molar_heat'};
  let v=key==='ionization'?e.ionization_energies?.[0]:key==='radius'?e.atomic_radii?.covalent_single?.[0]:e[map[key]||key];
  if(typeof v!=='number'||!Number.isFinite(v)) return null;
  if((key==='melt'||key==='boil')&&unit==='C') v-=273.15;
  return v;
 }
 function format(v){return v===null||v===undefined?'—':Number(v).toLocaleString('da-DK',{maximumSignificantDigits:6});}
 function phase(e,celsius){
  const t=Number(celsius)+273.15;
  if(!Number.isFinite(t)||t<0) return 'Ugyldig temperatur';
  if(e.number>=104) return 'Ukendt / teoretisk';
  if(e.number===2&&t<e.boil) return 'Ukendt / trykafhængig';
  if(e.melt===null||e.boil===null) return 'Ukendt';
  if(e.number===6||e.number===33) return t>=e.boil?'Gas (sublimation)':'Fast';
  if(t>=e.boil) return 'Gas';
  return t>=e.melt?'Flydende':'Fast';
 }
 const api={search,value,format,phase};
 if(typeof module!=='undefined'&&module.exports) module.exports=api; else root.ChemCore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
