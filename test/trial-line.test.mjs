import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { Workbench } from '../dsh/workbench.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function loadTrialMatch() {
  const code = readFileSync(join(ROOT, 'prototypes', 'v0.2', 'trial-match.js'), 'utf8');
  const g = {};
  const fn = new Function('window', 'globalThis', code + '; return window.IMTPAL_TRIAL_MATCH || window.TrialMatch;');
  return fn(g, g);
}

test('trial-match pure function: 3 cases (relevant, irrelevant, <2 comparable)', () => {
  const TM = loadTrialMatch();
  const factsFull = {
    conditionNote: '炎性肌纤维母细胞瘤（远端经典型）',
    genomicStatus: '已确认 EML4-ALK 融合阳性',
    preferInterventional: true
  };

  const rel = TM.matchTrial(factsFull, {
    title: 'Phase III study of Crizotinib in INI1/SMARCB1 Inflammatory Myofibroblastic Tumor (IMT)',
    studyType: 'Interventional'
  });
  assert.equal(rel.pct, 100);
  assert.equal(rel.comparable, 3);

  const irrel = TM.matchTrial(factsFull, {
    title: 'Observational registry for healthy volunteers',
    studyType: 'Observational'
  });
  assert.ok(irrel.pct !== null && irrel.pct <= 50);
  assert.equal(irrel.evidence[0].status, 'mismatch');

  const sparse = TM.matchTrial({ conditionNote: '炎性肌纤维母细胞瘤' }, { title: 'Inflammatory Myofibroblastic Tumor (IMT) Study', studyType: '' });
  assert.equal(sparse.pct, null);
  assert.equal(sparse.tier, 'insufficient');
});

test('Workbench.trialMatch returns full-table total === manifest.recordCount and honestyNote', () => {
  const dir = mkdtempSync(join(tmpdir(), 'op-trial-'));
  const wb = new Workbench({ root: dir, tokenFile: join(dir, 'tok') });
  try {
    const mf = JSON.parse(readFileSync(join(ROOT, 'research', 'imt', 'manifest.json'), 'utf8'));
    const res = wb.trialMatch('CUP');
    assert.equal(res.total, mf.recordCount);
    assert.match(res.honestyNote, /未核实/);
    assert.match(res.honestyNote, /需人工核对/);
    assert.match(res.honestyNote, /快照会过期/);
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
