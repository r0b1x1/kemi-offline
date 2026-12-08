(function(root){
 'use strict';
 // Udvalgt fra Basiskemi C, 3. udg., s. 31–39, 53–54 og 154–158.
 // Rækker: formel, hovednavn, andre søgenavne, eventuelt forbehold.
 const molecules=[
  ['H2O','vand',['dihydrogenoxid']], ['CO2','carbondioxid',['kuldioxid']],
  ['CO','carbonmonoxid',['kulilte']], ['NH3','ammoniak',[]],
  ['H2S','dihydrogensulfid',['hydrogensulfid','svovlbrinte']], ['HCl','hydrogenchlorid',[]],
  ['N2O3','dinitrogentrioxid',[]], ['N2O4','dinitrogentetraoxid',[]],
  ['PCl5','phosphorpentachlorid',[]], ['P4O10','tetraphosphordecaoxid',[]],
  ['O2','dioxygen',['iltmolekyle']], ['H2','dihydrogen',['brintmolekyle']], ['P4','tetraphosphor',[]],
  ['HCl(aq)','saltsyre',[],'En vandig opløsning af hydrogenchlorid; HCl(aq) angiver stoffet i vand. Atomtallene gælder kun HCl, ikke hele opløsningen.'],
  ['HNO3','salpetersyre',[]], ['H2SO4','svovlsyre',[]], ['H3PO4','phosphorsyre',[]],
  ['CH3COOH','ethansyre',['eddikesyre','iseddike'],'Iseddike er ren ethansyre. Eddike er en opløsning, ikke ren ethansyre.']
 ];
 // Kuraterede salte by reference til ionbyggerens id'er; ingen afledte modeller registreres som kildestoffer.
 const salts=[
  ['Na','Cl',['køkkensalt','salt']], ['Mg','Cl',['magnesiumdichlorid']], ['Ca','Cl',['calciumdichlorid']],
  ['Ba','Br',[]], ['Fe2','S',[]], ['Fe2','Cl',[]], ['Fe3','Cl',[]], ['Al','O',[]],
  ['Al','SO4',[]], ['Na','OH',['ætsnatron','kaustisk soda']], ['Na','NO2',[]], ['Na','CO3',['soda']],
  ['Na','SO4',[]], ['Na','NO3',[]], ['K','NO3',['salpeter']], ['NH4','Cl',['salmiak']],
  ['NH4','NO3',['ammonsalpeter']], ['Ca','NO3',['kalksalpeter']], ['Fe2','SO4',[]],
  ['Ag','Cl',[]], ['Ag','NO3',[]], ['Ag','SO4',[]], ['Ag','S',[]], ['Ba','NO3',[]],
  ['Pb2','SO4',[]], ['Zn','Cl',[]], ['Ba','SO4',[]], ['Ca','PO4',[]], ['Ca','CO3',[]],
  ['Fe3','NO3',[]], ['NH4','CO3',[]], ['K','S',[]], ['K','SO3',[]], ['K','SO4',[]]
 ];
 const hydrates=[
  ['Na','SO4',10,'natriumsulfat-vand (1/10)',['natriumsulfatdecahydrat']],
  ['Ca','Cl',6,'calciumchlorid-vand (1/6)',['calciumchloridhexahydrat']],
  ['Na','CO3',10,'natriumcarbonat-vand (1/10)',['krystalsoda','natriumcarbonatdecahydrat']],
  ['Fe2','SO4',7,'jern(II)sulfat-vand (1/7)',['jern(2+)sulfat-vand (1/7)','jernvitriol','jern(II)sulfatheptahydrat']],
  ['Mg','NO3',6,'magnesiumnitrat-vand (1/6)',['magnesiumnitrathexahydrat']],
  ['Ba','OH',8,'bariumhydroxid-vand (1/8)',['bariumhydroxidoctahydrat']]
 ];
 const extraIons=[['H','H','hydron',1,[]],['H3O','H3O','oxonium',1,['hydronium']],
  ['CH3COO','CH3COO','ethanoat',-1,['acetat']],['HSO4','HSO4','hydrogensulfat',-1,[]],
  ['H2PO4','H2PO4','dihydrogenphosphat',-1,[]],['HPO4','HPO4','hydrogenphosphat',-2,[]]];
 const api={molecules,salts,hydrates,extraIons};
 if(typeof module!=='undefined'&&module.exports) module.exports=api; else root.COMPOUND_REFERENCE=api;
})(globalThis);
