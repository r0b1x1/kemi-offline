/* Selvstændige metodekort på dansk. Originale formuleringer, ingen opgavesæt.
 * Emnevalg kontrolleret mod lokale tekstudtræk; fagkilder angivet pr. kort.
 * body er en liste af rene tekstafsnit: Trin og Begrænsninger er adskilt.
 * Kilderne er dokumentation, ikke ressourcer der indlæses ved brug offline.
 */
(function(root,factory){
 'use strict';
 if(typeof module==='object'&&module.exports) module.exports=factory();
 else if(typeof define==='function'&&define.amd) define([],factory);
 else root.KemiExamReference=factory();
})(typeof window!=='undefined'?window:globalThis,function(){
 'use strict';
 return [
  {
   id:'lewis',title:'Lewis: tegn elektronprikformler og kontrollér elektrontal',
   keywords:['Lewis','elektronprikformel','valenselektroner','frie elektronpar','oktet','resonans','formel ladning'],
   body:[
    'Trin 1: Læg atomernes valenselektroner sammen. Læg én elektron til for hver negativ enhedsladning; træk én fra for hver positiv. Dette er dit samlede elektronbudget.',
    'Trin 2: Tegn atomernes forbindelser med enkeltbindinger. Vælg normalt det mindst elektronegative atom som centrum; hydrogen er et endeatom. Hver streg bruger 2 elektroner.',
    'Trin 3: Fordel de resterende elektroner som frie elektronpar på endeatomerne og derefter på centralatomet. Hydrogen skal normalt have 2 elektroner omkring sig; mange hovedgruppeatomer søger 8.',
    'Trin 4: Mangler centralatomet en oktet, omdannes passende frie elektronpar fra naboatomer til dobbelt- eller tripelbindinger. Kontrollér igen hele elektronbudgettet, inklusive alle frie par.',
    'Trin 5: Kontrollér formel ladning = valenselektroner i det frie atom - frie elektroner - halvdelen af bindingselektronerne. Summen skal være partiklens ladning. Sæt ioner i kantparentes med samlet ladning. Vis resonans, når flere ligeværdige placeringer af bindinger beskriver samme atomforbindelser.',
    'Begrænsninger: Oktetreglen har undtagelser: elektronfattige forbindelser, ulige elektrontal og visse centralatomer fra periode 3 og frem. Tving ikke ekstra elektroner ind for at få reglen til at passe. En Lewis-tegning viser ikke alene den rumlige geometri eller alle detaljer i bindingen.'
   ],source:'Fagkontrol: OpenStax Chemistry 2e, afsnit 7.3, Lewis Symbols and Structures. https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures'
  },
  {
   id:'elektronkonfiguration',title:'Elektronstruktur for atomer og ioner, også overgangsmetaller',
   keywords:['elektronstruktur','elektronkonfiguration','skalfordeling','orbital','overgangsmetal','4s','3d','kation','anion'],
   body:[
    'Trin 1: Find atomnummer Z og det fortegnede ladningstal q. Elektronantal = Z - q. For et neutralt atom er q = 0. Protonantallet ændres ikke ved iondannelse.',
    'Trin 2: Skriv først grundtilstandens orbitalbesætning for det neutrale atom. Den almindelige opbygningsrækkefølge begynder 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s. Underskallerne s, p, d og f rummer højst henholdsvis 2, 6, 10 og 14 elektroner.',
    'Trin 3: Brug en kontrolleret grundtilstandstabel ved overgangsmetaller. Cr og Cu er velkendte undtagelser fra den simple opfyldning; der findes flere undtagelser. En opfyldningspil er ikke en universel regel for alle grundtilstande.',
    'Trin 4: Dan kationen ved at fjerne elektroner fra højeste besatte hovedkvantetal først. For første overgangsserie fjernes 4s-elektroner før 3d-elektroner, selv om 4s typisk besættes tidligere i opbygningen. For anioner tilføjes elektroner til den relevante ledige underskal.',
    'Trin 5: Ønskes skalfordeling, lægges elektroner med samme hovedkvantetal sammen: alle 3s-, 3p- og 3d-elektroner tælles i skal 3. Kontrollér, at summen er Z - q. Skeln mellem elektroner i yderste skal og alle kemisk relevante valenselektroner.',
    'Begrænsninger: Modellen med skalrækken 2,8,8 kan ikke bruges generelt til overgangsmetaller. En skals maksimale kapacitet bestemmer ikke dens opfyldningsrækkefølge. Kortet gælder isolerede atomers og enatomige ioners grundtilstand; bindinger, komplekser og exciterede tilstande kræver andre oplysninger.'
   ],source:'Fagkontrol: OpenStax Chemistry 2e, afsnit 6.4, Electronic Structure of Atoms (Electron Configurations). https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations'
  },
  {
   id:'binding-elektronegativitet',title:'Bestem bindingstype, bindingspolaritet og molekylpolaritet',
   keywords:['ionbinding','elektronparbinding','kovalent','metalbinding','elektronegativitet','delladning','dipol','polaritet'],
   body:[
    'Trin 1: Del stoffet op i strukturelle enheder. Et metal har metalbinding; et salt har elektrisk tiltrækning mellem ioner; et molekyle har kovalente bindinger mellem sine atomer. Angiv præcis hvor i stoffet hver bindingstype findes.',
    'Trin 2: I salte med sammensatte ioner skelnes mellem ionbinding mellem ionerne og kovalente bindinger inde i hver sammensat ion. Krystalvand er vandmolekyler i krystallen, ikke ekstra oxid- og hydrogenioner.',
    'Trin 3: Slå elektronegativiteter op på samme skala og beregn forskellen som en positiv størrelse. Markér det mest elektronegative atom med delvis negativ ladning og det andet med delvis positiv ladning.',
    'Trin 4: Vurder molekylets geometri og om bindingsdipolerne ophæver hinanden. En symmetrisk fordeling kan give et upolært molekyle, selv om de enkelte bindinger er polære. Skeln mellem bindinger i molekylet og kræfter mellem molekyler.',
    'Begrænsninger: Der er ingen universel talgrænse i elektronegativitetsforskel, der sikkert opdeler alle stoffer i ioniske og kovalente. Brug en eventuel undervisningsgrænse som tommelfingerregel og begrund med opbygningen. Koordinationsforbindelser og kovalente netværk kræver en mere detaljeret model.'
   ],source:'Fagkontrol af elektronegativitet og bindingspolaritet: OpenStax Chemistry 2e, afsnit 7.2. https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding'
  },
  {
   id:'uorganisk-navngivning',title:'Uorganiske navne og formler, inklusive hydrater',
   keywords:['systematisk navn','nomenklatur','salt','ionladning','hydrat','krystalvand','vand (1/','præfiks','grundstof'],
   body:[
    'Trin 1: Afgør om formlen beskriver et grundstof, en ionforbindelse eller en molekylforbindelse. For et grundstof bruges grundstofnavnet; opfind ikke et saltnavn til et frit metal.',
    'Trin 2: For et salt navngives kationen før anionen. Slå navne og ladninger for sammensatte ioner op; skeln eksempelvis mellem sulfid, sulfit og sulfat samt mellem phosphat og hydrogenphosphat. Udled en ukendt metalionladning af, at hele formlen er elektrisk neutral.',
    'Trin 3: Angiv en variabel metalionladning efter metallet, fx som (2+) i dansk ladningsnotation; romertal angiver oxidationstrin i Stock-navne. Når navnet skal omsættes til formel, vælges mindste hele ionforhold med ladningssum 0; brug parentes om gentagne sammensatte ioner.',
    'Trin 4: Ved simple binære molekylforbindelser bruges antalpræfikser som mono-, di-, tri-, tetra-, penta-, hexa-, hepta-, octa-, nona- og deca- efter den anvendte navnekonvention. Præfikser er ikke en erstatning for ladningsregnskab i salte.',
    'Trin 5: Et hydrat skrevet salt·nH2O indeholder n vandmolekyler pr. formelenhed salt. Navngiv saltet og angiv krystalvand med fx et hydratpræfiks eller formen salt-vand (1/n). Omvendt betyder forholdet (1/n), at formlen skal have ·nH2O. Medtag vandet ved beregning af molarmasse.',
    'Begrænsninger: Et hydrattal er ikke opløsningens fortynding eller en ionladning. Sammensatte ioners navne skal kontrolleres i en iontabel; en sumformel giver ikke altid et entydigt navn for komplekse forbindelser. Danske navne og engelsk IUPAC-stavning er ikke identiske; følg den navnekonvention, opgaven kræver.'
   ],source:'Fagkontrol af navngivningsprincipper og hydrater: OpenStax Chemistry 2e, afsnit 2.7, Chemical Nomenclature. Dansk metodeformulering. https://openstax.org/books/chemistry-2e/pages/2-7-chemical-nomenclature'
  },
  {
   id:'organisk-struktur',title:'Læs og tegn organiske strukturformler',
   keywords:['strukturformel','stregformel','skeletformel','kondenseret formel','carbon','funktionel gruppe','molekylformel'],
   body:[
    'Trin 1: I en skeletformel er hver stregende og hvert umærket knæk et carbonatom. Tegn en tydelig carbonkæde eller ring. Atomer med andre symboler er ikke skjulte carbonatomer.',
    'Trin 2: Markér enkelt-, dobbelt- og tripelbindinger før hydrogen tilføjes. For et almindeligt neutralt carbonatom skal summen af bindingsorden være 4: enkelt tæller 1, dobbelt 2 og tripel 3.',
    'Trin 3: Tilføj de manglende hydrogenatomer på carbon og vis heteroatomer og nødvendige hydrogenatomer på dem. Almindeligt neutralt oxygen har normalt to bindinger. Kontrollér valens og eventuelle ladninger i stedet for at antage skjulte bindinger.',
    'Trin 4: Find funktionelle grupper: C=C og C≡C, alkoholens C-OH, carboxylgruppen -C(=O)OH, estergruppen -C(=O)O- og eventuelle halogener. En OH-del i carboxylgruppen skal ikke samtidig tælles som en selvstændig alkoholgruppe.',
    'Trin 5: Tæl alle atomer og skriv molekylformlen som kontrol. Ved kondenserede formler betyder parenteser gentagelser eller sidegrene; tegn forbindelserne ud, hvis placeringen er uklar.',
    'Begrænsninger: En molekylformel alene fastlægger normalt ikke strukturen. Tekstudtræk fra en PDF kan miste bindingsstreger, ringe og stereokemi; se den originale figur før du bestemmer navn eller reaktion.'
   ],source:'Fagkontrol: OpenStax Chemistry 2e, afsnit 20.1 og 20.2. https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons ; https://openstax.org/books/chemistry-2e/pages/20-2-alcohols-and-ethers'
  },
  {
   id:'organisk-navngivning',title:'Organisk navn til struktur og struktur til navn',
   keywords:['organisk navngivning','alkan','alken','alkyn','cyclo','methyl','ethyl','alkohol','carboxylsyre','lokant'],
   body:[
    'Trin 1: Find hovedfunktionen, som bestemmer endelsen. Vælg en stamkæde, der indeholder hovedfunktionen og de relevante flerbindinger; vælg den længste egnede kæde inden for den aktuelle stofklasse. En tegnet vandret kæde er ikke nødvendigvis stamkæden.',
    'Trin 2: Tæl stamkædens carbonatomer: meth-, eth-, prop-, but-, pent-, hex-, hept-, oct-, non-, dec-. Brug cyclo- ved en ring, når ringen vælges som stamstruktur.',
    'Trin 3: Nummerér, så hovedfunktionen får lavest mulig placering; vurder derefter flerbindinger og sidegrene efter navngivningsreglernes prioritet. En carboxylgruppes carbon er med i kæden og er normalt nummer 1 i en simpel carboxylsyre.',
    'Trin 4: Skriv sidegrene og halogener med deres placeringer. Brug di-, tri- osv. ved gentagelser, og ordn de simple sidegruppenavne alfabetisk uden at lade di- og tri- bestemme rækkefølgen. Angiv -an, -en, -yn, -ol eller -syre med nødvendige placeringstal.',
    'Trin 5: Fra navn til tegning gøres processen omvendt: tegn stammen, nummerér, indsæt flerbindinger og hovedfunktion, sæt sidegrene på, og fyld til sidst hydrogen på. Kontrollér atomtal og at ingen carbonatomer har for mange bindinger.',
    'Begrænsninger: Reglen om den længste kæde alene er utilstrækkelig, når flere funktionelle grupper eller flerbindinger konkurrerer. Kortet er en arbejdsrækkefølge for simple forbindelser, ikke et fuldt IUPAC-regelværk. Stereokemi skal angives særskilt, når den er bestemt.'
   ],source:'Fagkontrol af kæder, placeringer og stofklasser: OpenStax Chemistry 2e, afsnit 20.1 og 20.2. https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons ; https://openstax.org/books/chemistry-2e/pages/20-2-alcohols-and-ethers'
  },
  {
   id:'isomeri',title:'Find og kontrollér isomerer uden at tælle samme struktur igen',
   keywords:['isomer','strukturisomeri','kædeisomeri','stillingsisomeri','cis','trans','E/Z','umættethedsgrad','ring'],
   body:[
    'Trin 1: Fasthold samme molekylformel for alle forslag. Strukturisomerer har samme molekylformel, men forskellig sammenkobling af atomer. Tegn derfor bindingerne, ikke blot forskellige måder at skrive den samme formel på.',
    'Trin 2: Lav systematisk forskellige carbonskeletter. Flyt derefter flerbindinger eller funktionelle grupper til ikke-ækvivalente positioner. Kontrollér, om en ring eller en anden funktionel gruppe kan passe til samme molekylformel.',
    'Trin 3: For et neutralt lukket molekyle med almindelige valenser kan umættethedsgrad beregnes som (2C + 2 + N - H - X)/2, hvor X tæller halogener. Oxygen bidrager ikke. En ring eller dobbeltbinding giver 1; en tripelbinding giver 2. Brug dette som kontrol, ikke som en entydig struktur.',
    'Trin 4: Kontrollér atomtal og valenser i hvert forslag. Sammenlign strukturer efter omnummerering, rotation og vending af tegningen, så identiske sammenkoblinger ikke tælles flere gange.',
    'Trin 5: Undersøg geometrisk isomeri særskilt. Ved en C=C-binding skal hvert af de to dobbeltbundne carbonatomer bære to forskellige grupper. Brug cis/trans, hvor sammenligningen er entydig; E/Z kræver prioritetsregler. Ringstrukturer kan også have cis/trans-isomeri.',
    'Begrænsninger: Rotation omkring en almindelig enkeltbinding giver normalt konformationer, ikke nye strukturisomerer. Umættethedsformlen kræver de angivne valensforudsætninger og er ikke generel for ioner, radikaler eller alle heteroatomer. Et par gyldige forslag dokumenterer ikke, at alle isomerer er fundet.'
   ],source:'Fagkontrol af strukturisomeri og geometrisk isomeri: OpenStax Chemistry 2e, afsnit 20.1. https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons'
  },
  {
   id:'organiske-reaktioner',title:'Klassificér organiske reaktioner ud fra bindingsændringer',
   keywords:['reaktionstype','addition','substitution','elimination','kondensation','hydrolyse','oxidation','forbrænding','polymerisation'],
   body:[
    'Trin 1: Tegn reaktant og produkt med de relevante bindinger synlige. Markér hvilke bindinger der brydes og dannes; et reagensnavn alene fastlægger ikke reaktionstypen.',
    'Trin 2: Addition: grupper tilføjes over en flerbinding, som får lavere bindingsorden. Substitution: en gruppe udskiftes med en anden. Elimination: grupper fraspaltes fra molekylet, typisk så der dannes en flerbinding; ved vandfraspaltning kontrolleres OH-gruppen og et muligt nabohydrogen.',
    'Trin 3: Kondensation sammenkobler molekyler under fraspaltning af et lille molekyle, fx vand. Hydrolyse spalter en binding ved reaktion med vand. Esterdannelse og den omvendte hydrolyse kræver, at den rigtige funktionelle gruppe kan identificeres.',
    'Trin 4: Oxidation af et organisk stof kan ofte genkendes ved flere bindinger til oxygen eller færre til hydrogen; kontrollér det samlede redoxregnskab. Ved fuldstændig forbrænding af forbindelser med kun C, H og O dannes CO2 og H2O. Afstem C først, H dernæst og O til sidst.',
    'Trin 5: Ved additionspolymerisation åbnes monomerens dobbeltbinding i den gentagne kædeenhed. Skriv gentagelsesenheden med forbindelser ud af parentesen. Kontrollér i alle reaktioner både atombevarelse og produktets valenser, og navngiv produktet fra den tegnede struktur.',
    'Begrænsninger: En reaktion kan passe i mere end én kategori. Mulige produkter er ikke nødvendigvis hovedprodukter: temperatur, katalysator, reagens og struktur afgør forløbet. Elimination kan give flere stillings- og stereoisomerer; opfind ikke en entydig produktfordeling uden data. Dette er fortolkning, ikke en praktisk syntesevejledning.'
   ],source:'Fagkontrol af organiske reaktionstyper: OpenStax Chemistry 2e, afsnit 20.1 og 20.2. https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons ; https://openstax.org/books/chemistry-2e/pages/20-2-alcohols-and-ethers'
  },
  {
   id:'oploeselighed-faeldning',title:'Brug opløselighedsregler og skriv fældningsreaktioner',
   keywords:['opløselighed','letopløselig','tungtopløselig','bundfald','fældning','ionreaktion','tilskuerion','Ksp','Q'],
   body:[
    'Trin 1: Opdel de opløste salte i ioner og skriv ladningerne. Kombinér mulige kationer og anioner til elektrisk neutrale formler. Ændr aldrig ionernes ladninger for at få en formel til at passe.',
    'Trin 2: Brug en opløselighedstabel. Nitrater og almindelige natrium-, kalium- og ammoniumsalte er normalt letopløselige. Chlorider, bromider og iodider er ofte letopløselige med vigtige undtagelser for Ag+, Pb2+ og kviksølv(I). Fluorider følger ikke den samme enkle halogenidregel.',
    'Trin 3: Sulfater har undtagelser, bl.a. barium- og blysalte; calcium- og strontiumsalte kræver også tabelkontrol. Carbonater, phosphater og mange hydroxider er tungtopløselige med undtagelser, især for alkalimetaller og ammonium. Brug en tabel til den konkrete ionkombination frem for at generalisere alle salte med samme anion.',
    'Trin 4: Skriv det mulige faste produkt med (s). Afstem først atomantal og dernæst samlet ladning i det forkortede ionreaktionsskema. Fjern kun tilskuerioner, som optræder uændret og opløst på begge sider; opløs ikke bundfaldet til frie ioner i skemaet.',
    'Trin 5: Skal du vælge et fældningsreagens, vælg et opløseligt salt, som leverer den nødvendige modion uden uønskede konkurrerende reaktioner. Ved koncentrationsdata beregnes ionproduktet Q efter blanding og fortynding. Q > Ksp peger på fældning; Q = Ksp er mætning.',
    'Begrænsninger: Tungtopløselig betyder ikke uopløselig. Meget fortyndede opløsninger giver ikke nødvendigvis bundfald. Temperatur, pH, kompleksdannelse og fælles ioner kan ændre opløseligheden. Hvis alle ioner forbliver uændrede i opløsning, er der ingen nettofældningsreaktion.'
   ],source:'Fagkontrol: OpenStax Chemistry 2e, afsnit 4.2, opløselighedstabel og fældning. https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions'
  },
  {
   id:'spaendingsraekke',title:'Vurdér metalreaktioner med spændingsrækken og dens grænser',
   keywords:['spændingsrækken','aktivitetsrækken','metal','metalion','ædel','uædel','syre','passivering'],
   body:[
    'Trin 1: Identificér et frit metal som mulig elektrondonor og en metalion eller syres H+ som mulig elektronmodtager. Et salt indeholder metalioner, ikke frit metal.',
    'Trin 2: Kort spændingsrække fra uædel til ædel: Mg → Al → Zn → Fe → Ni → Sn → Pb → H → Cu → Ag. H står for H⁺/H₂, ikke et metal. Rækken bygger på standardreduktionspotentialerne for de almindelige ion/metal-par (fx Fe²⁺/Fe og Cu²⁺/Cu). Et metal til venstre kan normalt reducere ioner af et metal til højre. Sammenlign de relevante halvreaktioner, hvis ionens ladning eller betingelserne afviger.',
    'Trin 3: Skriv metaloxidation og ionreduktion hver for sig, udlign elektronantallet og læg sammen. Kontrollér atomantal, ladning og tilstandsformer; tilskuerioner kan tilføjes bagefter til et stofskema.',
    'Trin 4: For en ikke-oxiderende syre bruges placeringen i forhold til hydrogen til en første vurdering af, om H+ kan reduceres til H2. Ved standardpotentialer giver E°celle = E°reduktion ved katoden - E°reduktion ved anoden; positiv værdi peger på spontanitet under standardbetingelser.',
    'Begrænsninger: Spændingsrækken forudsiger ikke hastighed. Passivering, oxidlag, koncentration, pH og kompleksdannelse kan ændre det observerede udfald. Oxiderende syrer, fx salpetersyre, kan reagere via andre partikler end H+; reglen om metal og syre kan derfor ikke anvendes ukritisk. Meget reaktive metaller kan reagere med vand frem for at give ren metalafsætning. En standardvurdering gælder ikke automatisk ved andre betingelser.'
   ],source:'Fagkontrol af potentialer og standardbetingelser: OpenStax Chemistry 2e, afsnit 17.3. https://openstax.org/books/chemistry-2e/pages/17-3-electrode-and-cell-potentials'
  },
  {
   id:'oxidationstal',title:'Beregn oxidationstal og kontrollér elektronregnskabet',
   keywords:['oxidationstal','redox','oxidation','reduktion','oxidationsmiddel','reduktionsmiddel','peroxid','hydrid'],
   body:[
    'Trin 1: Sæt oxidationstal 0 for et frit grundstof, også når det består af fleratommolekyler. For en enatomig ion er oxidationstallet lig med det fortegnede ladningstal.',
    'Trin 2: Brug de sikre regler først: fluor er -1 i forbindelser; alkalimetaller normalt +1 og jordalkalimetaller +2. Hydrogen er normalt +1 og oxygen normalt -2 i almindelige forbindelser.',
    'Trin 3: Undersøg undtagelser før beregningen. Oxygen er -1 i peroxider og følger andre værdier i fx superoxider og forbindelser med fluor. Hydrogen er -1 i metalhydrider. Halogener andre end fluor kan have positive oxidationstal med oxygen eller fluor.',
    'Trin 4: Lad det ukendte oxidationstal være x. Summen af antal atomer gange deres oxidationstal skal være 0 for en neutral partikel og lig med den samlede ionladning for en ion. Løs ligningen og kontrollér summen.',
    'Trin 5: Sammenlign før og efter: stigende oxidationstal er oxidation og elektronafgivelse; faldende er reduktion og elektronoptagelse. Gang ændringen pr. atom med antal berørte atomer. Den oxiderede partikel er reduktionsmiddel; den reducerede er oxidationsmiddel.',
    'Begrænsninger: Oxidationstal er formelle regnskabstal, ikke generelt virkelige atomladninger. Et gennemsnitstal kan skjule ikke-ækvivalente atomer i samme partikel. Elektronbalancen alene afstemmer ikke en hel redoxreaktion: atomtal, total ladning og det sure eller basiske reaktionsmiljø skal også kontrolleres.'
   ],source:'Fagkontrol: OpenStax Chemistry 2e, afsnit 4.2, oxidationstal og redoxklassifikation. https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions'
  },
  {
   id:'ph-staerk-base',title:'pH for stærk base: kontrollér antagelser før logaritmen',
   keywords:['pH','pOH','stærk base','hydroxid','formel koncentration','aktuel koncentration','autoprotolyse','pKw'],
   body:[
    'Trin 1: Afgør om stoffet er en stærk base, og om den oplyste koncentration gælder faktisk opløst stof. Stærk betyder reaktionens omfang, ikke høj koncentration; tungtopløselig og svag er forskellige egenskaber.',
    'Trin 2: Skriv opløsningsskemaet og tæl hydroxidioner. Ved fuldstændig dissociation af et opløst hydroxid og uden andre reaktioner er [OH-] omtrent z·c, hvor z er antal OH-grupper pr. formelenhed og c den formelle koncentration af det opløste hydroxid.',
    'Trin 3: Efter blanding med syre beregnes overskuddet af OH- først med det afstemte reaktionsskema. Divider overskuddets stofmængde med det samlede opløsningsvolumen. Brug ikke basens oprindelige koncentration direkte efter blandingen.',
    'Trin 4: Med koncentrationer i mol/L bruges pOH omtrent -log10([OH-]/(1 mol/L)) og pH = pKw - pOH. Ved 25 °C er pKw omtrent 14,00. For en stærk monoprot syre bruges tilsvarende [H3O+] omtrent c, når antagelserne holder.',
    'Begrænsninger: pH er defineret via aktivitet, så koncentrationsmetoden er en tilnærmelse, især ved høj ionstyrke. Ved meget små koncentrationer skal vandets autoprotolyse medregnes; en lille tilsat basemængde gør ikke rent vand surt. Svage baser kræver ligevægt, og et tungtopløseligt hydroxids samlede afvejede mængde er ikke automatisk opløst. pKw afhænger af temperatur; pH er ikke universelt begrænset til 0–14.'
   ],source:'Fagkontrol: OpenStax Chemistry 2e, afsnit 14.1 og 14.7. https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases ; https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations'
  },
  {
   id:'titrerkurve',title:'Aflæs titrerkurve og beregn ved ækvivalenspunktet',
   keywords:['titrering','titrerkurve','titrationskurve','ækvivalenspunkt','endepunkt','indikator','vendepunkt','volumen'],
   body:[
    'Trin 1: Læs akserne: normalt pH lodret og tilsat titrantvolumen vandret. Notér titrant, enheder, startvolumen af prøve og kurvens retning. Stigende kurve betyder typisk base tilsat en syre; faldende kurve typisk syre tilsat en base.',
    'Trin 2: Find det stejle spring og dets vendepunkt, hvor kurven har størst hældning i absolut værdi. Aflæs volumen ved dette punkt med passende aflæsningsusikkerhed. Ved flere tydelige spring undersøges flere neutralisationstrin; vælg det trin, som reaktionsskemaet beskriver.',
    'Trin 3: Skriv og afstem reaktionsskemaet a A + b B → produkter. Ved ækvivalens gælder n(A)/a = n(B)/b, og n = c·V med V i liter. Isolér den ukendte koncentration; antag ikke, at alle syre-basepar reagerer 1:1.',
    'Trin 4: Skal pH beregnes før eller efter ækvivalens, bestem først den overskydende syre eller base og divider med det samlede volumen. Ved svage syrer eller baser kan buffer- og hydrolyseligevægte være afgørende.',
    'Trin 5: Skeln mellem det teoretiske ækvivalenspunkt og indikatorens praktiske endepunkt. Vælg en indikator med omslagsinterval i det stejle område. Halvækvivalens kan give pH omtrent pKa for et egnet svag-syre/stærk-base-system, ikke for enhver titrering.',
    'Begrænsninger: Ækvivalens-pH er ikke altid 7; det gælder omtrent for stærk syre og stærk base ved 25 °C uden andre syre-baseaktive produkter. En kurve med få målepunkter giver ikke præcist vendepunkt. En PDF-tekst med aksetal men uden selve kurven kan ikke bruges til en ærlig volumenaflæsning.'
   ],source:'Fagkontrol: OpenStax Chemistry 2e, afsnit 14.7, Acid-Base Titrations. https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations'
  },
  {
   id:'clp-piktogrammer',title:'Genkend CLP-piktogrammet fra motivet, og læs etiketten',
   keywords:['CLP','GHS','farepiktogram','faresymbol','mærkning','ætsende','giftig','brandnærende','sikkerhed'],
   body:[
    'Trin 1: Se efter det sorte motiv i den røde rombe på hvid bund. Beskriv motivet, før du knytter en fare til det; flamme og flamme over cirkel betyder ikke det samme.',
    'Trin 2: Genkend de fysiske farer: GHS01: eksploderende bombe, eksplosionsfare. GHS02: flamme, bl.a. brandfarlighed. GHS03: flamme over en cirkel, brandnærende eller oxiderende. GHS04: gasflaske, gas under tryk.',
    'Trin 3: Genkend sundhedsfarer: GHS05: reagensglas med dråber på hånd og metal, ætsning, alvorlig øjenskade eller metalætsning afhængigt af klassifikationen. GHS06: dødningehoved med korslagte knogler, alvorlig akut giftighed. GHS07: udråbstegn, bl.a. irritation, hudallergi eller sundhedsskadelig virkning.',
    'Trin 4: Skeln også disse: GHS08: personsilhuet med stjerneformet markering i brystet, alvorlig sundhedsfare, fx kræftfare, organskade eller aspirationsfare. GHS09: dødt træ og fisk, fare for vandmiljøet.',
    'Trin 5: Læs H-sætninger for den konkrete fare, P-sætninger for forholdsregler og eventuelle EUH-oplysninger. Se signalordet Fare eller Advarsel og brug produktets aktuelle sikkerhedsdatablad til nærmere håndtering.',
    'Begrænsninger: Et piktogram kan dække flere fareklasser og fastlægger ikke alene eksponeringsrisiko eller de nødvendige værnemidler. Klassifikation afhænger af produkt og koncentration. Kortet beskriver motiver, men klassificerer ikke kemikalier og udfører ikke billedgenkendelse. Manglende symbol betyder ikke automatisk ufarlig.'
   ],source:'Fagkontrol: Miljøstyrelsen, De ni faresymboler, herunder symbolforklaringer og etiketlæsning. https://mst.dk/borger/sundhed-og-kemi/undervisningsmaterialer/hannas-hus/hannas-hus-artikler/de-ni-faresymboler'
  },
  {
   id:'korresponderende-par',title:'Find korresponderende syre-basepar og reaktion med vand',
   keywords:['korresponderende','konjugeret','syre-basepar','proton','Brønsted','amfolyt','hydrolyse','vand'],
   body:[
    'Trin 1: Find den partikel, som afgiver H+; den er syren. Find den partikel, som optager H+; den er basen. Følg protonen og kontrollér ændringen i ladning.',
    'Trin 2: Fjern præcis én H+ fra syren for at få dens korresponderende base: hydrogenantallet falder med 1, og ladningstallet falder med 1. Læg præcis én H+ til basen for at få dens korresponderende syre: begge tal stiger med 1.',
    'Trin 3: Ved syres reaktion med vand bruges skabelonen HA + H2O ⇌ A- + H3O+. Ved bases reaktion med vand bruges B + H2O ⇌ BH+ + OH-. Symbolerne er skabeloner; indsæt partiklernes virkelige ladninger og kontrollér atomtal og samlet ladning.',
    'Trin 4: Markér de to korresponderende par på hver sin side af reaktionen, ikke blot de to reaktanter. Sæt (aq) ved opløste partikler og (l) ved flydende vand. For svage syrer og baser vises ligevægt frem for ukritisk fuldstændig omsætning.',
    'Begrænsninger: Partiklerne i et korresponderende par må kun adskille sig ved én proton, ikke ved oxygen eller en elektron. En amfolyt kan både afgive og optage proton og skal vurderes i den konkrete reaktion. En meget svag korresponderende base reagerer ikke nødvendigvis måleligt med vand; pH kræver koncentration og ligevægtsdata.'
   ],source:'Fagkontrol: OpenStax Chemistry 2e, afsnit 14.1, Brønsted-Lowry Acids and Bases. https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases'
  },
  {
   id:'empirisk-formel',title:'Find en empirisk formel ud fra massesammensætningen',
   keywords:['empirisk formel','sandsynlig formel','massesammensætning','atomforhold','masseprocent'],
   body:[
    'Trin 1: Omregn hvert grundstofs masse til stofmængde med n = m / M. Hvis sammensætningen står i masseprocent, kan du regne med 100 g prøve og bruge procenttallene som masser i gram.',
    'Trin 2: Divider hver stofmængde med den mindste. Hvis forholdene ikke ligger tæt på heltal, kan du gange alle med den samme lille faktor (fx 2 ved et forhold tæt på 1,5). Rund ikke 1,5 op til 2.',
    'Trin 3: Skriv det mindste rimelige heltalsforhold som atomindeks. Beregn masseprocent ud fra den foreslåede formel og sammenlign tilbage med de opgivne data.',
    'Begrænsninger: Måleusikkerhed kan give flere mulige forhold. Den empiriske formel viser ikke nødvendigvis molekylformlen, strukturen eller oxidationstallene.'
   ],source:'Fagkontrol: OpenStax Chemistry 2e, afsnit 3.2, empiriske og molekylære formler. https://openstax.org/books/chemistry-2e/pages/3-2-determining-empirical-and-molecular-formulas'
   },
   {
   id:'varme-reaktion',title:'Skeln mellem exoterme og endoterme processer',
   keywords:['exoterm','endoterm','temperaturændring','varme','kalorimetri','varmeudvikling','varmeoptagelse'],
   body:[
    'Trin 1: Skeln mellem processen (systemet) og opløsningen og beholderen, som optager eller afgiver varme. Beregn ΔT = T(slut) − T(start) for opløsningen.',
    'Trin 2: Hvis temperaturen stiger på grund af processen, er den exoterm: systemet afgiver varme. Hvis temperaturen falder på grund af processen, er den endoterm: systemet optager varme.',
    'Trin 3: I en enkel isoleret model er q(proces) ≈ −q(opløsning), hvor q(opløsning) = m × c × ΔT. Medtag beholderens varmeoptagelse, hvis dens varmekapacitet er kendt og relevant.',
    'Begrænsninger: Varmetab, forskellig starttemperatur, opvarmning udefra og fordampning kan også påvirke ΔT. En ændring tæt på måleusikkerheden giver ikke en sikker klassifikation.'
   ],source:'Fagkontrol: OpenStax Chemistry 2e, afsnit 5.2, kalorimetri. https://openstax.org/books/chemistry-2e/pages/5-2-calorimetry'
   },
   {
   id:'oploeselighedskurve',title:'Aflæs opløselighedskurve og beregn udkrystalliseret masse',
   keywords:['opløselighedskurve','opløselighedsdiagram','mætning','mættet','umættet','overmættet','afkøling','krystaller','krystallisation','temperatur'],
   body:[
    'Trin 1: Identificér stoffets kurve, temperaturen og begge aksers enheder. Kontrollér især om opløseligheden gælder gram stof pr. 100 g vand, pr. volumen vand eller pr. volumen opløsning; disse størrelser kan ikke udskiftes direkte.',
    'Trin 2: Aflæs opløseligheden S ved den relevante temperatur. For en akse i g stof pr. 100 g vand er maksimal opløst masse m_max = S·m_vand/100, når m_vand indsættes i gram. Brug vandmassen, ikke den samlede opløsningsmasse.',
    'Trin 3: Sammenlign den faktisk opløste masse med grænsen: under kurven er opløsningen umættet, på kurven mættet. En opløst koncentration over kurven beskriver en overmættet, metastabil tilstand uden ligevægt med fast stof; overskydende tilsat fast stof kan i stedet være uopløst bundfald.',
    'Trin 4: Ved afkøling af en oprindeligt mættet opløsning beregnes m_start og m_slut fra de to opløseligheder med samme vandmasse. Den mulige udkrystalliserede masse er m_start - m_slut, hvis forskellen er positiv. Var opløsningen oprindeligt umættet, bruges den faktisk opløste startmasse i stedet.',
    'Trin 5: Angiv enhed og realistisk aflæsningsusikkerhed. Kontrollér kurvens retning; nogle stoffer bliver mindre opløselige ved opvarmning. Interpolér kun forsigtigt mellem målte temperaturer og undgå ubegrundet ekstrapolation.',
    'Begrænsninger: Differensmetoden forudsætter ingen fordampning, ingen reaktion, tilstrækkelig tid til krystaldannelse og uændret vandmasse. Hvis krystallerne dannes som hydrat, fjernes også vand fra opløsningen, og både stof- og vandbalance skal løses. For gasser har også trykket betydning. Et tekstudtræk uden kurven giver ikke et sikkert aflæsningstal.'
   ],source:'Fagkontrol af mætning og temperaturafhængig opløselighed: OpenStax Chemistry 2e, afsnit 11.3, Solubility. https://openstax.org/books/chemistry-2e/pages/11-3-solubility'
  }
 ];
});
