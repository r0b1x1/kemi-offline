(function(root){
 'use strict';
 // Egne korte forklaringer, kontrolleret mod den lokale læsekopi af Basiskemi C.
 // Sidetal henviser til PDF-filen, ikke bogens trykte sidetal. Ingen bogtekst medfølger.
 const entries=[
  {
   id:'isotoper',title:'Isotoper, protoner og elektroner',
   keywords:['kapitel 1','atomnummer','nukleontal','massetal','neutroner','ionladning'],
   body:[
    'Atomnummeret Z er antallet af protoner og bestemmer grundstoffet. Nukleontallet A tæller protoner og neutroner: neutronantal = A - Z.',
    'Isotoper har samme Z, men forskelligt neutronantal. At danne en ion ændrer elektrontallet, ikke grundstoffet eller nukleontallet.',
    'Et neutralt atom har Z elektroner. For en enatomig ion med fortegnet ladningstal q er elektronantal = Z - q. Positiv ladning betyder færre elektroner; negativ ladning betyder flere.',
    'En isotops hele massetal er ikke det samme som grundstoffets gennemsnitlige atommasse i det periodiske system.'
   ],source:'Basiskemi C, 3. udg., PDF-s. 17–20. Iondannelse: PDF-s. 34–38.'
  },
  {
   id:'bindinger',title:'Elektronparbinding og ionbinding',
   keywords:['kapitel 3','kovalent','Lewis','elektronprikformel','dobbeltbinding','tripelbinding','oktet'],
   body:[
    'En kovalent binding er et fælles elektronpar mellem atomer. En enkelt-, dobbelt- og tripelbinding svarer til henholdsvis ét, to og tre fælles elektronpar.',
    'I en elektronprikformel tælles valenselektronerne; ionladningen ændrer det samlede elektrontal. Bindende og frie elektronpar skal begge med. Oktetreglen er en nyttig model for mange hovedgruppeatomer, ikke en regel uden undtagelser; hydrogen har normalt to elektroner omkring sig.',
    'En ionbinding er elektrisk tiltrækning mellem modsat ladede ioner. Et salt beskrives normalt som et iongitter med et bestemt ionforhold, ikke som adskilte saltmolekyler.',
    'Bindinger i et molekyle må ikke forveksles med kræfter mellem molekyler. Ved almindelig kogning af et molekylært stof adskilles molekylerne uden at deres kovalente bindinger brydes.'
   ],source:'Basiskemi C, 3. udg., PDF-s. 59–66. Iongitter: PDF-s. 34–36.'
  },
  {
   id:'polaritet',title:'Polaritet: bindingen og hele molekylet',
   keywords:['kapitel 3','elektronegativitet','polær','upolær','dipol','delladning','hydrofil','hydrofob'],
   body:[
    'Elektronegativitet beskriver et atoms evne til at tiltrække bindingselektroner. I en polær binding ligger elektrontætheden mest mod det mest elektronegative atom: dette får delvis negativ ladning, det andet delvis positiv ladning.',
    'En større elektronegativitetsforskel peger typisk mod større polaritet og ionkarakter. Der er ingen skarp talgrænse, som alene afgør bindingstypen i alle stoffer; vurder også stoffets opbygning.',
    'Et molekyles polaritet afhænger både af bindingernes polaritet og af geometrien. I lineært CO2 ophæver de to bindingsdipoler hinanden; i vinklet H2O gør de ikke. Polære bindinger betyder derfor ikke automatisk et polært molekyle.',
    'Hydrofile grupper fremmer normalt kontakt med vand; en lang upolær carbonkæde virker hydrofob. Lige opløser lige er en tommelfingerregel, ikke en garanti for fuld blandbarhed eller for et salts opløselighed.'
   ],source:'Basiskemi C, 3. udg., PDF-s. 70–78.'
  },
  {
   id:'oploeselighed',title:'Opløselighed og mætning',
   keywords:['kapitel 2','letopløselig','tungtopløselig','nitrat','ammonium','temperatur','mættet'],
   body:[
    'Opløselighed er en grænse for, hvor meget der kan være opløst ved bestemte betingelser. Tungtopløselig betyder lav opløselighed, ikke nul. En mættet opløsning er ved opløselighedsgrænsen.',
    'For de almindelige salte i bogens tabel er nitrater og salte med natrium, kalium eller ammonium letopløselige. Mange chlorider og sulfater er letopløselige, men der er undtagelser: brug tabellen for den konkrete ionkombination.',
    'Opløseligheden afhænger af temperatur og opløsningsmiddel. Mange salte opløses bedre ved højere temperatur, men ikke alle. Skeln mellem gram pr. 100 g vand, gram pr. 100 mL vand og mol pr. liter opløsning.'
   ],source:'Basiskemi C, 3. udg., PDF-s. 45–47. Mætning: PDF-s. 111–112.'
  },
  {
   id:'faeldning',title:'Fældning og tilskuerioner',
   keywords:['kapitel 2','bundfald','ionreaktionsskema','fældningsreaktion','ladningsbevarelse'],
   body:[
    'Ved fældning bliver opløste ioner til et tungtopløseligt fast stof. En mulig tungtopløselig ionkombination peger på fældning, men meget små koncentrationer giver ikke nødvendigvis bundfald.',
    'Et ionreaktionsskema viser kun de partikler, der ændres. Tilskuerioner er opløste ioner, der findes uændret på begge sider; de udelades fra det forkortede skema.',
    'Saltets formel bestemmes først af ionladningerne. Derefter afstemmes koefficienterne, så både atomantal og samlet ladning bevares. (aq) betyder opløst i vand, mens (s) betyder fast stof. Bundfald kan være små svævende krystaller og behøver ikke ligge på bunden.'
   ],source:'Basiskemi C, 3. udg., PDF-s. 49–50. Opløselighedstabel: PDF-s. 46–47.'
  },
  {
   id:'fareetiket',title:'Læs en fareetiket',
   keywords:['kapitel 2','sikkerhed','CLP','GHS','piktogram','ætsende','faresymbol','mærkning'],
   body:[
    'Læs produktnavn og indhold, farepiktogrammer, signalord samt H-sætninger og P-sætninger samlet. Fare angiver en højere alvorlighedsgrad end Advarsel; signalordet alene beskriver ikke alle farer.',
    'H-sætninger beskriver farer. P-sætninger beskriver forholdsregler. EUH-sætninger giver supplerende fareoplysninger. Et piktogram er en oversigt, ikke en erstatning for teksten.',
    'GHS01: eksplosion; GHS02: brand; GHS03: brandnærende; GHS04: gas under tryk; GHS05: ætsning; GHS06: akut giftighed; GHS07: bl.a. irritation eller sundhedsskadelig virkning; GHS08: alvorlig sundhedsfare; GHS09: miljøfare. Den præcise klassificering fremgår af produktets oplysninger.',
    'Brug den aktuelle etiket og det aktuelle sikkerhedsdatablad for det konkrete produkt og dets koncentration. Dette opslag klassificerer ikke kemikalier og erstatter ikke lærerens instruktion eller en risikovurdering. Manglende piktogram er ikke i sig selv et bevis på ufarlighed.'
   ],source:'Basiskemi C, 3. udg., PDF-s. 42–44.'
  },
  {
   id:'organiske-navne',title:'Organisk navngivning: kæde, sidegrene og placering',
   keywords:['kapitel 6','nomenklatur','alkan','alken','alkyn','methyl','ethyl','cis','trans'],
   body:[
    'Kædelængder 1–10 giver stammerne meth-, eth-, prop-, but-, pent-, hex-, hept-, oct-, non- og dec-. Endelserne -an, -en og -yn angiver henholdsvis kun enkeltbindinger, en dobbeltbinding og en tripelbinding i de simple carbonhydrider.',
    'For en forgrenet alkan vælges den længste sammenhængende carbonkæde. Nummerér til det laveste sæt sidegrensnumre ved første forskel, ikke efter tallenes sum. Sidegrene hedder fx methyl og ethyl.',
    'Gentagne ens sidegrene angives med di-, tri- osv. Sidegrenenes navne ordnes alfabetisk uden disse antalforstavelser. Komma adskiller tal, bindestreg adskiller tal og ord.',
    'For en simpel alken eller alkyn vælges en hovedkæde med den relevante flerbinding; dens placering angives med det laveste af de to carbonnumre, fx endelsen -2-en. Flerbindingen har forrang frem for sidegrene ved nummerering i disse simple tilfælde.',
    'Cis/trans beskriver visse isomerer omkring en dobbeltbinding: ens grupper på samme eller modsatte side. Ikke alle alkener har cis/trans-isomeri. Dette er et kort opslag, ikke en fuldstændig navngivningsregel for stoffer med flere konkurrerende grupper.'
   ],source:'Basiskemi C, 3. udg., PDF-s. 125–129. Alkener: PDF-s. 135–137. Alkyner: PDF-s. 141.'
  },
  {
   id:'carbonhydridformler',title:'Carbonhydriders sumformler og deres grænser',
   keywords:['kapitel 6','alkaner','alkener','alkyner','cycloalkan','cycloalken','aren','isomeri','sumformel'],
   body:[
    'Her er n et helt antal carbonatomer, ikke stofmængden i mol. Formlerne nedenfor gælder neutrale carbonhydrider med kun C og H og de angivne bindinger og ringe.',
    'Åben alkan, kun enkeltbindinger: C_nH_2n+2, n mindst 1. Åben alken med præcis én dobbeltbinding og ellers enkeltbindinger: C_nH_2n, n mindst 2.',
    'Åben alkyn med præcis én tripelbinding og ellers enkeltbindinger: C_nH_2n-2, n mindst 2. En cycloalkan med netop én ring og kun enkeltbindinger: C_nH_2n, n mindst 3. En cycloalken med én ring og én dobbeltbinding: C_nH_2n-2, n mindst 3.',
    'Samme sumformel kan dække forskellige strukturer og stofklasser. C_nH_2n beviser fx ikke, at et stof er en alken. Flere ringe, flere flerbindinger, aromatiske systemer eller andre grundstoffer kræver en anden vurdering; tæl atomerne i den konkrete struktur.',
    'Benzen har et delokaliseret elektronsystem i en ring. Det behandles ikke som en almindelig alken med tre uafhængige dobbeltbindinger.'
   ],source:'Basiskemi C, 3. udg., PDF-s. 125–126. Alkener: PDF-s. 135–136. Alkyner og ringe: PDF-s. 141–146.'
  },
  {
   id:'funktionelle-grupper',title:'Funktionelle grupper: alkohol og carboxylsyre',
   keywords:['kapitel 6','oxygenforbindelser','hydroxygruppe','hydroxylgruppe','carboxylgruppe','ethanol','ethansyre'],
   body:[
    'En funktionel gruppe er en del af strukturen, der præger stoffets egenskaber. I en simpel alkohol sidder en OH-gruppe på et mættet carbonatom; navnet har endelsen -ol. OH i en alkohol er ikke en fri hydroxidion OH-.',
    'En carboxylgruppe skrives -COOH eller -C(=O)OH. Carbonatomet har både dobbeltbundet O og OH. Simple carboxylsyrer navngives med -syre; carboxylgruppens carbon tælles med i kædelængden.',
    'OH-delen inde i COOH er ikke en alkoholgruppe. Et stof kan dog have en særskilt alkoholgruppe og en carboxylgruppe på samme tid.',
    'Grupperne skal genkendes i strukturen, ikke kun i sumformlen. En sumformel viser atomantal, men afgør ikke alene, hvor atomerne er bundet. Flere hydrofile grupper fremmer ofte vandopløselighed, mens en større upolær carbon-del kan modvirke den.'
   ],source:'Basiskemi C, 3. udg., PDF-s. 147–150. Hydrofile grupper: PDF-s. 77–78.'
  },
  {
   id:'koncentrationer',title:'Formel og aktuel stofmængdekoncentration',
   keywords:['kapitel 5','faktisk','formel koncentration','aktuel koncentration','stofmængde','dissociation','ligevægt'],
   body:[
    'Den formelle koncentration c(A) beskriver opløsningens indhold regnet som tilført opløst stof A pr. slutvolumen, også når A omdannes. Den aktuelle koncentration [A] er stofmængden af den partikel A, der faktisk findes, divideret med opløsningens volumen. Enheden er typisk mol/L.',
    'Ved fuldstændig dissociation af et opløst salt uden efterfølgende reaktioner fås ionkoncentrationerne fra koefficienterne. For CaCl2 gælder da [Ca2+] = c(CaCl2) og [Cl-] = 2 c(CaCl2). Det betyder ikke, at der findes tilsvarende CaCl2-molekyler i vandet.',
    'Ved en svag bases reaktion med vand er [NH3] mindre end den formelle ammoniakkoncentration. Når ammoniak kun fordeles mellem NH3 og NH4+, gælder [NH3] + [NH4+] = c(NH3). Fordelingen kræver yderligere oplysninger om ligevægten.',
    'Hvis et molekylært stof opløses uden omdannelse, kan aktuel og formel koncentration være ens. Fældning, syre-basereaktion, ufuldstændig opløsning eller andre reaktioner gør simpel koefficientmultiplikation utilstrækkelig. Volumen er slutopløsningens volumen, ikke blot vandets startvolumen.'
   ],source:'Basiskemi C, 3. udg., PDF-s. 107–114.'
  },
  {
   id:'oxidationstal',title:'Oxidationstal: almindelige regler og undtagelser',
   keywords:['kapitel 8','redox','oxidation','reduktion','peroxid','hydrid','elektronregnskab'],
   body:[
    'Oxidationstal er et formelt elektronregnskab pr. atom, ikke nødvendigvis atomets virkelige ladning. Et frit grundstof har oxidationstal 0; en enatomig ions oxidationstal er dens fortegnede ladningstal.',
    'Summen af oxidationstallene, med hvert atoms antal som faktor, er lig med partiklens samlede ladning. Summen er derfor 0 for et neutralt molekyle og fx -2 for en ion med ladning 2-.',
    'I almindelige forbindelser er H ofte +1 og O ofte -2. Vigtige undtagelser er H = -1 i metalhydrider og O = -1 i peroxider. Oxygen bundet til fluor følger heller ikke standardreglen O = -2; brug elektronegativitet og ladningssummen.',
    'Alkalimetaller har normalt +1 og jordalkalimetaller +2 i forbindelser. Fluor har -1 i forbindelser. Andre halogener er ofte -1, men ikke nødvendigvis sammen med oxygen eller fluor.',
    'Stigende oxidationstal betyder oxidation; faldende betyder reduktion. Den oxiderede partikel er reduktionsmiddel, mens den reducerede partikel er oxidationsmiddel. Samlet elektronafgivelse og elektronoptagelse skal være lige store.'
   ],source:'Basiskemi C, 3. udg., PDF-s. 181–185. Redoxbegreber: PDF-s. 176–177. Standardreglernes undtagelser er præciseringer af elektronregnskabet.'
  },
  {
   id:'spaendingsraekken',title:'Spændingsrækken: mulighed, ikke reaktionshastighed',
   keywords:['kapitel 8','aktivitet','aktivitetsrække','metal','ædel','uædel','passivering','elektronoverførsel'],
   body:[
    'I bogens venstre-mod-højre-opstilling står de mest elektronafgivende metaller til venstre og de ædlere til højre. Et metal kan normalt reducere ioner af et metal længere til højre i rækken ved kontakt med en vandig opløsning.',
    'Læs altid både metallet og den tilhørende ion. Et metal, der afgiver elektroner, oxideres; metalionen, der modtager elektroner, reduceres. To metaller alene er ikke det samme som et metal og en opløsning med metalioner.',
    'Placeringen i forhold til hydrogen hjælper med at vurdere reduktion af syres H+ til H2. Reglen gælder ikke ukritisk for oxiderende syrer eller alle opløsninger; vand og andre partikler kan også reagere.',
    'Rækken beskriver en reaktionsmulighed, ikke dens hastighed eller et sikkert praktisk udfald. Passivering, fx et beskyttende oxidlag, og de konkrete opløsningsbetingelser kan ændre det observerede forløb. Dette er fortolkning, ikke en forsøgsvejledning.'
   ],source:'Basiskemi C, 3. udg., PDF-s. 178–180.'
  }
 ];

 // Tom eller ikke-tekstlig forespørgsel viser alle emner. Resultatlisten er ny;
 // opslagene er de samme objekter som i entries. Ingen regex eller rangering.
 function findTopics(query){
  const needle=typeof query==='string'?query.trim().toLocaleLowerCase('da-DK'):'';
  if(!needle) return entries.slice();
  return entries.filter(entry=>[entry.title,...entry.keywords,...entry.body]
   .some(value=>value.toLocaleLowerCase('da-DK').includes(needle)));
 }
 const api={entries,findTopics};
 if(typeof module!=='undefined'&&module.exports) module.exports=api;
 else root.KemiStudyReference=api;
})(globalThis);
