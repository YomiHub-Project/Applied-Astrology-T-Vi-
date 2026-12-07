#!/usr/bin/env node
/*
 * Yomi-Applied Astrology v0.0.8 – đóng gói bản dịch thư viện (translations/lib/<mã>/*.json) thành gói tải khi cần:
 *   translations/packs/index.json          {v, gen, base, langs: {<mã>: {"NN": {n: số bài đã dịch, c: số bài của chương, sha: sha256, size}}}}
 *   translations/packs/<mã>/NN.json         mảng đúng c phần tử: [tiêu đề, nội dung] hoặc null (bài chưa dịch → app hiện bản gốc)
 * App (Java Library/LibTr, C# LibTr) tải index + từng chương từ raw.githubusercontent.com (nhánh main), kiểm SHA-256 rồi lưu cache.
 *
 * Tệp nguồn của Antigravity có 2 kiểu:
 *   NN.json                    cả chương (ưu tiên)
 *   NN_part1 / NN_part2        nửa đầu ceil(c/2) bài / phần còn lại
 *   NN_part1a / NN_part1b      nửa đầu / nửa sau của part1;  NN_part1b_1, _2 …: chia tiếp part1b theo thứ tự
 *   NN_sub1, NN_sub2 …         chia part1 theo thứ tự
 *   NN_r<S>                    các bài liên tiếp bắt đầu từ chỉ số S (chương dịch dở dang, v0.0.8)
 * Tệp có số bài không khớp đúng vùng của nó bị bỏ qua (in cảnh báo). Mỗi bài phải là [chuỗi, chuỗi] không rỗng.
 * Cách chạy: node tools/build_lib_packs.js   (cần src/web/data/lib_NN.js để biết số bài từng chương)
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'translations', 'lib'), OUT = path.join(ROOT, 'translations', 'packs');
const BASE = 'https://raw.githubusercontent.com/YomiHub-Project/Applied-Astrology-T-Vi-/main/translations/packs/';

// số bài từng chương (lấy từ chỉ mục thư viện gốc)
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(ROOT, 'src', 'web', 'data', 'lib_index.js'), 'utf8') + '\nwindow.__i = AA_LIB_INDEX;', ctx);
const COUNT = {}; for (const ch of ctx.window.__i.chapters) COUNT[String(ch.n).padStart(2, '0')] = ch.count;

function valid(a) { return Array.isArray(a) && a.length === 2 && typeof a[0] === 'string' && typeof a[1] === 'string' && a[0].trim() && a[1].trim(); }
function ranges(files, c) {
  // trả về {tên tệp: [start, end)} theo quy ước đặt tên ở đầu tệp
  const h = Math.ceil(c / 2), ha = Math.ceil(h / 2), r = {};
  for (const f of files) {
    const k = f.suffix;
    if (k === '') r[f.name] = [0, c];
    else if (k === 'part1') r[f.name] = [0, h];
    else if (k === 'part2') r[f.name] = [h, c];
    else if (k === 'part1a') r[f.name] = [0, ha];
    else if (k === 'part1b') r[f.name] = [ha, h];
    else if (/^r\d+$/.test(k)) { const st = +k.slice(1); r[f.name] = st + f.data.length <= c ? [st, st + f.data.length] : null; }   // v0.0.8: NN_rS = bài S, S+1, … (chương dịch dở)
  }
  // chia tiếp theo thứ tự: part1b_k trong [ha,h), sub_k trong [0,h)
  const chain = (rx, start, end) => {
    const list = files.filter(f => rx.test(f.suffix)).sort((x, y) => x.suffix.localeCompare(y.suffix, 'en', { numeric: true }));
    let s = start; for (const f of list) { r[f.name] = [s, s + f.data.length]; s += f.data.length; }
    if (list.length && s !== end) for (const f of list) r[f.name] = null;   // chuỗi không khớp đúng vùng → bỏ cả chuỗi
  };
  chain(/^part1b_\d+$/, ha, h); chain(/^sub\d+$/, 0, h);
  return r;
}

fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const index = { v: 1, gen: new Date().toISOString().slice(0, 10), base: BASE, langs: {} };
let packs = 0, arts = 0; const warn = [];
for (const lang of fs.readdirSync(SRC).sort()) {
  const dir = path.join(SRC, lang); if (!fs.statSync(dir).isDirectory()) continue;
  const byCh = {};
  for (const f of fs.readdirSync(dir)) {
    const m = /^(\d\d)(?:_(.+))?\.json$/.exec(f); if (!m) continue;
    let data; try { data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { warn.push(lang + '/' + f + ': JSON lỗi'); continue; }
    if (!Array.isArray(data)) { warn.push(lang + '/' + f + ': không phải mảng'); continue; }
    (byCh[m[1]] = byCh[m[1]] || []).push({ name: f, suffix: m[2] || '', data });
  }
  for (const ch of Object.keys(byCh).sort()) {
    const c = COUNT[ch]; if (!c) { warn.push(lang + '/' + ch + ': chương không tồn tại'); continue; }
    const files = byCh[ch], r = ranges(files, c), out = new Array(c).fill(null);
    // thứ tự ưu tiên: tệp cả chương trước, rồi tệp lớn trước (tệp nhỏ chỉ lấp chỗ còn trống)
    files.sort((x, y) => (x.suffix === '' ? -1 : 0) - (y.suffix === '' ? -1 : 0) || y.data.length - x.data.length);
    for (const f of files) {
      const g = r[f.name]; if (!g) { warn.push(lang + '/' + f.name + ': không xác định được vị trí – bỏ qua'); continue; }
      const [s, e] = g; if (e - s !== f.data.length) { warn.push(lang + '/' + f.name + ': ' + f.data.length + ' bài, cần ' + (e - s) + ' – bỏ qua'); continue; }
      f.data.forEach((a, k) => { if (out[s + k] == null && valid(a)) out[s + k] = [a[0].trim(), a[1]]; else if (!valid(a)) warn.push(lang + '/' + f.name + '#' + k + ': bài rỗng/sai dạng'); });
    }
    const n = out.filter(Boolean).length; if (!n) continue;
    const txt = JSON.stringify(out), buf = Buffer.from(txt, 'utf8');
    fs.mkdirSync(path.join(OUT, lang), { recursive: true }); fs.writeFileSync(path.join(OUT, lang, ch + '.json'), buf);
    (index.langs[lang] = index.langs[lang] || {})[ch] = { n, c, sha: crypto.createHash('sha256').update(buf).digest('hex'), size: buf.length };
    packs++; arts += n;
  }
}
fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index));
for (const w of warn) console.log('  ! ' + w);
const langs = Object.keys(index.langs);
console.log('lib packs: ' + langs.length + ' languages, ' + packs + ' chapter packs, ' + arts + ' translated articles; warnings: ' + warn.length);
if (index.langs.en) console.log('  en: ' + Object.keys(index.langs.en).map(k => k + '=' + index.langs.en[k].n + '/' + index.langs.en[k].c).join(' '));
