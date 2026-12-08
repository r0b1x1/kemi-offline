'use strict';
const fs=require('node:fs');
(async()=>{
 const url='https://raw.githubusercontent.com/Bowserinator/Periodic-Table-JSON/master/PeriodicTableJSON.json';
 const r=await fetch(url); if(!r.ok) throw new Error('Data download failed: '+r.status);
 const raw=await r.json();
 const names='Hydrogen Helium Lithium Beryllium Bor Carbon Nitrogen Oxygen Fluor Neon Natrium Magnesium Aluminium Silicium Fosfor Svovl Chlor Argon Kalium Calcium Scandium Titan Vanadium Chrom Mangan Jern Cobalt Nikkel Kobber Zink Gallium Germanium Arsen Selen Brom Krypton Rubidium Strontium Yttrium Zirconium Niobium Molybdæn Technetium Ruthenium Rhodium Palladium Sølv Cadmium Indium Tin Antimon Tellur Iod Xenon Cæsium Barium Lanthan Cerium Praseodym Neodym Promethium Samarium Europium Gadolinium Terbium Dysprosium Holmium Erbium Thulium Ytterbium Lutetium Hafnium Tantal Wolfram Rhenium Osmium Iridium Platin Guld Kviksølv Thallium Bly Bismuth Polonium Astat Radon Francium Radium Actinium Thorium Protactinium Uran Neptunium Plutonium Americium Curium Berkelium Californium Einsteinium Fermium Mendelevium Nobelium Lawrencium Rutherfordium Dubnium Seaborgium Bohrium Hassium Meitnerium Darmstadtium Røntgenium Copernicium Nihonium Flerovium Moscovium Livermorium Tenness Oganesson'.split(' ');
 const keys=['number','symbol','name','atomic_mass','category','period','group','xpos','ypos','block','shells','electron_configuration','electron_configuration_semantic','electronegativity_pauling','melt','boil','density_g_cm3','electron_affinity','ionization_energies','atomic_radii','molar_heat','source'];
 const elements=raw.elements.filter(e=>e.number>=1&&e.number<=118).map(e=>({...Object.fromEntries(keys.map(k=>[k,e[k]??null])),name_da:names[e.number-1]}));
 // Ptable's displayed masses avoid the upstream JSON's concatenated uncertainty digits.
 const massText='1.008 4.0026 6.94 9.0122 10.81 12.011 14.007 15.999 18.998 20.180 22.990 24.305 26.982 28.085 30.974 32.06 35.45 39.948 39.098 40.078 44.956 47.867 50.942 51.996 54.938 55.845 58.933 58.693 63.546 65.38 69.723 72.630 74.922 78.971 79.904 83.798 85.468 87.62 88.906 91.224 92.906 95.95 98 101.07 102.91 106.42 107.87 112.41 114.82 118.71 121.76 127.60 126.90 131.29 132.91 137.33 138.91 140.12 140.91 144.24 145 150.36 151.96 157.25 158.93 162.50 164.93 167.26 168.93 173.05 174.97 178.49 180.95 183.84 186.21 190.23 192.22 195.08 196.97 200.59 204.38 207.2 208.98 209 210 222 223 226 227 232.04 231.04 238.03 237 244 243 247 247 251 252 257 258 259 266 267 268 269 270 277 278 281 282 285 286 289 290 293 294 294'.split(' ').map(Number);
 if(elements.length!==118||names.length!==118||massText.length!==118) throw new Error('Expected 118 elements/names/masses');
 elements.forEach((e,i)=>{e.atomic_mass=massText[i];e.mass_source='https://ptable.com/#Properties';});
 fs.mkdirSync('data',{recursive:true});
 fs.writeFileSync('data/elements.js','/* Bundled factual data: Bowserinator/Periodic-Table-JSON. See README.md. */\n(function(root){ const elements='+JSON.stringify(elements,null,2)+'; if(typeof module!=="undefined"&&module.exports) module.exports=elements; else root.ELEMENTS=elements; })(typeof globalThis!=="undefined"?globalThis:this);\n');
 fs.writeFileSync('data/provenance.json',JSON.stringify({url,retrievedAt:new Date().toISOString(),count:elements.length,notes:'Stripped prose, photos and remote resources; physical values retained, null means missing.'},null,2));
 console.log('Bundled',elements.length,'elements');
})().catch(e=>{console.error(e);process.exitCode=1;});
