'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {version} = require('../package.json');
const runtimeFiles = new Set([
  'package.json', 'main.cjs', 'index.html', 'styles.css', 'interface.css', 'theme.js',
  'app.js', 'core.cjs', 'compounds.cjs', 'reactions.cjs', 'tools-ui.js',
  'calculations.cjs', 'calculations-ui.js', 'method-search.cjs', 'clipboard-ui.js', 'notation-ui.js', 'data',
  'data/elements.js', 'data/compound-reference.js', 'data/provenance.json', 'data/study-reference.js', 'data/exam-reference.js', 'topic-ui.js'
]);
(async () => {
  const { packager } = await import('@electron/packager');
  const folders = await packager({
    dir: '.', name: `Kemi-Offline-${version}`, platform: 'win32', arch: 'x64',
    out: 'release', overwrite: true, prune: true, asar: true,
    ignore: file => Boolean(file) && !runtimeFiles.has(file.replace(/^[\\/]/, '').replaceAll('\\', '/')),
    executableName: 'Kemi-Offline',
    appCopyright: 'Independent offline chemistry reference. Data attribution: see README.md.'
  });
  for (const folder of folders) {
    fs.copyFileSync('docs/BRUGERVEJLEDNING.md', path.join(folder, 'LAES-MIG.md'));
    fs.copyFileSync('docs/PENSUMDAEKNING.md', path.join(folder, 'PENSUMDAEKNING.md'));
    fs.copyFileSync('docs/EKSAMENSDAEKNING.md', path.join(folder, 'EKSAMENSDAEKNING.md'));
    fs.copyFileSync('CHANGELOG.md', path.join(folder, 'CHANGELOG.md'));
    if (!fs.existsSync(path.join(folder, 'Kemi-Offline.exe'))) throw new Error('Packaged executable missing');
  }
  console.log('Verified packaged executable:', folders);
})().catch(error => { console.error(error); process.exitCode = 1; });
