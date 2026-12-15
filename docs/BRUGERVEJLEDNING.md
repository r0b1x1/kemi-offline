# Brugervejledning

| Værktøj | Prøv selv | Hvad appen ikke afgør |
|---|---|---|
| Periodisk system | Søg efter `jern`, `Fe` eller `26`. Vælg en farveskala for fx elektronegativitet eller masse. | Tilstand ved en valgt temperatur er et skøn ved normalt tryk. Manglende værdier er ikke nul. |
| Forbindelser | Søg efter `kuldioxid`, `CO₂`, `jernchlorid` eller `SO₄²⁻`. | Et beregnet neutralt ionforhold viser ikke, at stoffet findes eller er stabilt. Opslaget er ikke en komplet stofdatabase. |
| Afstem reaktion | Skriv et helt skema, fx `Ag^+ + Cl^- -> AgCl(s)`, eller vælg **Halvreaktion** i sur eller basisk opløsning. Sammenlign atomtal og nettoladning før og efter. | Afstemning viser ikke, om reaktionen finder sted. Produktforslag findes kun til udvalgte neutrale input. Appen omdanner ikke molekylskemaer til ionskemaer og fjerner ikke tilskuerioner. |
| Beregninger | Vælg **Molarmasse**, skriv `H₂O`, og vælg **Beregn**. Brug **Kopiér mellemregning** til dine noter. | Appen vælger ikke antal betydende cifre. Ionkoncentration beregnes kun med dit angivne ionforhold og antager fuldstændig dissociation. |

**Nye eksamensmetoder:** Søg på `isotopmasse`, `neutroner`, `masseprocent grundstof` eller `ionkoncentration` under **Beregninger → Find en regnemetode**. Brug hele isotope-massetallet A til partikeltal og de faktiske isotopmasser i u til vægtet atommasse. Under **Afstem reaktion** er der både hele redoxskemaer og halvreaktioner. Find hjælp til fx `elektronprikformel` og `opløselighedskurve` under **Forbindelser → Slå et kemiemne op**. Se `EKSAMENSDAEKNING.md` for en oversigt pr. delspørgsmål.

**Prøv 1.15.0:** Søg efter `Avogadro`, `opgivet molarmasse` eller `elektronskaller` i regnemetoderne. Vælg fx elektronskaller, skriv atomnummer 9 og ladning −1, og se skallerne `2 · 8`. Find den korte `spændingsrække` og metodekortene `empirisk formel` og `endoterm` i emneopslaget.

**Find en regnemetode (lokal testversion):** Åbn **Beregninger → Find en regnemetode**. Søg fx på `fortynde`, `mol pr liter` eller `Hvordan regner jeg stofmængden ud fra 2,50 g?`. I den nyeste testversion skelner `masse til mol` fra `mol til masse`. Tal fra søgningen udfyldes ikke automatisk. Du kan læse formlen før du vælger. Når du vælger en metode, flyttes fokus til det første beregningsfelt. Ryd søgningen for at se alle metoder. Opslaget matcher nøgleord; det vurderer ikke, hvilken formel din opgave kræver.

## Fra stofopslag til noter (lokal testversion)

1. Søg efter `kuldioxid` under **Forbindelser** og vælg **Brug CO₂ til molarmasse**. Vælg **Beregn** for at få `44,009 g/mol` og kopiere mellemregningen. Ved flere fund vælger du det konkrete stof. `Jernvitriol` overføres med krystalvand, og ved `saltsyre` beregnes molarmassen af HCl, ikke af opløsningen. Enkeltstående ioner kan ikke overføres som neutrale formler.
2. Du kan også vælge calcium og hydroxid i ionbyggeren, klikke **Sæt sammen** og overføre `Ca(OH)₂`. Knappen overfører formlen, ikke en bekræftelse på at stoffet kan fremstilles.
3. I **Afstem reaktion** kan du vælge **Kopiér reaktionsskema**. Hvis du kun angav reaktanter, følger appens forbehold med, så du stadig kan se i dine noter, hvad appen antog. Ændrer du indtastningen, skal du afstemme igen før kopiering.

**Halvreaktion:** Vælg det medium, opgaven angiver, og skriv fx `MnO4^- -> Mn^2+` for sur opløsning. Appen tilføjer vand, hydrogenioner eller hydroxid og elektroner, hvor det er nødvendigt. Har du allerede skrevet hjælpestofferne, så vælg **Helt skema / produktforslag** for at afstemme dit eget skema. Brug `Fe^3+` eller `Fe³⁺` frem for `Fe3+`, så ladning og atomindeks ikke forveksles.

Ved ligevægt kan du skrive `⇌` eller `<=>`, fx `N₂ + H₂ ⇌ NH₃`. Krystalvand tælles med, fx `FeSO₄·7H₂O → FeSO₄ + H₂O`. Brug formlerne fra din opgave: en formel, der ikke passer i ionbyggerens modeller, er ikke nødvendigvis forkert.

## Beregnere

Søg efter `ph`, `titrering`, `idealgasloven`, `ppm` eller `massekoncentration`. Til pH indtaster du en aktuel ionkoncentration, ikke den formelle koncentration af fx en svag syre. Ved titrering bruger du begge koefficienter fra det afstemte skema og volumen ved ækvivalenspunktet. Til idealgasloven bruges kPa, L og K; temperatur i °C omregnes ved at lægge 273,15 til. Massebaseret ppm betyder mg pr. kg, ikke mg pr. L.

Under **Forbindelser → Slå et kemiemne op** kan du fx søge på `polaritet`, `carbonhydrid` eller `oxidationstal`. Se [pensumdækningen](PENSUMDAEKNING.md) for værktøjer og begrænsninger pr. kapitel.

Ud over molarmasse kan du finde en ukendt i `m = n × M` eller `c = n / V`. Ved fortynding bruges `c₁ × V₁ = c₂ × V₂`. For `250 mL` færdig opløsning ved `0,1 mol/L` fra en stamopløsning på `0,5 mol/L` er svaret `50 mL` stamopløsning. `250 mL` er det færdige volumen, ikke mængden af vand, der skal tilsættes.

Appen kan også beregne stofmængdeforhold, begrænsende reaktant, procentudbytte, masseprocent og densitet. Brug et afstemt skema til beregninger med koefficienter. I talfelter giver `2,5 × 10⁻³` og `2,5e-3` samme værdi. I formler skelnes mellem store og små bogstaver: `Co` er cobalt, `CO` er carbonmonoxid.

## Før eksamen

Få skolen til at godkende netop denne app. At programmet virker offline er ikke i sig selv en tilladelse. Afprøv det med Wi-Fi slået fra efter en genstart, og kontrollér relevante konstanter mod kursets lærebog. Appen er ikke digitalt signeret; følg skolens procedure, hvis Windows viser en advarsel.

## Kilder og forbehold

- Mygind, Nielsen og Axelsen, *Basiskemi C*, 3. udg., Praxis, 2023: ioner og stofnavne (s. 31–39, 53–54 og 154–158), beregninger (PDF-s. 82–94, 104 samt 107–110). Appen bruger egne forklaringer og eksempler; lærebogens PDF følger ikke med.
- Det lokale grundstofdatasæt bygger på [Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON). Hver grundstofpost beholder sin kildeadresse som tekst; programmet henter den ikke. Nogle værdier for tunge grundstoffer er teoretiske. Gastætheder gælder 0 °C og 1 atm; fosforværdierne gælder hvidt fosfor. Helium kræver særlig trykbehandling, og carbon og arsen sublimerer ved atmosfærisk tryk.
- [Ptable Properties](https://ptable.com/#Properties) inspirerede egenskabsvisningen og blev brugt som kilde til viste atommasser. Kemi Offline er ikke en officiel Ptable-app.
- [OpenStax Chemistry 2e](https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions) er baggrund for opløselighed, tilskuerioner og neutralisation.
