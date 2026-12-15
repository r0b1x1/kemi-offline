# Eksamensdækning · Kemi Offline 1.15.0

Grundlag: alle 16 PDF-filer i `Kemi eksame opgaver`, i alt 60 sider og 320 bogstavmærkede delspørgsmål. Tabellen er et navigationskort, ikke et facit eller en påstand om 320 separate gennemførte UI-tests. Hver gruppe svarer til et opgavenummer, og ruterne står i a, b, c … rækkefølge. Skråstreg betyder, at delspørgsmålet kombinerer flere metoder. PDF-filerne følger ikke med programmet.

**Filnavne og ekstra afstemning:** `2024 december.pdf` er januar 2024 ifølge forsiden. `December 2024 (1).pdf` er december 2024. August 2024, opgave 4 har desuden en unummereret forbrændingsafstemning (rute R). August 2025, opgave 5 bruger `i)` og `ii)` til at nummerere to opløsninger; de er ikke delspørgsmål.

## Tilføjet i 1.15.0

| Behov | Rute og grænse |
|---|---|
| Elektronfordeling og sammenligning med ædelgas | **Beregninger → Atom eller ion: Elektronskaller og elektronkonfiguration** (P). Kun neutrale atomer og udvalgte enatomige ioner. Ved en isotop bruges massetallet separat under protoner/neutroner/elektroner (I). |
| Antal partikler og opgivet molarmasse | Find `Avogadro` eller `opgivet molarmasse` i regnemetodesøgningen (M). Ved opgivet volumen og densitet beregnes først masse, så stofmængde, dernæst antal. |
| Sandsynlig formel ud fra massesammensætning | Søg efter `empirisk formel` i emneopslaget (W/N). Regn mængder med den opgivne molarmasse, og vælg derefter selv et rimeligt heltalsforhold. |
| Temperatur stiger eller falder | Søg efter `exoterm` eller `endoterm` i emneopslaget (Q). Metodehjælp; appen kan ikke afgøre, om forsøget var tilstrækkeligt isoleret. |
| Spændingsrække og enkelte manglende ioner | Spændingsrækkens almindelige metalpar er tilgængelige offline (E). Nikkel(II), hydrogenphosphat og thiosulfat er tilføjet ionopslaget (N). |

## Det manglede i 1.13.0

| Hul | Tilføjelse eller afgrænsning |
|---|---|
| Hele redoxskemaer med implicit H₂O/H⁺/OH⁻ | Nye indstillinger i **Afstem reaktion** til sur, basisk og neutral start. Bevarer atomtal og ladning. Oxidationstal forklares i emneopslaget og skal stadig bestemmes separat. |
| Massevægtede isotoper, partikeltal, sammensætning og ioner | Supplerende beregnere under **Beregninger**. Beregning af enkelt ionkoncentration forudsætter fuldstændig opløsning og den opgivne støkiometri; den løser ikke syre-base-ligevægte. |
| Idealgasopgaver i bar og °C | Indtast direkte i de givne enheder; mellemregninger viser omregning til kPa og K. |
| Masse pr. m³ luft | Ny beregner i mg/m³ med valgfri sammenligning; kun en model med jævn fordeling, ikke en sikkerhedsvurdering. |
| Grafer, tegninger, navngivning og kemiske begrundelser | Praktiske metodeopslag under **Forbindelser → Slå et kemiemne op**. Brugeren aflæser originalfiguren, tegner strukturen og argumenterer selv. Appen er ikke en PDF-læser eller universel struktur-/produktgenerator. |

## Ruter

**P** periodisk system/elektronstruktur · **I** isotoper og partikeltal · **N** uorganiske navne/formler (opslag, ionbygger eller metode) · **L** Lewis/binding/polaritet · **O** organisk struktur, navn eller reaktionstype · **S** opløselighed/fældning/tilstandsform · **E** spændingsrække/reaktionsmulighed · **R** afstemning (herunder helt redoxskema hvor relevant) · **X** oxidationstal · **M** molarmasse, stofmængde, masse, densitet og støkiometri · **W** masseandel, krystalvand, sammensætning eller koncentration/densitet · **G** idealgas · **C** koncentration, ionkoncentration eller fortynding · **H** syre-base og pH · **T** titrering · **F** aflæsning af egen kurve · **K** fareetiket · **A** massekoncentration i luft · **Q** temperaturændring og exoterm/endoterm proces.

| Fil | Opgave 1 | Opgave 2 | Opgave 3 | Opgave 4 | Opgave 5 | Opgave 6 | Opgave 7 |
|---|---|---|---|---|---|---|---|
| 2022 august.pdf | I, P/L, I, N/S | N, S/R, E/R | N, M, M/G, C, R/X | O, O/R, A/M | N/W, M/C, C/H, H/R, T | | |
| 2022 januar.pdf | I, N/L, N, S/R, L, W | S, M/C, M/G, H | M/C, E/R, R/X | H/R, F, T/M, H | O, O/R, M | | |
| 2022 juni.pdf | N, L, L, I, P | S/R, C | M, M/G, C | R/X, E/R | H, C, F, T/C | O, O/R, M/R, O/R | |
| 2023 august.pdf | P, I/P, N, S/R, L | N, W, M/C, R/X | M/C, M, C, E/R | O, O/R, M/G | H, L, H/R, C/H | | |
| 2023 december.pdf | I/P, I/P, N, L, R/X | N, L, S/F/M, S/F/M, S/F/G, S/F/W | H, M/C, H/S/X, M, H/R | O, O/R, O/R, M | | | |
| 2023 juni.pdf | I, P, I, N | L, W, S/R, E/R | M/C, M/G, M, R/X | W/C, C, H, T, C | O, R, O/R | | |
| 2024 august.pdf | N, I/P, I, L, N/L/S | C, H, H/R, E/R, C | W, M/C, S/R, M/C, M/C, R/X | O/L, O, O, M/G | | |
| 2024 december.pdf | P, I, P, I | N, E/R, S/R | H, H/R, T, C | O, O/R, M, M/G, R/X | M/C, L, M, F/S | | |
| 2024 juni.pdf | N, L, N, W | H/R, T, H, C | M/C, M/G, H, X, R/X | I/P, P | O, O/R, O/R, M/I, L | | |
| 2025 januar.pdf | P, I, L, I, N/S | N, L, W | S, K, M, G, M | T, H, C | O, O/R, O/R, X | | |
| August 2025.pdf | P, N, W, I/P, I, W/N | N/S, S/R, C, E/R | L, M, R/X | O, O/R, O | C/H, H/R, M/C, H | | |
| December 2022.pdf | N, I, I, L, S/N, N/W | E/R, R/X | N/L, M, M/G, M/C, H | W/C, C, K, H/R, T | O, O/R | | |
| December 2024 (1).pdf | P, I/P, L, L, M/C | N, M/C, G, H, E/R, R/X | W, S/R, M/C, Q, H/R | O, O/R, T, M/O | | | |
| Januar 2023.pdf | N, N, L, I/P | H, T, C | H/S/X/O, E/R, M/I, R/X | O, O/R, O | M/C, C, S/R, M | L, G/M | |
| Januar 2026.pdf | N, L, S/R, L | I/P, I/M, N/W | G/R, M | H, H/R, N/M, W/C | O, O/R/M, O/R | R/X, E/R, M/C, C | |
| Juni 2026.pdf | P, N/L | T, H, W/C | N, L, S/L, R/X, H/R | I, M/G, M/C, N/S/R | E/R | M, M/A | O, O/R, O/R |

**Manuel del:** Når en opgave har en figur, skal den originale figur bruges. For tegneopgaver er det faglige output en tegning, ikke blot en sumformel. Når en opgave spørger *hvorfor*, skal begrundelsen komme før afstemningen; et afstemt skema beviser ikke, at en reaktion forløber. Ved beregninger i flere trin kan resultatet fra én beregner bruges som input til den næste; hold rede på enheder, støkiometriske forhold og betydende cifre.

**Værktøj kontra metode:** Opslag viser fremgangsmåden for Lewis-strukturer, organisk navngivning og begrundelser for reaktionsmulighed eller opløselighed; de genererer og retter ikke tegninger eller afgør alle reaktionsprodukter. Kurver og piktogrammer skal læses på originalen. Beregnerne og de navngivne arbejdsgange verificeres med separate, generiske testdata, ikke med indbyggede eksamensfacit.
