#!/usr/bin/env node
/**
 * public/ 定点移植（小肌宝 ImtPal 版）：复制 prototypes/v0.2 → 定点替换，不手抄。
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const SRC = join(ROOT, 'prototypes/v0.2');
export const OUT = join(ROOT, 'public');
const CHECK = process.argv.includes('--check');
export const FILES = [
  'index.html',
  'app.js',
  'style.css',
  'demo-data.js',
  'trial-match.js',
  'primer-data.js',
  'primer.js',
  'primer.css',
  'page-view.js',
  'page-view.css',
  'buttons-pill-system.css'
];

function sub(src, oldStr, newStr, label) {
  if (!src.includes(oldStr)) throw new Error(`migrate-public 替换未命中：${label}`);
  return src.replace(oldStr, () => newStr);
}

const BOOT_BLOCK = `
/* ── 开发版数据源（scripts/migrate-public.mjs 注入点；原型无此块）── */
;(function () {
  var apiBase = "__API_BASE__";
  if (location.protocol === 'file:') return;
  var resolvedBase = (apiBase && apiBase !== "__" + "API_BASE__") ? apiBase : (location.pathname.indexOf('/imt') === 0 ? '/api/imt' : '');
  window.IMT_API_BASE = resolvedBase;
  fetch(resolvedBase + '/bootstrap').then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }).then(function (b) {
    if (!b || !b.profiles) return;
    var app = window.IMT_APP;
    if (b.snapshotMeta) window.DEMO_DATA.SNAPSHOT_META = b.snapshotMeta;
    if (Array.isArray(b.realSample)) window.DEMO_DATA.REAL_SAMPLE_TRIALS = b.realSample;
    if (app && app.state) {
      app.state.profiles = b.profiles;
      if (b.dataDir) {
        app.state.dataDir = b.dataDir;
        app.state.dataDirSource = b.dataDirPersisted ? 'sqlite' : 'host';
      }
      if (!app.state.profiles[app.state.activeProfileKey]) {
        var keys = Object.keys(app.state.profiles);
        if (keys.length) app.state.activeProfileKey = keys[0];
      }
      app.render();
    }
  }).catch(function (e) {
    console.warn('[imt] bootstrap 不可用，继续使用演示数据：', String((e && e.message) || e));
  });
})();`;

function transformHtml(html) {
  let out = sub(html, '<title>小肌宝（ImtPal）· 炎性肌纤维母细胞瘤工作台</title>', '<title>小肌宝（ImtPal）· 炎性肌纤维母细胞瘤工作台</title>\n  <meta name="robots" content="noindex,nofollow">', 'noindex');
  out = sub(out, '<script>window.SHOW_STYLE_PICKER = true;</script>', '<script>window.SHOW_STYLE_PICKER = false;</script>', 'SHOW_STYLE_PICKER');
  out = sub(out, '  <script src="style-picker.js"></script>\n', '', 'remove style-picker.js');
  if (out.includes('style-picker.js') || out.includes('SHOW_STYLE_PICKER = true')) {
    throw new Error('migrate-public 断言失败：public/index.html 仍含风格选择器');
  }
  return out;
}

function transformApp(js) {
  return js + BOOT_BLOCK;
}

export function expected(f) {
  const raw = readFileSync(join(SRC, f), 'utf8');
  if (f === 'index.html') return transformHtml(raw);
  if (f === 'app.js') return transformApp(raw);
  return raw;
}

function main() {
  mkdirSync(OUT, { recursive: true });
  for (const f of FILES) {
    const out = expected(f);
    const dest = join(OUT, f);
    if (CHECK) {
      const cur = readFileSync(dest, 'utf8');
      if (cur !== out) throw new Error(`public/${f} 与原型漂移，请重新运行 npm run build:public`);
    } else {
      writeFileSync(dest, out, 'utf8');
    }
  }
  console.log(`✓ migrate-public ${CHECK ? '检查通过' : '已同步'}（${FILES.length} 个文件）`);
}

if (process.argv[1] && process.argv[1].endsWith('migrate-public.mjs')) main();
