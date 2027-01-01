import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v003');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="en"[^>]*\bdata-region="AU"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msBondVal"/);
  assert.match(html, /id="msLandlordVal"/);
  assert.match(html, /id="msRentNoticeVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Bilingual en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(zhKeys, enKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T2-MEDIUM statutory regression guards: VIC exact-cent HALF_UP rounding & NSW 30d / VIC 60d fixed-term landlord notice', () => {
  const vic650 = calc.computeAuBondNotice({ ...BASE_DEFAULTS, state: 'VIC', weeklyRentAud: '650.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(vic650.ok, true);
  assert.equal(vic650.baseBondAud, 281667, 'VIC A$650/wk 1-month bond must be exact-cent HALF_UP 281667 cents (A$2,816.67), not whole dollar 281700');

  const nswFixed = calc.computeAuBondNotice({ ...BASE_DEFAULTS, state: 'NSW', leaseType: 'fixed' }, { evaluationDate: '2026-06-01' });
  assert.equal(nswFixed.ok, true);
  assert.equal(nswFixed.landlordNoticeDays, 30, 'NSW end of fixed-term landlord notice must be 30 days (not 90d)');

  const vicFixed = calc.computeAuBondNotice({ ...BASE_DEFAULTS, state: 'VIC', leaseType: 'fixed' }, { evaluationDate: '2026-06-01' });
  assert.equal(vicFixed.ok, true);
  assert.equal(vicFixed.landlordNoticeDays, 60, 'VIC end of first fixed-term landlord notice must be 60 days (not 90d)');

  const vicUncapped = calc.computeAuBondNotice({ ...BASE_DEFAULTS, state: 'VIC', weeklyRentAud: '900.01' }, { evaluationDate: '2026-06-01' });
  assert.equal(vicUncapped.ok, true);
  assert.equal(vicUncapped.isUncapped, true, 'VIC > A$900.00/wk must be uncapped');

  const waPet = calc.computeAuBondNotice({ ...BASE_DEFAULTS, state: 'WA', weeklyRentAud: '650.00', hasPet: 'yes' }, { evaluationDate: '2026-06-01' });
  assert.equal(waPet.ok, true);
  assert.equal(waPet.totalMaxBondAud, 295000, 'WA A$650/wk + A$350 pet bond = A$2,950.00');
});

test('All 34 independent-hand-calculation Oracles match BOTH computeAuBondNotice AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeAuBondNotice(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/3-decimal AUD, zero/negative rent, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, weeklyRentAud: '' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, weeklyRentAud: '0.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, weeklyRentAud: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, weeklyRentAud: '100000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, weeklyRentAud: '1,200.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, weeklyRentAud: '600.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, state: 'NZ' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, leaseType: 'monthly' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, hasPet: 'true' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-12-31'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeAuBondNotice(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('au-bond-notice', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/au-bond-notice/');
  assert.equal(shell.getCleanShareUrl('au-bond-notice', { protocol: 'https:', origin: 'https://example.test', pathname: '/au-bond-notice/' }), 'https://example.test/au-bond-notice/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, state: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeAuBondNotice(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
