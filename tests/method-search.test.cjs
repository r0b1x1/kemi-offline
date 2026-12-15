'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { modes } = require('../calculations.cjs');
const { findMethods } = require('../method-search.cjs');

test('method search recognizes Danish keywords and returns the live formula', () => {
  const results = findMethods(modes, '  STOFMAENGDE   fra gram  ');
  assert.equal(results[0]?.key, 'amount-mass');
  assert.equal(results[0].law, modes['amount-mass'].law);
});

test('fortynde offers all three dilution methods', () => {
  assert.deepEqual(new Set(findMethods(modes, 'fortynde').map(row => row.key)), new Set([
    'dilution-start-volume', 'dilution-end-volume', 'dilution-end-concentration'
  ]));
});

test('mol per litre is not confused with mass concentration in grams per litre', () => {
  assert.equal(findMethods(modes, 'mol pr. liter')[0]?.key, 'concentration');
  assert.deepEqual(findMethods(modes, 'gram pr liter').map(row => row.key), ['mass-concentration']);
});

test('empty input lists existing methods; unknown input gives no result', () => {
  assert.equal(findMethods(modes, '   ').length, Object.keys(modes).length);
  assert.deepEqual(findMethods(modes, 'papegøje'), []);
});

test('method search accepts a Danish question with a known numeric quantity', () => {
  assert.equal(findMethods(modes, 'Hvordan regner jeg stofmængden ud fra 2,50 g?')[0]?.key, 'amount-mass');
  assert.deepEqual(findMethods(modes, 'Hvad er koncentrationen i 2,5 g/L?'), []);
  assert.deepEqual(findMethods(modes, 'Hvordan regner jeg temperaturen ud fra 2,50 g?'), []);
  assert.deepEqual(findMethods(modes, '2,5 g'), []);
});

test('method search respects explicit conversion direction', () => {
  assert.deepEqual(findMethods(modes, 'omregn masse til mol').map(row => row.key), ['amount-mass']);
  assert.deepEqual(findMethods(modes, 'omregn mol til masse').map(row => row.key), ['mass']);
  assert.deepEqual(findMethods(modes, 'omregn masse til mol papegøje'), []);
});
