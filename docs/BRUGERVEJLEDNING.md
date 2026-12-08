# Brugervejledning

| Værktøj | Prøv selv | Hvad appen ikke afgør |
|---|---|---|
| Periodisk system | Søg efter `jern`, `Fe` eller `26`. Vælg en farveskala for fx elektronegativitet eller masse. | Tilstand ved en valgt temperatur er et skøn ved normalt tryk. Manglende værdier er ikke nul. |
| Forbindelser | Søg efter `kuldioxid`, `CO₂`, `jernchlorid` eller `SO₄²⁻`. | Et beregnet neutralt ionforhold viser ikke, at stoffet findes eller er stabilt. Opslaget er ikke en komplet stofdatabase. |
| Afstem reaktion | Indtast `H₂(g) + O₂(g) → H₂O(l)`. Sammenlign atomtallene før og efter afstemningen. | Ens atomtal viser ikke, at reaktionen finder sted. Ioniske skemaer og halvreaktioner understøttes ikke. |
| Beregninger | Vælg **Molarmasse**, skriv `H₂O`, og vælg **Beregn**. Brug **Kopiér mellemregning** til dine noter. | Appen vælger ikke antal betydende cifre eller beregner de enkelte ioners koncentrationer. |

## Beregnere

Ud over molarmasse kan du finde en ukendt i `m = n × M` eller `c = n / V`. Ved fortynding bruges `c₁ × V₁ = c₂ × V₂`. For `250 mL` færdig opløsning ved `0,1 mol/L` fra en stamopløsning på `0,5 mol/L` er svaret `50 mL` stamopløsning. `250 mL` er det færdige volumen, ikke mængden af vand, der skal tilsættes.

Appen kan også beregne stofmængdeforhold, begrænsende reaktant, procentudbytte, masseprocent og densitet. Brug et afstemt skema til beregninger med koefficienter. I talfelter giver `2,5 × 10⁻³` og `2,5e-3` samme værdi. I formler skelnes mellem store og små bogstaver: `Co` er cobalt, `CO` er carbonmonoxid.

## Før eksamen

Få skolen til at godkende netop denne app. At programmet virker offline er ikke i sig selv en tilladelse. Afprøv det med Wi-Fi slået fra efter en genstart, og kontrollér relevante konstanter mod kursets lærebog. Appen er ikke digitalt signeret; følg skolens procedure, hvis Windows viser en advarsel.

## Kilder og forbehold

- Mygind, Nielsen og Axelsen, *Basiskemi C*, 3. udg., Praxis, 2023: ioner og stofnavne (s. 31–39, 53–54 og 154–158), beregninger (PDF-s. 82–94, 104 samt 107–110). Appen bruger egne forklaringer og eksempler; lærebogens PDF følger ikke med.
- Det lokale grundstofdatasæt bygger på [Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON). Hver grundstofpost beholder sin kildeadresse som tekst; programmet henter den ikke. Nogle værdier for tunge grundstoffer er teoretiske. Gastætheder gælder 0 °C og 1 atm; fosforværdierne gælder hvidt fosfor. Helium kræver særlig trykbehandling, og carbon og arsen sublimerer ved atmosfærisk tryk.
- [Ptable Properties](https://ptable.com/#Properties) inspirerede egenskabsvisningen og blev brugt som kilde til viste atommasser. Kemi Offline er ikke en officiel Ptable-app.
- [OpenStax Chemistry 2e](https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions) er baggrund for opløselighed, tilskuerioner og neutralisation.
