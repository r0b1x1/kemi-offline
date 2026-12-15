'use strict';
const { _electron: electron } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
(async () => {
  const executablePath = process.env.KEMI_EXE || require('electron');
  const env = { ...process.env, KEMI_QA: '1' };
  delete env.ELECTRON_RUN_AS_NODE;
  fs.mkdirSync('qa-output', {recursive:true});
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'kemi-qa-'));
  const launch = () => electron.launch({ executablePath,
    args: [...(process.env.KEMI_EXE ? [] : ['.']), `--user-data-dir=${profile}`], env
  });
  let app = await launch();
  const findings = { target: executablePath, errors: [], externalRequests: [], checks: [] };
  try {
    const page = await app.firstWindow();
    page.on('pageerror', error => findings.errors.push(error.message));
    page.on('request', request => { if (/^(https?|wss?):/.test(request.url())) findings.externalRequests.push(request.url()); });
    await page.waitForLoadState('load');
    await page.context().setOffline(true);
    await page.reload();
    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
    const root = page.locator('html');
    const toggle = page.getByRole('button', {name:'Mørk tilstand', exact:true});
    await toggle.waitFor({timeout:3000});
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark', null, {timeout:3000});
    assert.equal(await root.getAttribute('data-theme'), 'dark');
    assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
    const dark = await page.locator('.table-card').first().evaluate(el => getComputedStyle(el).backgroundColor);
    await toggle.focus();
    await page.keyboard.press('Space');
    assert.equal(await root.getAttribute('data-theme'), 'light');
    await page.reload();
    assert.equal(await root.getAttribute('data-theme'), 'light');
    assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
    assert.notEqual(await page.locator('.table-card').first().evaluate(el => getComputedStyle(el).backgroundColor), dark);
    await page.emulateMedia({ reducedMotion:'no-preference' });
    await page.getByRole('button',{name:'Beregninger',exact:true}).click();
    assert.notEqual(await page.locator('#calc-panel').evaluate(el => getComputedStyle(el).animationName), 'none');
    await page.emulateMedia({ reducedMotion:'reduce' });
    assert.equal(await page.locator('#calc-panel').evaluate(el => getComputedStyle(el).animationName), 'none');
    await page.getByRole('button',{name:'Periodisk system',exact:true}).click();
    await toggle.click();
    await page.emulateMedia({ colorScheme:'light' });
    await page.reload();
    assert.equal(await root.getAttribute('data-theme'), 'dark');
    assert.equal(await page.locator('.table-card').first().evaluate(el => getComputedStyle(el).backgroundColor), dark);
    findings.checks.push('System theme by default; keyboard theme switch; saved preference overrides system across reloads; tab animation honors reduced motion');
    await page.waitForTimeout(600);
    findings.body = (await page.locator('body').innerText()).slice(0, 3000);
    findings.structure = await page.evaluate(() => ({
      buttons: Array.from(document.querySelectorAll('button')).map(b => ({ text:b.innerText, label:b.getAttribute('aria-label'), data:{...b.dataset} })),
      inputs: Array.from(document.querySelectorAll('input,select')).map(b => ({ tag:b.tagName, id:b.id, type:b.type, options:b.options ? Array.from(b.options).map(o=>({value:o.value,text:o.text})) : undefined }))
    }));
    assert.ok(findings.body.length > 200, 'Offline page is populated');
    assert.deepEqual(await page.locator('.tool-nav button').allTextContents(), ['Periodisk system','Forbindelser','Afstem reaktion','Beregninger']);
    assert.equal(await page.locator('[id^="exercise-"], script[src^="exercises"]').count(),0);
    findings.checks.push('Only the four chemistry tools are present; no built-in exercise controls or modules are loaded');
    findings.checks.push('Local file loads and reloads with browser context offline');
    // Re-enable networking in the test context so rejection proves the app guard,
    // not merely Chromium's simulated offline state.
    await page.context().setOffline(false);
    const blocked = await app.evaluate(async ({session}) => {
      try { await session.defaultSession.fetch('https://example.com/kemi-offline-network-test'); return false; }
      catch { return true; }
    });
    assert.equal(blocked, true, 'Desktop session blocks external HTTPS');
    findings.checks.push('Desktop session denies external HTTPS probe with test context online');
    await page.context().setOffline(true);
    assert.equal(await page.locator('.element').count(),118);
    for (const q of ['jern','iron','Fe','26']) {
      await page.locator('#search').fill(q);
      assert.ok(await page.locator('.element[data-number="26"]').evaluate(b=>!b.classList.contains('dim')));
    }
    await page.locator('#search').fill('zzzz<script>');
    assert.equal(await page.locator('#empty').isVisible(),true);
    await page.locator('#reset').click();
    await page.locator('.element[data-number="80"]').click();
    assert.match(await page.locator('#details').innerText(),/Kviksølv[\s\S]*Flydende/);
    await page.locator('#unit').selectOption('K');
    assert.equal(await page.locator('#temperature').inputValue(),'293.15');
    await page.locator('#unit').selectOption('C');
    assert.equal(await page.locator('#temperature').inputValue(),'20');
    for(const key of ['mass','electronegativity','melt','boil','density','ionization','affinity','radius','heat']) {
      await page.locator('#property').selectOption(key);
      assert.match(await page.locator('#scale').innerText(),/lineær skala/);
      assert.ok(!(await page.locator('#scale').innerText()).includes('NaN'));
    }
    await page.locator('#reset').click();
    await page.locator('[data-category="noble gas"]').click();
    // Source marks Og's category as unknown/predicted, not a confirmed noble gas.
    assert.equal(await page.locator('.element:not(.dim)').count(),6);
    await page.locator('[data-category="noble gas"]').click();
    assert.equal(await page.locator('.element:not(.dim)').count(),118);
    await page.locator('.element[data-number="2"]').click();
    await page.locator('#property').selectOption('electronegativity');
    assert.equal(await page.locator('.element[data-number="2"] .element-value').innerText(),'—');
    await page.locator('#temperature').fill('-300');
    assert.match(await page.locator('#details .phase').innerText(),/Ugyldig/);
    await page.locator('#reset').click();
    for(let n=1;n<=118;n++) {
      await page.locator(`.element[data-number="${n}"]`).focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('.element[aria-pressed="true"]').getAttribute('data-number'),String(n));
    }
    await page.locator('#reset').click();
    findings.checks.push('118 cells and keyboard selection of every element; Danish/English/symbol/number search; no-result state; reset; nine property scales; noble-gas filter; C/K conversion; missing values; invalid temperature');
    await page.getByRole('button',{name:'Forbindelser',exact:true}).click();
    assert.equal(await page.locator('#properties-panel').isVisible(),false);
    const formula=page.locator('#formula-input'), fr=page.locator('#formula-result');
    await formula.fill('kuldioxid'); await formula.press('Enter');
    await fr.getByRole('button',{name:'Brug CO₂ til molarmasse',exact:true}).focus({timeout:3000});
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('#calc-mode').inputValue(),'molar-mass');
    assert.equal(await page.locator('#calc-formula').inputValue(),'CO₂');
    assert.equal(await page.locator('#calc-formula').evaluate(el=>el===document.activeElement),true);
    assert.equal(await page.locator('#calc-result').innerText(),'');
    await page.locator('#calc-formula').press('Enter');
    assert.match(await page.locator('#calc-result').innerText(),/44,009 g\/mol/);
    await page.getByRole('button',{name:'Forbindelser',exact:true}).click();
    for (const q of ['NH₄⁺','CaCl','strontiumphosphat']) {
      await formula.fill(q); await formula.press('Enter');
      assert.equal(await fr.getByRole('button',{name:/til molarmasse/}).count(),0,q);
    }
    await formula.fill('Fe³⁺'); await formula.press('Enter');
    assert.match(await fr.innerText(),/kan ikke overføres som en neutral formel/);
    for (const [q,label,why] of [['saltsyre','HCl(aq)',/ikke hele opløsningen/],['jernvitriol','FeSO₄·7H₂O',/Medregn 7 × H₂O/]]) {
      await formula.fill(q); await formula.press('Enter');
      await fr.getByRole('button',{name:`Brug ${label} til molarmasse`,exact:true}).click({timeout:3000});
      assert.equal(await page.locator('#calc-formula').inputValue(),label);
      await page.locator('#calc-formula').press('Enter');
      assert.match(await page.locator('#calc-result').innerText(),why);
      await page.getByRole('button',{name:'Forbindelser',exact:true}).click();
    }
    await formula.fill('jernchlorid'); await formula.press('Enter');
    assert.deepEqual(await fr.getByRole('button',{name:/til molarmasse/}).allTextContents(),['Brug FeCl₂ til molarmasse','Brug FeCl₃ til molarmasse']);
    await formula.fill('jernchlorid?');
    assert.equal(await fr.innerText(),'','Editing the lookup clears results before submission');
    findings.checks.push('Lookup transfers the exact chosen formula including crystal water and state; not ions or inferred corrections');
    await formula.fill('CaCl'); await formula.press('Enter');
    assert.match(await fr.innerText(),/CaCl₂ · calciumchlorid[\s\S]*1 × Ca²⁺[\s\S]*2 × Cl⁻[\s\S]*1 × \(\+2\) \+ 2 × \(−1\) = 0/);
    await formula.fill('Fe3O4'); await formula.press('Enter');
    assert.match(await fr.innerText(),/Det betyder ikke nødvendigvis, at formlen er forkert/);
    await formula.fill('CaCl'); await formula.press('Enter');
    await page.screenshot({path:'qa-output/compounds-offline.png',fullPage:true});
    await page.getByRole('button',{name:'FeCl',exact:true}).click();
    assert.match(await fr.innerText(),/FeCl₂[\s\S]*FeCl₃/);
    for (const [input,expected] of [['',/Skriv en formel/],['Xx2',/Ukendt grundstofsymbol/],['NaClO2',/Intet sikkert navn/],['CO₂',/carbondioxid/]]) {
      await formula.fill(input);await formula.press('Enter');assert.match(await fr.innerText(),expected);
      assert.doesNotMatch(await fr.innerText(),/FeCl₃/);
    }
    for (const [input,expected] of [
      ['kuldioxid',/CO₂ · carbondioxid/],['eddikesyre',/CH₃COOH · ethansyre/],
      ['jern(3+)chlorid',/FeCl₃ · jern\(III\)chlorid[\s\S]*3 × Cl⁻/],
      ['jernchlorid',/Flere opslag[\s\S]*FeCl₂[\s\S]*FeCl₃/],
      ['SO4^2-',/SO₄²⁻ · sulfat[\s\S]*ladning −2/],['NH4+',/NH₄⁺ · ammonium[\s\S]*ladning \+1/],
      ['26',/Fe · Jern[\s\S]*atomnummer 26/],['Co',/Co · Cobalt/],['CO',/CO · carbonmonoxid/],
      ['jernvitriol',/FeSO₄·7H₂O[\s\S]*7 × H₂O/],['saltsyre',/HCl\(aq\)[\s\S]*vandig opløsning/],
      ['strontiumphosphat',/Beregnet ionforhold/],['NH4-',/Intet match/]
    ]){
      await formula.fill(input);await formula.press('Enter');assert.match(await fr.innerText(),expected);
    }
    await page.setViewportSize({width:420,height:900});
    await page.getByRole('button',{name:'SO₄²⁻',exact:true}).click();
    assert.match(await fr.innerText(),/SO₄²⁻ · sulfat/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
    await page.screenshot({path:'qa-output/lookup-1.8-offline.png',fullPage:true});
    findings.checks.push('Lookup works offline for systematic and common names, case-sensitive formulas, atom numbers, Unicode/ASCII charges, ambiguous salts, hydrates and unknown ions');
    await page.locator('#anion').selectOption('OH');
    await page.getByRole('button',{name:'Sæt sammen'}).click();
    assert.match(await page.locator('#ion-result').innerText(),/Ca\(OH\)₂ · calciumhydroxid[\s\S]*Ca \(Calcium\): 1 · O \(.+\): 2 · H \(.+\): 2/i);
    await page.locator('#ion-result').getByRole('button',{name:'Brug Ca(OH)₂ til molarmasse',exact:true}).click({timeout:3000});
    assert.equal(await page.locator('#calc-formula').inputValue(),'Ca(OH)₂');
    assert.equal(await page.locator('#calc-result').innerText(),'');
    await page.locator('#calc-formula').press('Enter');
    assert.match(await page.locator('#calc-result').innerText(),/74,092 g\/mol/);
    await page.getByRole('button',{name:'Forbindelser',exact:true}).click();
    await page.locator('#anion').selectOption('Cl');
    assert.equal(await page.locator('#ion-result').innerText(),'','Changing an ion clears the previous ratio');
    await page.locator('#anion').selectOption('OH');
    await page.getByRole('button',{name:'Sæt sammen'}).click();
    findings.checks.push('Explicit ion-builder selection transfers the complete neutral formula including parentheses');
    await page.setViewportSize({width:700,height:900});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
    await page.screenshot({path:'qa-output/compounds-narrow.png',fullPage:true});
    await page.getByRole('button',{name:'Afstem reaktion',exact:true}).click();
    const ri=page.locator('#reaction-input'),rr=page.locator('#reaction-result');
    await page.setViewportSize({width:420,height:900});
    await page.getByRole('button',{name:'Helt skema',exact:true}).click();
    assert.match(await rr.innerText(),/2 H₂ \+ O₂ → 2 H₂O/);
    await ri.fill('N2 + H2 <=> NH3'); await ri.press('Enter');
    assert.match(await rr.innerText(),/N₂ \+ 3 H₂ ⇌ 2 NH₃/);
    await ri.fill('FeSO4·7H2O -> FeSO4 + H2O'); await ri.press('Enter');
    assert.match(await rr.innerText(),/FeSO₄·7H₂O → FeSO₄ \+ 7 H₂O/);
    assert.match(await rr.innerText(),/Afstemning siger ikke i sig selv, om reaktionen finder sted/);
    await ri.fill('H₂ + O₂ →'); await ri.press('Enter');
    assert.match(await rr.innerText(),/Skriv produkterne efter pilen/);
    await page.getByRole('button',{name:'Ionisk skema',exact:true}).click();
    assert.match(await rr.innerText(),/Ag⁺ \+ Cl⁻ → AgCl\(s\)/);
    const netCharge=rr.getByRole('row').filter({has:page.getByRole('rowheader',{name:'Nettoladning',exact:true})});
    assert.deepEqual(await netCharge.getByRole('cell').allTextContents(),['0','0','0','0']);
    await ri.fill('Fe3+ + Cl- -> FeCl3'); await ri.press('Enter');
    assert.match(await rr.innerText(),/Tvetydig ionladning: skriv Fe\^3\+/);
    await page.getByRole('button',{name:'Sur halvreaktion',exact:true}).click();
    const reactionMode=page.locator('#reaction-mode');
    assert.equal(await reactionMode.inputValue(),'acid');
    assert.equal(await page.locator('#reaction-help').isVisible(),false,'Half-reaction mode must not show the product-suggestion instruction');
    assert.equal(await page.locator('#reaction-suggestion-note').isVisible(),false);
    assert.match(await page.locator('#reaction-mode-help').innerText(),/H⁺/);
    assert.match(await rr.innerText(),/MnO₄⁻ \+ 8 H⁺ \+ 5 e⁻ → Mn²⁺ \+ 4 H₂O/);
    assert.deepEqual(await netCharge.getByRole('cell').allTextContents(),['-1','2','2','2']);
    await reactionMode.focus(); await reactionMode.press('ArrowDown');
    assert.equal(await reactionMode.inputValue(),'base');
    assert.equal(await rr.innerText(),'');
    await page.getByRole('button',{name:'Basisk halvreaktion',exact:true}).click();
    assert.match(await rr.innerText(),/MnO₄⁻ \+ 2 H₂O \+ 3 e⁻ → MnO₂ \+ 4 OH⁻[\s\S]*Reduktion: optager 3 e⁻/);
    await page.screenshot({path:'qa-output/half-reaction-narrow.png',fullPage:true});
    await page.getByRole('button',{name:'Helt skema',exact:true}).click();
    assert.equal(await reactionMode.inputValue(),'manual');
    assert.equal(await page.locator('#reaction-help').isVisible(),true);
    await page.setViewportSize({width:360,height:850});
    await page.getByRole('button',{name:'Basisk halvreaktion',exact:true}).click();
    const equation=rr.getByRole('heading',{level:3});
    const equationColor=()=>equation.evaluate(el=>getComputedStyle(el).backgroundColor);
    const originalBackground=await equationColor();
    const originalInput=await ri.inputValue();
    await toggle.click();
    assert.notEqual(await equationColor(),originalBackground);
    assert.equal(await ri.inputValue(),originalInput);
    assert.equal(await reactionMode.inputValue(),'base');
    assert.match(await equation.innerText(),/3 e⁻/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
    await page.screenshot({path:'qa-output/half-reaction-light-narrow.png',fullPage:true});
    await page.setViewportSize({width:1180,height:950});
    await page.screenshot({path:'qa-output/half-reaction-light-desktop.png',fullPage:true});
    await page.setViewportSize({width:360,height:850});
    await toggle.click();
    findings.checks.push('Mode-specific help and balanced equation at 360 px; switching theme preserves input, mode, and result');
    await page.getByRole('button',{name:'Helt skema',exact:true}).click();
    findings.checks.push('Ionic and half-reaction examples, charge totals, ambiguous charge feedback, and keyboard mode switch in a narrow viewport');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
    await page.setViewportSize({width:700,height:900});
    findings.checks.push('Complete reaction example, keyboard entry of equilibrium and helpful missing-products feedback fit a narrow viewport');
    await ri.fill('CaCl + HNO'); await ri.press('Enter');
    assert.match(await rr.innerText(),/CaCl → CaCl₂ · HNO → HNO₃[\s\S]*Ingen nettoreaktion i vand[\s\S]*Formelt skema[\s\S]*CaCl₂ \+ 2 HNO₃ → Ca\(NO₃\)₂ \+ 2 HCl/);
    assert.match(await rr.innerText(),/udkastet bruger de viste formelantagelser/i);
    assert.deepEqual(await rr.getByRole('row').filter({has:page.getByRole('rowheader',{name:'O',exact:true})}).getByRole('cell').allTextContents(),['3','6','6','6']);
    await page.screenshot({path:'qa-output/reactants-only-offline.png',fullPage:true});
    await page.getByRole('button',{name:'Vand',exact:true}).click();
    assert.match(await rr.innerText(),/2 H₂ \+ O₂ → 2 H₂O/);
    await ri.fill('FeCl + NaCl'); await ri.press('Enter');
    assert.match(await rr.innerText(),/Intet sikkert produktforslag/);
    assert.equal(await rr.locator('h3').count(),0);
    findings.checks.push('Reactants-only: shorthand assumptions, no net reaction in water, formal equation, example button, and unknown pair clears the previous result');
    await ri.fill('Ca(OH)2 + HCl -> CaCl2 + H2O'); await ri.press('Enter');
    assert.match(await rr.innerText(),/Ca\(OH\)₂ \+ 2 HCl → CaCl₂ \+ 2 H₂O/);
    const hRow=rr.getByRole('row').filter({has:page.getByRole('rowheader',{name:'H',exact:true})});
    assert.deepEqual(await hRow.getByRole('cell').allTextContents(),['3','2','4','4']);
    assert.equal(await hRow.locator('.atom-mismatch').count(),2);
    const copyEquation=rr.getByRole('button',{name:'Kopiér reaktionsskema',exact:true});
    const readEquation=async()=>{
      await copyEquation.focus({timeout:3000});
      await page.keyboard.press('Enter');
      await page.waitForFunction(()=>document.querySelector('#reaction-result [role="status"]')?.textContent==='Reaktionsskema kopieret.',null,{timeout:3000});
      return app.evaluate(({clipboard})=>clipboard.readText());
    };
    const manualCopy=await readEquation();
    assert.match(manualCopy,/^Afstemt reaktionsskema\r?\nCa\(OH\)₂ \+ 2 HCl → CaCl₂ \+ 2 H₂O/);
    assert.doesNotMatch(manualCopy,/Produktforslag|Appen antager/);
    await page.setViewportSize({width:420,height:900});
    assert.equal(await rr.locator('table').evaluate(t=>t.getBoundingClientRect().right<=innerWidth),true);
    await page.setViewportSize({width:700,height:900});
    findings.checks.push('Atom check compares both sides before and after, marks mismatches, and fits the narrow viewport');
    await page.screenshot({path:'qa-output/reactions-offline.png',fullPage:true});
    await ri.fill('H2 + O2'); await ri.press('Enter');
    assert.match(await readEquation(),/Produktforslag[\s\S]*2 H₂ \+ O₂ → 2 H₂O[\s\S]*ikke.*om reaktionen/i);
    await ri.fill('CaCl + HNO'); await ri.press('Enter');
    assert.match(await readEquation(),/Formelt skema[\s\S]*CaCl₂ \+ 2 HNO₃ → Ca\(NO₃\)₂ \+ 2 HCl[\s\S]*CaCl → CaCl₂ · HNO → HNO₃[\s\S]*Ingen nettoreaktion i vand/);
    findings.checks.push('Keyboard copies balanced equations with product assumptions and no-net-reaction warnings intact');
    await ri.fill('H2 + O2 -> H2O + H2O2');await ri.press('Enter');
    assert.match(await rr.innerText(),/ikke én entydig/);
    assert.equal(await copyEquation.count(),0);
    await ri.fill('H2 + O2 -> H2O'); await ri.press('Enter');
    await ri.press('Backspace');
    assert.equal(await rr.innerText(),'','Editing a reaction clears its result and copy action');
    findings.checks.push('Lookup, ion ratio and reaction results are invalidated immediately when inputs change');
    await ri.fill('Fe^3+ + e^- -> Fe^2+');await ri.press('Enter');
    assert.match(await rr.innerText(),/Fe³⁺ \+ e⁻ → Fe²⁺/);
    assert.deepEqual(await netCharge.getByRole('cell').allTextContents(),['2','2','2','2']);
    assert.match(await readEquation(),/Fe³⁺ \+ e⁻ → Fe²⁺/);
    await ri.fill('Fe^3+ -> Fe^2+');await ri.press('Enter');
    assert.match(await rr.innerText(),/atomer og ladning/);
    assert.equal(await copyEquation.count(),0);
    findings.checks.push('Explicit electron half-reaction balances and copies, while the same equation without electrons is rejected');
    await reactionMode.selectOption('redox-acid');
    await ri.fill('MnO4^- + Fe^2+ -> Mn^2+ + Fe^3+');
    await ri.press('Enter');
    const wholeRedox = await rr.getByRole('heading', {level:3}).innerText({timeout:3000});
    assert.match(wholeRedox,/5 Fe²⁺/);
    assert.match(wholeRedox,/8 H⁺/);
    assert.match(wholeRedox,/4 H₂O/);
    assert.doesNotMatch(wholeRedox,/e⁻/);
    await reactionMode.selectOption('manual');
    findings.checks.push('Whole acid redox adds water and hydrogen ions with no net electrons');
    await page.getByRole('button',{name:'Beregninger',exact:true}).click();
    const calc=page.locator('#calc-result');
    const examMode = page.locator('#calc-mode');
    const examField = name => page.locator(`#calc-${name}`);
    await examMode.selectOption('gas-amount');
    await examField('gasP-unit').selectOption('bar');
    await examField('gasT-unit').selectOption('°C');
    await examField('gasP').fill('1');
    await examField('gasV').fill('24');
    await examField('gasT').fill('20');
    await examField('gasT').press('Enter');
    assert.match(await calc.innerText(),/100 kPa[\s\S]*293,15 K[\s\S]*0,984\d* mol/);
    await examField('gasP-unit').selectOption('kPa');
    await examField('gasT-unit').selectOption('K');
    await examMode.selectOption('air-concentration');
    await examField('mass').fill('0,05');
    await examField('airVolume').fill('10');
    await examField('airLimit').fill('6');
    await examField('airLimit').press('Enter');
    assert.match(await calc.innerText(),/5 mg\/m³/);
    assert.match(await calc.innerText(),/under grænsen/);
    findings.checks.push('Exam gas input in bar and Celsius and average air mass concentration with model caveat');
    for (const [mode, fields, expect] of [
      ['isotope-mass', {isotopeMasses:'10,01; 11,01',isotopePercents:'20; 80'}, /10,81 u/],
      ['atom-particles', {atomicNumber:'17',massNumber:'37',charge:'−1'}, /17 protoner.*20 neutroner.*18 elektroner/],
      ['element-percent', {formula:'CuSO₄·5H₂O',element:'O'}, /57,6\d+ masse%/],
      ['ion-concentration', {concentration:'0,125',ionCount:'2'}, /0,25 mol\/L/]
    ]) {
      await examMode.selectOption(mode,{timeout:3000});
      for (const [field,value] of Object.entries(fields)) await examField(field).fill(value,{timeout:3000});
      await examField(Object.keys(fields).at(-1)).press('Enter');
      assert.match(await calc.innerText(),expect);
    }
    findings.checks.push('Isotope weighting, charged isotope particles, hydrated compound composition, and single ion concentration');
    for (const [mode, fields, expect] of [
      ['amount-particles', {particles:'3,01107038 × 10²³'}, /Resultat: 0,5 mol/],
      ['particles-amount', {amount:'2'}, /Resultat: 1,20442815 × 10²⁴ partikler/],
      ['amount-given-molar-mass', {mass:'2,50',molarMass:'40,0'}, /Resultat: 0,0625 mol/],
      ['mass-given-molar-mass', {amount:'0,0625',molarMass:'40,0'}, /Resultat: 2,5 g/],
      ['ion-shells', {atomicNumber:'26',charge:'+3'}, /Resultat: Fe³⁺: 2 · 8 · 13/]
    ]) {
      await examMode.selectOption(mode,{timeout:3000});
      for (const [field,value] of Object.entries(fields)) await examField(field).fill(value,{timeout:3000});
      await examField(Object.keys(fields).at(-1)).press('Enter');
      assert.match(await calc.innerText(),expect);
    }
    await examField('charge').fill('+7');
    await examField('charge').press('Enter');
    assert.match(await calc.innerText(),/understøtter ikke denne ionkonfiguration/);
    findings.checks.push('Avogadro conversion in both directions, given molar mass, and supported/unsupported ion configuration');
    await page.getByText('Find en regnemetode', {exact:true}).click({timeout:3000});
    const methodQuery=page.getByLabel('Søg efter en regnemetode', {exact:true});
    await methodQuery.fill('papegøje');
    assert.match(await page.locator('#method-status').innerText(),/Ingen metoder/);
    await page.setViewportSize({width:420,height:900});
    await methodQuery.fill('');
    assert.equal(await page.locator('#method-results button').count(), await page.locator('#calc-mode option').count());
    await methodQuery.fill('fortynde');
    assert.equal(await page.locator('#method-results button').count(),3);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
    await page.locator('#method-finder').screenshot({path:'qa-output/metodeopslag-offline.png'});
    await methodQuery.fill('Hvordan regner jeg stofmængden ud fra 2,50 g?');
    assert.match(await page.locator('#method-results li').first().innerText(),/n = m \/ M/);
    await methodQuery.fill('Hvad er koncentrationen i 2,5 g/L?');
    assert.match(await page.locator('#method-status').innerText(),/Ingen metoder/);
    findings.checks.push('Danish mass question finds the method; g/L is not shown as mol/L');
    await methodQuery.fill('mol pr liter');
    const method=page.getByRole('button',{name:'Stofmængdekoncentration c (mol/L)',exact:true});
    assert.match(await page.locator('#method-results').innerText(),/c = n \/ V/);
    await method.focus(); await page.keyboard.press('Enter');
    assert.equal(await page.locator('#calc-mode').inputValue(),'concentration');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'calc-amount');
    findings.checks.push('Offline method search: no-match guidance, clearing, three dilution methods at 420 px, formula preview and keyboard handoff');
    await page.locator('#calc-amount').fill('0,025');
    await page.locator('#calc-volume').fill('125');
    await page.locator('#calc-volume').press('Enter');
    assert.match(await calc.innerText(),/c = n \/ V[\s\S]*125 mL \/ 1000 = 0,125 L[\s\S]*0,2 mol\/L[\s\S]*s\. 104–105/);
    await page.setViewportSize({width:420,height:900});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
    await page.screenshot({path:'qa-output/calculations-offline.png',fullPage:true});
    await page.locator('#calc-volume').fill('0');
    assert.equal(await calc.innerText(),'');
    await page.locator('#calc-volume').press('Enter');
    assert.match(await calc.innerText(),/større end 0/);
    await page.locator('#calc-mode').selectOption('molar-mass');
    assert.equal(await page.locator('#calc-volume').isVisible(),false);
    assert.equal(await calc.innerText(),'');
    await page.locator('#calc-formula').fill('Ca(NO₃)₂');
    await page.locator('#calc-formula').press('Enter');
    assert.match(await calc.innerText(),/Ca\(NO₃\)₂[\s\S]*6 × .* \(O\)[\s\S]*g\/mol[\s\S]*s\. 85–87/);
    findings.checks.push('Calculations: decimal comma, mL conversion, source references, formula with Unicode and parentheses, zero-volume rejection, stale result clearing, keyboard submission and narrow layout');

    await page.locator('#calc-mode').selectOption('dilution-start-volume',{timeout:3000});
    const fillCalc=async (key,value)=>page.locator(`#calc-${key}`).fill(value);
    const changeCalc=async (key,value)=>page.locator(`#calc-${key}`).selectOption(value);
    await fillCalc('c1','0,5'); await fillCalc('c2','0,1'); await fillCalc('v2','250');
    await page.locator('#calc-v2').press('Enter');
    assert.match(await calc.innerText(),/c₁ × V₁ = c₂ × V₂[\s\S]*Resultat: 50 mL[\s\S]*109–110/);
    assert.match(await page.locator('#calc-hint').innerText(),/færdige opløsning/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
    await page.screenshot({path:'qa-output/dilution-1.9-offline.png',fullPage:true});
    await changeCalc('outputUnit','L');
    assert.equal(await calc.innerText(),'');
    await page.locator('#calc-v2').press('Enter');
    assert.match(await calc.innerText(),/Resultat: 0,05 L/);
    await changeCalc('mode','dilution-end-volume');
    assert.equal(await page.locator('#calc-v2').isEnabled(),false);
    await fillCalc('v1','50');
    await page.locator('#calc-v1').press('Enter');
    assert.match(await calc.innerText(),/Resultat: 0,25 L/);
    await fillCalc('c2','0,6');
    await page.locator('#calc-c2').press('Enter');
    assert.match(await calc.innerText(),/kan ikke være højere/);
    await changeCalc('mode','dilution-end-concentration');
    assert.equal(await page.locator('#calc-c2').isEnabled(),false);
    assert.equal(await page.locator('#calc-outputUnit').isVisible(),false);
    await fillCalc('v2','0,25'); await changeCalc('v2Unit','L');
    await page.locator('#calc-v2').press('Enter');
    assert.match(await calc.innerText(),/Resultat: 0,1 mol\/L/);
    await fillCalc('v2','0,025');
    await page.locator('#calc-v2').press('Enter');
    assert.match(await calc.innerText(),/kan ikke være mindre/);
    findings.checks.push('Dilution: all three unknowns, mixed units, output unit selection, keyboard submission, infeasible inputs, and narrow layout');

    for (const [mode, values, expected] of [
      ['mol-ratio',{amount:'0,5',knownCoef:'2',targetCoef:'3'},/Resultat: 0,75 mol/],
      ['limiting-reactant',{amount:'0,6',knownCoef:'2',amountB:'0,4',targetCoef:'1'},/B til overs: 0,1 mol[\s\S]*A er begrænsende/],
      ['percent-yield',{actual:'6',theoretical:'5'},/Over 100 %[\s\S]*Resultat: 120 %/],
      ['mass-percent',{part:'1,5',total:'30'},/Resultat: 5 masse%/],
      ['density',{mass:'6',sampleVolume:'2,5'},/Resultat: 2,4 g\/mL/],
      ['density-mass',{density:'2,4',sampleVolume:'2,5'},/Resultat: 6 g/],
      ['density-volume',{density:'2,4',mass:'6'},/Resultat: 2,5 mL/]
    ]) {
      await changeCalc('mode',mode);
      assert.equal(await calc.innerText(),'');
      for (const [key,value] of Object.entries(values)) await fillCalc(key,value);
      await page.locator(`#calc-${Object.keys(values).at(-1)}`).press('Enter');
      assert.match(await calc.innerText(),expected);
      assert.match(await calc.innerText(),/Basiskemi C/);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
    }
    await page.screenshot({path:'qa-output/calculations-1.10-offline.png',fullPage:true});
    findings.checks.push('Five new calculation tools: coefficient ratio, limiting reactant, yield warning, mass fraction, and all density rearrangements; keyboard and narrow offline layout');

    await page.locator('#method-finder summary').click();
    await page.locator('#method-query').fill('oxonium');
    await page.getByRole('button',{name:'Syre-base: pH ud fra [H₃O⁺]',exact:true}).click({timeout:3000});
    assert.equal(await page.locator('#calc-hydronium').evaluate(el=>el===document.activeElement),true);
    await fillCalc('hydronium','1 × 10⁻³');
    await page.locator('#calc-hydronium').press('Enter');
    assert.match(await calc.innerText(),/Resultat: 3\b/);
    await changeCalc('mode','titration');
    for (const [key,value] of Object.entries({titrantC:'0,1',titrantV:'25',titrantCoef:'2',analyteV:'0,05',analyteCoef:'1'})) await fillCalc(key,value);
    await changeCalc('analyteUnit','L');
    await page.locator('#calc-analyteCoef').press('Enter');
    assert.match(await calc.innerText(),/Resultat: 0,025 mol\/L/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
    findings.checks.push('pH search and keyboard focus; unequal titration coefficients with mixed units at 360 px');

    await changeCalc('mode','gas-volume');
    for (const [key,value] of Object.entries({amount:'1',gasP:'100',gasT:'300'})) await fillCalc(key,value);
    await page.locator('#calc-gasT').press('Enter');
    assert.match(await calc.innerText(),/Resultat: 24,9433879 L/);
    await changeCalc('mode','mass-ppm');
    await fillCalc('part','0,0025'); await fillCalc('total','500');
    await page.locator('#calc-total').press('Enter');
    assert.match(await calc.innerText(),/Resultat: 5 ppm \(m\/m\)/);
    await changeCalc('mode','mass-concentration');
    await fillCalc('mass','1,5'); await fillCalc('volume','250'); await changeCalc('volume-unit','mL');
    await page.locator('#calc-volume').press('Enter');
    assert.match(await calc.innerText(),/Resultat: 6 g\/L/);
    findings.checks.push('Ideal gas volume, mass ppm and g/L calculations with keyboard submission');

    await changeCalc('mode','concentration');
    await fillCalc('volume','2');
    await changeCalc('volume-unit','L');
    await fillCalc('amount','2,5');
    const amountField=page.locator('#calc-amount');
    await amountField.focus();
    const calcKeys=page.locator('#calc-notation');
    await calcKeys.locator('summary').focus();
    await page.keyboard.press('Enter');
    await calcKeys.getByRole('button',{name:'Indsæt × 10',exact:true}).focus();
    await page.keyboard.press('Space');
    await calcKeys.getByRole('button',{name:'Indsæt ⁻',exact:true}).click();
    await calcKeys.getByRole('button',{name:'Indsæt ³',exact:true}).click();
    assert.equal(await amountField.inputValue(),'2,5 × 10⁻³');
    await amountField.press('Enter');
    assert.match(await calc.innerText(),/Resultat: 0,00125 mol\/L/);
    await changeCalc('mode','molar-mass');
    await fillCalc('formula','H2O');
    await page.locator('#calc-formula').evaluate(el=>el.setSelectionRange(1,2));
    await calcKeys.getByRole('button',{name:'Indsæt ₂',exact:true}).click();
    assert.equal(await page.locator('#calc-formula').inputValue(),'H₂O');
    await page.locator('#calc-formula').press('Enter');
    assert.match(await calc.innerText(),/18,015 g\/mol/);
    const copySteps = calc.getByRole('button',{name:'Kopiér mellemregning',exact:true});

    await copySteps.focus({timeout:3000});
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>document.querySelector('#calc-result [role="status"]')?.textContent === 'Mellemregning kopieret.',null,{timeout:3000});
    const copied = await app.evaluate(({clipboard})=>clipboard.readText());
    assert.match(copied,/^Molarmasse M \(g\/mol\)\r?\nFormel: [^\n]+[\s\S]*Resultat: 18,015 g\/mol/);
    assert.ok(!copied.includes('Kopiér'));
    await page.screenshot({path:'qa-output/copy-calculation.png',fullPage:true});
    await fillCalc('formula','CO₂');
    assert.equal(await copySteps.count(),0,'An edited input discards the old copy action');
    findings.checks.push('Calculation steps copy to clipboard with keyboard; editing clears the old result');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
    await page.getByRole('button',{name:'Forbindelser',exact:true}).click();
    await formula.fill('SO₄');
    await page.locator('#compound-notation summary').click();
    await page.locator('#compound-notation').getByRole('button',{name:'Indsæt ²',exact:true}).click();
    await page.locator('#compound-notation').getByRole('button',{name:'Indsæt ⁻',exact:true}).click();
    await formula.press('Enter');
    assert.match(await fr.innerText(),/SO₄²⁻ · sulfat/);
    await page.locator('#topic-finder summary').click({timeout:3000});
    for (const [query, expected] of [['elektronprikformel',/elektronbudget/],['vendepunkt',/ikke altid 7/],['krystallisation',/m_start - m_slut/],['spændingsrækken',/Pb → H → Cu/],['endoterm',/falder.*endoterm/]]) {
      await page.locator('#topic-query').fill(query);
      assert.match(await page.locator('#topic-results').innerText(),expected);
    }
    await page.locator('#topic-query').fill('polaritet');
    assert.match(await page.locator('#topic-results').innerText(),/polær|polære|polaritet/i);
    await page.locator('#topic-query').fill('zzingenkemitermzz');
    assert.match(await page.locator('#topic-status').innerText(),/Ingen emner/);
    assert.equal(await page.locator('#topic-results article').count(),0);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
    findings.checks.push('Offline topic reference search, no-match state, and narrow layout');
    await page.getByRole('button',{name:'Afstem reaktion',exact:true}).click();
    await ri.fill('H₂(g) + O₂(g) → H₂O');
    await page.locator('#reaction-notation summary').click();
    await page.locator('#reaction-notation').getByRole('button',{name:'Indsæt (ₗ)',exact:true}).click();
    await ri.press('Enter');
    assert.match(await rr.innerText(),/2 H₂\(g\) \+ O₂\(g\) → 2 H₂O\(l\)/);
    await page.screenshot({path:'qa-output/notation-1.11-offline.png',fullPage:true});
    findings.checks.push('Notation palette: keyboard, selection replacement, charge lookup, lowered phase letter, and scientific calculation offline');

    await page.setViewportSize({width:700,height:900});
    await page.getByRole('button',{name:'Periodisk system',exact:true}).click();
    assert.equal(await page.locator('#properties-panel').isVisible(),true);
    findings.checks.push('Compounds: CaCl, FeCl, invalid and unknown formulas, Unicode input, dropdown ion builder, keyboard, narrow layout; reactions: correct coefficients, atom totals and rejection of ambiguous equations');
    await page.setViewportSize({width:700,height:900});
    await page.screenshot({path:'qa-output/narrow-layout.png',fullPage:true});
    await page.setViewportSize({width:1500,height:980});
    fs.mkdirSync('qa-output', { recursive:true });
    await page.screenshot({path:'qa-output/offline-desktop.png',fullPage:true});
    await page.screenshot({path:'qa-output/kemi-dark.png'});
    await toggle.click();
    await page.screenshot({path:'qa-output/kemi-light.png'});
    await toggle.click();
    assert.deepEqual(findings.errors, []);
    assert.deepEqual(findings.externalRequests, []);
    findings.checks.push('No page errors and no external page requests during offline reload');
    await app.close();
    app = await launch();
    const reopened = await app.firstWindow();
    await reopened.emulateMedia({colorScheme:'light'});
    await reopened.getByRole('button',{name:'Mørk tilstand', exact:true}).waitFor();
    assert.equal(await reopened.locator('html').getAttribute('data-theme'), 'dark');
    findings.checks.push('Theme persists across a complete Electron restart');
    findings.passed = true;
  } finally {
    fs.mkdirSync('qa-output', {recursive:true});
    fs.writeFileSync('qa-output/desktop-results.json', JSON.stringify(findings,null,2));
    await app.close().catch(() => {});
    fs.rmSync(profile, {recursive:true, force:true, maxRetries:3});
  }
  console.log(JSON.stringify(findings,null,2));
})().catch(error => { console.error(error); process.exitCode = 1; });
