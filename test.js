// Runs without Crescode: node --test
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const { loadPlugin, makeDesign, makeFunction } = require('./testing.js');

const input = (design) => ({ design, language: 'en', project: { name: 'Test' } });
const next = (design) => loadPlugin(__dirname).marks.next(input(design));
const panel = (design, id) => loadPlugin(__dirname).panel(input(design), id);

test('marks functions whose calls are all done', () => {
  const design = makeDesign(['a', 'b', makeFunction('c', { status: 'done' })], ['a > b', 'b > c']);
  assert.deepEqual(next(design), ['b']);
  assert.deepEqual(panel(design, 'b'), [{ value: 'You can start this now.' }]);
  assert.deepEqual(panel(design, 'a'), [{ label: 'Finish these first', value: 'b' }]);
  assert.deepEqual(panel(design, 'c'), []);
});

test('functions that call each other do not wait for each other', () => {
  assert.deepEqual(next(makeDesign(['a', 'b'], ['a > b', 'b > a'])), ['a', 'b']);
});

// Crescode refuses a ZIP that breaks these rules.
test('texts, plugin.json and main.js fit together', () => {
  const json = (name) => JSON.parse(readFileSync(join(__dirname, name), 'utf8'));
  const [ja, en, manifest] = [json('ja.json'), json('en.json'), json('plugin.json')];
  assert.match(manifest.id, /^[a-z0-9][a-z0-9-]{0,49}$/);
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
  assert.deepEqual(Object.keys(ja).sort(), Object.keys(en).sort());
  for (const key of ['name', 'description']) assert.ok(en[key], key);
  const plugin = loadPlugin(__dirname);
  for (const kind of ['marks', 'exports', 'commands']) {
    for (const item of manifest[kind] ?? []) {
      assert.ok(en[item.label], item.label);
      assert.equal(typeof plugin[kind]?.[item.id], 'function', `${kind}.${item.id}`);
    }
  }
  if (manifest.panel) assert.equal(typeof plugin.panel, 'function');
});
