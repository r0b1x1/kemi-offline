# Kemi Offline

Et dansk hjælpeværktøj til dine egne kemiopgaver. Slå grundstoffer og forbindelser op, afstem reaktionsskemaer og få kemiberegninger med mellemregninger. Windows-appen virker uden internet, konto eller server.

[Windows-download via Releases](https://github.com/r0b1x1/kemi-offline/releases) · [Brugervejledning](docs/BRUGERVEJLEDNING.md) · [Pensumdækning](docs/PENSUMDAEKNING.md) · [Versionshistorik](CHANGELOG.md)

![Kemi Offline med det periodiske system i mørk tilstand og jern valgt](docs/images/periodisk-system.png)

## Start på Windows

1. Hent `Kemi-Offline-1.15.0-Windows.zip` under [Releases](https://github.com/r0b1x1/kemi-offline/releases).
2. Højreklik og vælg **Udpak alle**. Åbn den udpakkede mappe `Kemi-Offline-1.15.0-win32-x64` og start `Kemi-Offline.exe`.
3. Behold hele mappen samlet. Du skal ikke flytte `.exe`-filen alene. Du behøver hverken installere Node.js eller være online for at køre appen.

Hvis du allerede har bygget appen i projektmappen, kan du fortsat åbne den med `Start Kemi Offline.cmd`. Fra kildekoden kan du også åbne `index.html` direkte med de lokale filer samlet. Det er kun desktop-appen, der håndhæver blokering af udgående netværksanmodninger.

## Fire værktøjer

| Fane | Hvad kan du gøre? |
|---|---|
| Periodisk system | Søg blandt 118 grundstoffer og sammenlign egenskaber med farveskalaer. |
| Forbindelser | Slå udvalgte danske stofnavne, formler og ioner op, fx `SO₄²⁻`. |
| Afstem reaktion | Find heltalskoefficienter og se atomtallene før og efter afstemning. |
| Beregninger | Se formler, enheder og mellemregninger, og kopiér resultatet til dine noter. |

**Nyt i 1.15.0:** Partikelantal, elektronskaller for udvalgte ioner og beregning med opgivet molarmasse. Under **Forbindelser** findes bl.a. spændingsrækken og metodehjælp til empiriske formler. Se [eksamensdækningen](docs/EKSAMENSDAEKNING.md) for værktøjsvalg og grænser. Vælg **Beregn → Kopiér mellemregning** for at få formel, regnetrin, kilde og resultat i dine noter. Appen gemmer ikke en beregningshistorik og indeholder ikke øvelser eller facit.

**Før eksamen:** Få skolen til at godkende programmet. Offlinefunktion er ikke i sig selv en tilladelse. Appen er ikke digitalt signeret og kan udløse en Windows-advarsel.

## Udvikling

Brug Node.js 22.12 eller nyere. Det kræver internet at hente udviklingsafhængigheder første gang.

```sh
npm ci
npm test
npm start
npm run package
npm run qa
```

`npm run package` opretter Windows x64-mappen under `release/`. Brug `node scripts/zip.cjs` på Windows til at oprette ZIP-filen og beregne dens SHA-256. `npm run qa` tester lokal Electron; sæt `KEMI_EXE` til den pakkede `.exe` for at teste Windows-udgaven. Den lokale QA skriver skærmbilleder og resultat til `qa-output/`.

Grundstofdata bygger på [Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON); se [kilder og forbehold](docs/BRUGERVEJLEDNING.md#kilder-og-forbehold). Kemi Offline er ikke en officiel Ptable-app.
