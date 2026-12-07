(() => {
'use strict';
const D = window.DATA;
const KEY = 'cc_belajar_v1';

/* ====================================================== state */
const fresh = () => ({ pg: {}, read: {}, cards: {}, isian: {}, tasks: {}, plan: {}, kasus: {}, quiz: { best: 0, plays: 0 }, exams: [], mc: [], theme: null });
let store = fresh();
try { store = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* abaikan */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* abaikan */ } };

/* ====================================================== util */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const catClass = k => /bloater/i.test(k) ? 'bloaters' : /object|ooa|abuser/i.test(k) ? 'ooa' : /change/i.test(k) ? 'change' : /dispens/i.test(k) ? 'disp' : 'coupler';
const toast = msg => { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 1800); };

function hl(code) {
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*")|(@\w+)|\b(\d+(?:\.\d+)?)\b|\b(abstract|class|interface|enum|record|extends|implements|public|private|protected|static|final|void|return|if|else|for|while|switch|case|default|break|new|throw|throws|try|catch|import|this|super|null|true|false|instanceof|int|long|double|boolean|String|var|char|package)\b/g;
  let out = '', last = 0, m;
  while ((m = re.exec(code))) {
    out += esc(code.slice(last, m.index));
    const c = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'a' : m[4] ? 'n' : 'k';
    out += `<span class="t-${c}">${esc(m[0])}</span>`;
    last = re.lastIndex;
  }
  return out + esc(code.slice(last));
}
const codeBox = (code, lang = 'java') =>
  `<div class="codebox"><span class="lang">${esc(lang)}</span><button class="copy" data-act="copy">Salin</button><pre><code>${lang === 'java' ? hl(code) : esc(code)}</code></pre></div>`;

marked.setOptions({ gfm: true, breaks: false });
const md = text => `<div class="prose">${marked.parse(text)}</div>`;

let mid = 0;
async function drawMermaid(box, code) {
  try {
    const { svg } = await mermaid.render('mm' + (++mid), code);
    box.innerHTML = svg;
  } catch (e) {
    box.innerHTML = `<div class="err">Diagram tidak valid:\n${esc(e.message || e)}</div>`;
  }
}
mermaid.initialize({ startOnLoad: false, theme: 'default', securityLevel: 'loose', class: { useMaxWidth: true } });

/* mempercantik hasil marked: judul, callout, kode, mermaid */
function enhance(root) {
  const heads = [];
  $$('h2', root).forEach(h => { h.id = slug(h.textContent); heads.push(h); });
  $$('blockquote', root).forEach(b => {
    const t = (b.textContent || '').trim().toLowerCase();
    if (/^(pasangan|bertolak|kebalikan)/.test(t)) b.classList.add('pair');
    else if (/^(catatan|hati-hati|jebakan|perhatian)/.test(t)) b.classList.add('warn');
    else if (/^(inti|intinya|tips|ingat|kunci)/.test(t)) b.classList.add('tip');
  });
  $$('pre > code', root).forEach(c => {
    const pre = c.parentElement;
    const lang = (c.className.match(/language-(\w+)/) || [])[1] || '';
    const code = c.textContent.replace(/\n$/, '');
    if (lang === 'mermaid') {
      const box = document.createElement('div');
      box.className = 'mermaid-box';
      pre.replaceWith(box);
      drawMermaid(box, code);
    } else {
      const wrap = document.createElement('div');
      wrap.innerHTML = codeBox(code, lang || 'teks');
      if (!lang || lang === 'text') wrap.querySelector('code').textContent = code;
      pre.replaceWith(wrap.firstElementChild);
    }
  });
  return heads;
}

/* ====================================================== komponen */
function ring(p, label) {
  const r = 28, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 66 66"><circle class="bg" cx="33" cy="33" r="${r}" fill="none" stroke-width="7"/>
  <circle class="fg" cx="33" cy="33" r="${r}" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}" transform="rotate(-90 33 33)"/>
  <text x="33" y="39" text-anchor="middle">${label ?? p + '%'}</text></svg>`;
}
const catTag = k => `<span class="tag ${catClass(k)}">${esc(k)}</span>`;

const registry = {};
function fileViewer(id, files) {
  registry[id] = files;
  const bar = files.map((f, i) => `<button class="chip ${i ? '' : 'on'}" data-act="file" data-grp="${id}" data-i="${i}">${esc(f.file)}</button>`).join('');
  return `<div class="fv" id="fv-${id}"><div class="filebar">${bar}</div><div class="fv-body">${codeBox(files[0].code)}</div></div>`;
}

/* ====================================================== navigasi */
const IC = {
  home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  cards: '<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
  case: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  pencil: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
  diagram: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  reset: '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
};
const ico = n => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const NAV = [
  ['Mulai', [['#/', 'Beranda', 'home']]],
  ['Materi', [['#/materi', 'Bab Materi', 'book'], ['#/smell', 'Kamus 22 Smell', 'list']]],
  ['Hafalan', [['#/kartu', 'Kartu Kilat', 'cards'], ['#/tebak', 'Tebak Smell', 'target']]],
  ['Praktik', [['#/latihan/pg', 'Latihan Soal', 'pencil'], ['#/kasus/K1', 'Kasus K1-K5', 'case'], ['#/diagram', 'Playground Diagram', 'diagram']]],
  ['Uji diri', [['#/ujian', 'Simulasi Ujian', 'timer']]],
];
const TABS = [['#/', 'Beranda', 'home'], ['#/materi', 'Materi', 'book'], ['#/latihan/pg', 'Latihan', 'pencil'], ['#/kartu', 'Kartu', 'cards']];
function renderSide() {
  const cur = location.hash || '#/';
  const active = h => {
    if (h === '#/') return cur === '#/' || cur === '';
    if (h.startsWith('#/kasus')) return cur.startsWith('#/kasus');
    if (h.startsWith('#/latihan')) return cur.startsWith('#/latihan');
    return cur.startsWith(h);
  };
  $('#side').innerHTML = `<a class="brand" href="#/"><span class="logo">{ }</span><span><b>Belajar Clean Code</b><small>Persiapan ujian</small></span></a>` +
    NAV.map(([g, items]) => `<div class="nav-group">${g}</div><div class="nav">` +
      items.map(([h, t, i]) => `<a href="${h}" class="${active(h) ? 'on' : ''}" ${active(h) ? 'aria-current="page"' : ''}>${ico(i)}${t}</a>`).join('') + '</div>').join('') +
    `<div class="nav-group">Pengaturan</div><div class="nav">
      <a href="#" data-act="theme">${ico('sun')}Mode gelap / terang</a>
      <a href="#" data-act="reset">${ico('reset')}Reset progres</a></div>`;
  $('#tabbar').innerHTML = TABS.map(([h, t, i]) => `<a href="${h}" class="${active(h) ? 'on' : ''}"><span class="pill">${ico(i)}</span>${t}</a>`).join('') +
    `<button data-act="menu" aria-label="Buka menu lengkap"><span class="pill">${ico('menu')}</span>Menu</button>`;
}

/* ====================================================== beranda */
const PLAN = [
  ['Hari 1', 'Dasar dan prinsip (KISS, DRY, SOLID, Demeter) + kartu kilat topik Dasar', [['#/materi/1', 'Bab 1'], ['#/kartu', 'Kartu']]],
  ['Hari 2', 'Bloaters + kasus K1 (Janji Temu Klinik)', [['#/materi/2', 'Bab 2'], ['#/kasus/K1', 'K1']]],
  ['Hari 3', 'OO Abusers + kasus K2 (Kasir Kafe)', [['#/materi/3', 'Bab 3'], ['#/kasus/K2', 'K2']]],
  ['Hari 4', 'Change Preventers dan Couplers + kasus K3, K4', [['#/materi/4', 'Bab 4'], ['#/materi/5', 'Bab 5'], ['#/kasus/K3', 'K3'], ['#/kasus/K4', 'K4']]],
  ['Hari 5', 'Dispensables + katalog refactoring + kasus K5', [['#/materi/6', 'Bab 6'], ['#/materi/7', 'Bab 7'], ['#/kasus/K5', 'K5']]],
  ['Hari 6', 'OOP dan class diagram + soal coding C1-C8 + diagram D1-D8', [['#/materi/8', 'Bab 8'], ['#/latihan/coding', 'Coding'], ['#/latihan/diagram', 'Diagram']]],
  ['Hari 7', 'Strategi ujian + refactoring R1-R6 + simulasi ujian', [['#/materi/9', 'Bab 9'], ['#/latihan/refactor', 'Refactor'], ['#/ujian', 'Simulasi']]],
];
function mcTopics() {
  const m = new Map();
  D.bank.pg.forEach(q => { if (!m.has(q.topik)) m.set(q.topik, []); m.get(q.topik).push(q); });
  return [...m].map(([t, qs]) => ({ t, qs, ok: qs.filter(q => store.pg[q.id] === 'ok').length, no: qs.filter(q => store.pg[q.id] === 'no').length }));
}
function mcTotals() {
  const n = D.bank.pg.length;
  const ok = D.bank.pg.filter(q => store.pg[q.id] === 'ok').length, no = D.bank.pg.filter(q => store.pg[q.id] === 'no').length;
  return { n, ok, no, left: n - ok - no };
}
const mstrip = qs => `<div class="mstrip" aria-hidden="true">${qs.map(q => `<i class="${store.pg[q.id] || ''}" title="Soal ${parseInt(q.id.slice(1), 10)}"></i>`).join('')}</div>`;

function home() {
  const T = mcTotals();
  const nRead = Object.keys(store.read).length;
  const cards = allCards();
  const known = cards.filter(c => store.cards[c.id] === 'known').length;
  const isianOk = Object.values(store.isian).filter(v => v === 'ok').length;
  const tasks = Object.keys(store.tasks).length;
  const nTasks = D.bank.coding.length + D.bank.refactor.length + D.bank.diagram.length + D.kasus.length;
  const planDone = Object.keys(store.plan).length;
  const lastExam = store.exams[store.exams.length - 1];
  const stat = (p, l, s) => `<div class="card ring-wrap">${ring(p)}<div class="stat"><b>${l}</b><span>${s}</span></div></div>`;
  const lead = T.left ? `${T.left} dari ${T.n} soal pilihan ganda belum kamu jawab.`
    : T.no ? `Semua soal sudah dijawab. ${T.no} masih salah, ulangi yang itu dulu.`
      : 'Semua soal pilihan ganda sudah benar. Lanjut ke simulasi ujian.';
  return `
  <section class="hero">
    <div>
      <h1>Latihan hari ini</h1>
      <p>${lead} Sepuluh soal sehari sudah cukup untuk menjaga ritme.</p>
      <div class="row"><button class="btn primary big" data-act="mcquick">Mulai 10 soal</button><a class="btn big" href="#/latihan/pg">Atur sendiri</a><a class="btn big" href="#/ujian">Simulasi ujian</a></div>
    </div>
    <div class="hero-ring">${ring(pct(T.ok, T.n))}<span>soal pilihan ganda<br>sudah benar</span></div>
  </section>
  <section class="card" style="margin-bottom:18px">
    <div class="sec-head"><h2>Peta penguasaan</h2><span class="muted">${T.ok} benar dari ${T.n} soal</span><span class="spacer"></span>
      <div class="legend"><span><i class="ok"></i>benar ${T.ok}</span><span><i class="no"></i>salah ${T.no}</span><span><i></i>belum ${T.left}</span></div></div>
    <p class="muted" style="margin:0 0 8px">Satu kotak satu soal. Klik topik untuk latihan khusus topik itu.</p>
    ${mcTopics().map(({ t, qs, ok }) => `<a class="map-row" href="#/latihan/pg" data-act="mcgo" data-t="${esc(t)}"><span class="map-name">${esc(t)}</span>${mstrip(qs)}<span class="map-n">${ok}/${qs.length}</span></a>`).join('')}
  </section>
  <div class="grid c3" style="margin-bottom:18px">
    ${stat(pct(nRead, D.materi.length), 'Materi', `${nRead} dari ${D.materi.length} bab dibaca`)}
    ${stat(pct(known, cards.length), 'Kartu hafal', `${known} dari ${cards.length} kartu`)}
    ${stat(pct(isianOk, D.bank.isian.length), 'Soal isian benar', `${isianOk} dari ${D.bank.isian.length}`)}
    ${stat(pct(tasks, nTasks), 'Latihan praktik', `${tasks} dari ${nTasks} selesai`)}
    ${stat(Math.round(store.quiz.best * 10), 'Tebak smell', `skor terbaik ${store.quiz.best}/10`)}
    ${stat(lastExam ? lastExam.total : 0, 'Simulasi ujian', lastExam ? `nilai terakhir ${lastExam.total}` : 'belum dicoba')}
  </div>
  <div class="card"><div class="row"><h2 style="margin:0;font-size:21px">Rencana tujuh hari</h2><span class="spacer"></span><span class="muted">${planDone} dari 7 hari</span></div>
    <div class="bar" style="margin:12px 0 4px"><i style="width:${pct(planDone, 7)}%"></i></div>
    <ul class="plan">${PLAN.map(([d, t, links], i) => `
      <li class="${store.plan[i] ? 'done' : ''}"><input type="checkbox" data-act="plan" data-i="${i}" aria-label="${d} selesai" ${store.plan[i] ? 'checked' : ''}>
      <span class="day">${d}</span><span><span class="what">${t}</span><br>${links.map(([h, n]) => `<a href="${h}">${n}</a>`).join(' &middot; ')}</span></li>`).join('')}
    </ul></div>
  <div class="grid c2" style="margin-top:18px">
    <div class="card"><h3 style="margin-top:0">Bentuk soal ujian</h3>
      <p class="muted" style="margin:0">Menurut perkiraan: isian, coding, refactoring, dan class diagram. Semuanya punya bagian latihan sendiri, lengkap dengan kunci.</p>
      <div class="row" style="margin-top:12px"><a class="chip" href="#/latihan/pg">Pilihan ganda</a><a class="chip" href="#/latihan/isian">Isian</a><a class="chip" href="#/latihan/coding">Coding</a><a class="chip" href="#/latihan/refactor">Refactoring</a><a class="chip" href="#/latihan/diagram">Diagram</a></div></div>
    <div class="card"><h3 style="margin-top:0">Pola jawaban tiga bagian</h3>
      <p class="muted" style="margin:0">Di mana lokasinya, mengapa itu smell (dengan potongan kode), dan bagaimana memperbaikinya (teknik + langkah). Detailnya ada di <a href="#/materi/9">bab 9</a>.</p></div>
  </div>`;
}

/* ====================================================== materi */
function materiList() {
  return `<h1 class="view-title">Bab Materi</h1><p class="view-sub">Sembilan bab, disusun dari dasar sampai strategi ujian. Tandai bab yang sudah selesai.</p>
  <div class="grid c2">${D.materi.map((m, i) => {
    const words = m.md.split(/\s+/).length, done = store.read[i];
    return `<a href="#/materi/${i + 1}" class="card" style="text-decoration:none;color:inherit;display:block">
      <div class="row"><span class="tag" style="background:var(--ink)">Bab ${i + 1}</span><span class="spacer"></span>${done ? '<span class="chip" style="color:var(--good)">selesai</span>' : ''}</div>
      <h3 style="margin:10px 0 4px">${esc(m.judul.replace(/^\d+\.\s*/, ''))}</h3>
      <span class="muted">${Math.max(3, Math.round(words / 190))} menit baca</span></a>`;
  }).join('')}</div>`;
}
function materiView(n) {
  const i = n - 1, m = D.materi[i];
  if (!m) return notFound();
  const prev = D.materi[i - 1], next = D.materi[i + 1];
  later(() => {
    const root = $('#art');
    const heads = enhance(root);
    $('#toc').innerHTML = '<b>Di halaman ini</b>' + heads.map(h => `<a href="#" data-act="goto" data-id="${h.id}">${esc(h.textContent)}</a>`).join('');
  });
  return `<div class="layout-art"><article id="art">${md(m.md)}
    <div class="row" style="margin-top:34px"><button class="btn ${store.read[i] ? '' : 'primary'}" data-act="read" data-i="${i}">${store.read[i] ? 'Tandai belum selesai' : 'Tandai bab ini selesai'}</button></div>
    <div class="pager">${prev ? `<a class="btn" href="#/materi/${i}">← ${esc(prev.judul)}</a>` : '<span></span>'}${next ? `<a class="btn primary" href="#/materi/${i + 2}">${esc(next.judul)} →</a>` : '<a class="btn primary" href="#/kasus/K1">Lanjut ke kasus →</a>'}</div>
  </article><nav class="toc" id="toc"></nav></div>`;
}

/* ====================================================== kamus smell */
function smellView() {
  const cats = [...new Set(D.smells.map(s => s.kategori))];
  later(() => { $$('.smell-card').forEach(c => c.dataset.ready = 1); });
  return `<h1 class="view-title">Kamus 22 Smell</h1><p class="view-sub">Ciri, teknik perbaikan, prinsip yang dilanggar, dan cara membedakannya dari smell yang mirip.</p>
  <div class="row" style="margin-bottom:12px"><input type="search" id="smell-q" placeholder="Cari smell atau teknik..." style="max-width:340px">
    <button class="chip on" data-act="smellcat" data-c="">Semua</button>${cats.map(c => `<button class="chip" data-act="smellcat" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
  <div class="grid" id="smell-list">${D.smells.map((s, i) => `
    <details class="card smell-card ${catClass(s.kategori)}" data-cat="${esc(s.kategori)}" data-text="${esc((s.nama + ' ' + s.teknik.join(' ') + ' ' + s.ciri).toLowerCase())}">
      <summary>${catTag(s.kategori)}<h3>${esc(s.nama)}</h3></summary>
      <div class="smell-body"><dl>
        <dt>Ciri</dt><dd>${esc(s.ciri)}</dd>
        <dt>Teknik perbaikan</dt><dd>${s.teknik.map(t => `<span class="chip">${esc(t)}</span>`).join(' ')}</dd>
        <dt>Prinsip yang dilanggar</dt><dd>${esc(s.prinsip)}</dd>
        <dt>Pembeda</dt><dd>${esc(s.pembeda)}</dd>
        <dt>Contoh kode</dt><dd>${codeBox(s.snippet)}</dd></dl></div></details>`).join('')}</div>`;
}
function filterSmell() {
  const q = ($('#smell-q').value || '').toLowerCase(), c = $('[data-act=smellcat].on')?.dataset.c || '';
  $$('.smell-card').forEach(el => { el.style.display = (!c || el.dataset.cat === c) && (!q || el.dataset.text.includes(q)) ? '' : 'none'; });
}

/* ====================================================== kartu kilat */
function allCards() {
  const a = D.bank.isian.map(q => ({ id: q.id, topik: q.topik, front: q.q.replace(/____/g, '_____'), back: q.a, note: q.e }));
  const b = D.smells.map((s, i) => ({
    id: 'S' + String(i + 1).padStart(2, '0'), topik: 'Smell', front: s.ciri,
    back: s.nama + ' (' + s.kategori + ')', note: 'Teknik: ' + s.teknik.join(', ') + '. Prinsip: ' + s.prinsip + '.',
  }));
  return [...b, ...a];
}
const flash = { topic: 'Semua', onlyNew: false, order: [], pos: 0, flip: false };
function flashDeck() {
  return allCards().filter(c => (flash.topic === 'Semua' || c.topik === flash.topic) && (!flash.onlyNew || store.cards[c.id] !== 'known'));
}
function flashView() {
  const topics = ['Semua', 'Smell', ...new Set(D.bank.isian.map(q => q.topik))];
  later(() => { flashReset(false); flashDraw(); });
  return `<h1 class="view-title">Kartu Kilat</h1><p class="view-sub">Baca bagian depan, tebak jawabannya, lalu balik kartu. Tandai <b>Hafal</b> atau <b>Belum</b> supaya kartu yang sulit muncul lagi.</p>
  <div class="row" style="margin-bottom:10px">${topics.map(t => `<button class="chip ${flash.topic === t ? 'on' : ''}" data-act="ftopic" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
  <div class="row"><label class="muted"><input type="checkbox" id="f-new" ${flash.onlyNew ? 'checked' : ''}> hanya yang belum hafal</label><span class="spacer"></span><span class="muted" id="f-count"></span></div>
  <div class="flash-stage"><div class="flash" id="flash" data-act="flip"></div></div>
  <div class="row"><button class="btn" data-act="fprev">← Sebelumnya</button><button class="btn" data-act="fshuf">Acak</button><span class="spacer"></span>
    <button class="btn bad" data-act="fmark" data-v="again">Belum</button><button class="btn good" data-act="fmark" data-v="known">Hafal</button></div>
  <p class="keys" style="margin-top:14px"><kbd>Spasi</kbd> balik kartu &nbsp; <kbd>→</kbd> hafal &nbsp; <kbd>←</kbd> belum</p>`;
}
function flashReset(shuf) { const d = flashDeck(); flash.order = d.map(c => c.id); if (shuf) flash.order = shuffle(flash.order); flash.pos = 0; flash.flip = false; }
function flashDraw() {
  const box = $('#flash'); if (!box) return;
  const deck = Object.fromEntries(allCards().map(c => [c.id, c]));
  $('#f-count').textContent = flash.order.length ? `Kartu ${flash.pos + 1} dari ${flash.order.length}` : '';
  if (!flash.order.length) { box.className = 'flash'; box.innerHTML = '<div class="face"><div class="big">Tidak ada kartu di filter ini. Semua sudah hafal, hebat.</div></div>'; return; }
  const c = deck[flash.order[flash.pos]], st = store.cards[c.id];
  box.className = 'flash' + (flash.flip ? ' flip' : '');
  box.innerHTML = `<div class="face"><span class="meta">${esc(c.topik)}${st === 'known' ? ' · hafal' : ''}</span><div class="big">${esc(c.front)}</div><small>klik untuk membalik</small></div>
    <div class="face back"><span class="meta">Jawaban</span><div class="big">${esc(c.back)}</div><small>${esc(c.note)}</small></div>`;
}
function flashNext(v) {
  if (!flash.order.length) return;
  const id = flash.order[flash.pos];
  if (v) { store.cards[id] = v; save(); }
  flash.pos = (flash.pos + 1) % flash.order.length; flash.flip = false; flashDraw();
}

/* ====================================================== tebak smell */
let quiz = null;
function quizStart() {
  const items = sample(D.smells, 10).map(s => {
    const same = D.smells.filter(x => x.nama !== s.nama && x.kategori === s.kategori);
    const other = D.smells.filter(x => x.nama !== s.nama && x.kategori !== s.kategori);
    const wrong = [...sample(same, 2), ...sample(other, 3)].slice(0, 3);
    return { s, opts: shuffle([s, ...wrong]) };
  });
  quiz = { items, i: 0, score: 0, done: false, miss: [], picked: null };
}
function quizView() {
  if (!quiz) quizStart();
  return `<h1 class="view-title">Tebak Smell</h1><p class="view-sub">Sepuluh potongan kode, satu smell tiap soal. Kuncinya melihat polanya, bukan menghafal nama.</p><div id="quiz"></div>`;
}
function quizDraw() {
  const box = $('#quiz'); if (!box) return;
  if (quiz.done) {
    box.innerHTML = `<div class="card" style="text-align:center"><div class="result-big">${quiz.score}/10</div>
      <p class="muted">${quiz.score >= 9 ? 'Tajam sekali.' : quiz.score >= 7 ? 'Bagus, tinggal merapikan beberapa pembeda.' : 'Ulangi kamus smell, lalu coba lagi.'}</p>
      ${quiz.miss.length ? `<div style="text-align:left"><b>Yang masih keliru:</b><ul>${quiz.miss.map(s => `<li><b>${esc(s.nama)}</b>: ${esc(s.pembeda)}</li>`).join('')}</ul></div>` : ''}
      <div class="row" style="justify-content:center"><button class="btn primary" data-act="qagain">Main lagi</button><a class="btn" href="#/smell">Buka kamus</a></div></div>`;
    return;
  }
  const it = quiz.items[quiz.i], p = quiz.picked;
  box.innerHTML = `<div class="card"><div class="row"><b>Soal ${quiz.i + 1} dari 10</b><span class="spacer"></span><span class="muted">skor ${quiz.score}</span></div>
    <div class="bar" style="margin:8px 0"><i style="width:${quiz.i * 10}%"></i></div>
    <div class="q-snippet">${codeBox(it.s.snippet)}</div>
    <div class="opts">${it.opts.map((o, k) => { const st = p === null ? '' : o === it.s ? 'right' : p === k ? 'wrong' : ''; return `<button class="opt ${st}" data-act="qpick" data-k="${k}" ${p === null ? '' : 'disabled'}><span class="k">${st === 'right' ? '✓' : st === 'wrong' ? '✕' : 'ABCD'[k]}</span><span class="t">${esc(o.nama)}</span></button>`; }).join('')}</div>
    ${p === null ? '' : `<div class="feedback"><b>${it.opts[p] === it.s ? 'Benar.' : 'Kurang tepat. Jawabannya ' + esc(it.s.nama) + '.'}</b><br>${esc(it.s.ciri)}<br><span class="muted">Teknik: ${esc(it.s.teknik.join(', '))}</span>
      <div class="row" style="margin-top:12px"><button class="btn primary" data-act="qnext">${quiz.i === 9 ? 'Lihat hasil' : 'Soal berikutnya'}</button></div></div>`}</div>`;
}

/* ====================================================== kasus */
function kasusView(k) {
  const c = D.kasus.find(x => x.id === k); if (!c) return notFound();
  const tab = kasusTab[k] || 'soal';
  later(() => kasusDraw(k));
  return `<h1 class="view-title">${c.id} · ${esc(c.judul)}</h1>
  <div class="row" style="margin-bottom:14px">${catTag(c.kategori)}<span class="spacer"></span>
    <button class="btn ${store.kasus[k] ? '' : 'primary'} small" data-act="kdone" data-k="${k}">${store.kasus[k] ? 'Selesai (batalkan)' : 'Tandai selesai'}</button></div>
  <div class="row" style="margin-bottom:12px">${D.kasus.map(x => `<a class="chip ${x.id === k ? 'on' : ''}" href="#/kasus/${x.id}" style="${x.id === k ? 'background:var(--ink);color:var(--bg)' : ''}">${x.id}${store.kasus[x.id] ? ' ✓' : ''}</a>`).join('')}</div>
  <div class="tabs">${[['soal', 'Soal'], ['kode', 'Kode awal'], ['kunci', 'Kunci jawaban'], ['hasil', 'Hasil + diagram']].map(([t, n]) => `<button class="${t === tab ? 'on' : ''}" data-act="ktab" data-k="${k}" data-t="${t}">${n}</button>`).join('')}</div>
  <div id="kasus-body"></div>`;
}
const kasusTab = {};
function kasusDraw(k) {
  const c = D.kasus.find(x => x.id === k), tab = kasusTab[k] || 'soal', body = $('#kasus-body'); if (!body) return;
  if (tab === 'soal') body.innerHTML = md(c.soal);
  else if (tab === 'kode') body.innerHTML = `<p class="muted">Kode ini punya beberapa smell. Cari sendiri, lalu cocokkan dengan kunci.</p>${fileViewer('orig-' + k, c.orig)}<h4>Output yang harus tetap sama</h4><div class="out">${esc(c.before)}</div>`;
  else if (tab === 'kunci') {
    const shown = kasusReveal[k];
    body.innerHTML = shown ? md(c.kunci) : `<div class="card" style="text-align:center"><p>Sudah mencoba sendiri? Kunci akan tampil di sini.</p><button class="btn primary" data-act="kreveal" data-k="${k}">Tampilkan kunci</button></div>`;
  } else body.innerHTML = `<h4>Kode hasil refactoring</h4>${fileViewer('sol-' + k, c.sol)}<h4>Class diagram</h4><div class="mermaid-box" id="kd"></div>${codeBox(c.diagram, 'mermaid')}`;
  if (tab === 'soal' || (tab === 'kunci' && kasusReveal[k])) enhance(body);
  if (tab === 'hasil') drawMermaid($('#kd'), c.diagram);
}
const kasusReveal = {};

/* ====================================================== latihan */
const lat = { isianTopic: 'Semua' };
function latihanView(tab) {
  const tabs = [['pg', 'Pilihan Ganda'], ['isian', 'Isian'], ['coding', 'Coding'], ['refactor', 'Refactoring'], ['diagram', 'Class Diagram']];
  const body = { pg: pgBody, isian: isianBody, coding: codingBody, refactor: refactorBody, diagram: diagramBody }[tab];
  if (!body) return notFound();
  later(() => { $$('#lat-body .prose').forEach(p => enhance(p)); });
  return `<h1 class="view-title">Latihan Soal</h1><p class="view-sub">Kerjakan dulu, baru buka kunci. Itu yang membuat ingatan menempel.</p>
  <div class="tabs lat">${tabs.map(([t, n]) => `<a href="#/latihan/${t}"><button class="${t === tab ? 'on' : ''}" tabindex="-1">${n}</button></a>`).join('')}</div><div id="lat-body">${body()}</div>`;
}
const inl = s => marked.parseInline(s);
/* ---- pilihan ganda: sesi latihan (setup, soal, hasil) ---- */
const PGBY = Object.fromEntries(D.bank.pg.map(q => [q.id, q]));
const mc = { phase: 'setup', topics: new Set(), pool: 'prio', n: 10, feedback: true, items: [], i: 0, picks: {} };
const POOLS = [
  ['prio', 'Prioritas', 'Soal yang belum dijawab dan yang pernah salah diambil lebih dulu.'],
  ['baru', 'Belum dijawab', 'Hanya soal yang belum pernah kamu jawab.'],
  ['salah', 'Yang salah', 'Hanya soal yang terakhir kamu jawab salah.'],
  ['acak', 'Semua', 'Acak dari semua soal, termasuk yang sudah benar.'],
];
const mcStatus = id => store.pg[id] || '';
function mcPool() {
  return D.bank.pg.filter(q => {
    if (mc.topics.size && !mc.topics.has(q.topik)) return false;
    const s = mcStatus(q.id);
    return mc.pool === 'baru' ? !s : mc.pool === 'salah' ? s === 'no' : true;
  });
}
function mcPick() {
  const pool = shuffle(mcPool());
  if (mc.pool === 'prio') { const r = q => { const s = mcStatus(q.id); return s ? (s === 'no' ? 1 : 2) : 0; }; pool.sort((a, b) => r(a) - r(b)); }
  const n = mc.n === 'all' ? pool.length : Math.min(mc.n, pool.length);
  return shuffle(pool.slice(0, n)).map(q => q.id);
}
function mcStart(ids) {
  const items = ids || mcPick();
  if (!items.length) { toast('Tidak ada soal yang cocok dengan pilihan ini'); return false; }
  Object.assign(mc, { phase: 'run', items, i: 0, picks: {} });
  return true;
}
const seg = (act, items, cur) => `<div class="seg" role="group">${items.map(([v, l]) => `<button class="${String(cur) === String(v) ? 'on' : ''}" aria-pressed="${String(cur) === String(v)}" data-act="${act}" data-v="${v}">${l}</button>`).join('')}</div>`;
const plain = s => s.replace(/```[\s\S]*?```/g, '[kode]').replace(/[`*_#>]/g, '').replace(/\s+/g, ' ').trim();

function mcSetup() {
  const T = mcTotals(), tops = mcTopics(), avail = mcPool().length;
  const want = mc.n === 'all' ? avail : Math.min(mc.n, avail);
  const last = store.mc.slice(-4).reverse();
  return `
  <div class="card mc-sum">${ring(pct(T.ok, T.n))}
    <div><div class="mc-nums"><div><b>${T.ok}</b><span>benar</span></div><div><b>${T.no}</b><span>salah</span></div><div><b>${T.left}</b><span>belum dijawab</span></div><div><b>${T.n}</b><span>total soal</span></div></div>
    <div style="margin-top:12px">${mstrip(D.bank.pg)}</div></div></div>

  <div class="mc-step"><h3>1. Topik</h3>
    <div class="topics">
      <button class="topic ${mc.topics.size ? '' : 'on'}" aria-pressed="${!mc.topics.size}" data-act="mctopic" data-t="Semua"><b>Semua topik</b><small>${T.ok}/${T.n} benar</small><span class="tb"><i class="ok" style="width:${pct(T.ok, T.n)}%"></i><i class="no" style="width:${pct(T.no, T.n)}%"></i></span></button>
      ${tops.map(({ t, qs, ok, no }) => `<button class="topic ${mc.topics.has(t) ? 'on' : ''}" aria-pressed="${mc.topics.has(t)}" data-act="mctopic" data-t="${esc(t)}"><b>${esc(t)}</b><small>${ok}/${qs.length} benar</small><span class="tb"><i class="ok" style="width:${pct(ok, qs.length)}%"></i><i class="no" style="width:${pct(no, qs.length)}%"></i></span></button>`).join('')}
    </div></div>

  <div class="mc-step"><h3>2. Soal yang diambil</h3>${seg('mcpool', POOLS.map(p => [p[0], p[1]]), mc.pool)}
    <p>${POOLS.find(p => p[0] === mc.pool)[2]}</p></div>

  <div class="mc-step"><h3>3. Jumlah soal</h3>${seg('mcn', [[10, '10'], [20, '20'], [40, '40'], ['all', 'Semua']], mc.n)}</div>

  <div class="mc-step"><h3>4. Cara latihan</h3>${seg('mcmode', [['latihan', 'Latihan'], ['ujian', 'Ujian']], mc.feedback ? 'latihan' : 'ujian')}
    <p>${mc.feedback ? 'Pembahasan muncul langsung setelah kamu menjawab.' : 'Pembahasan baru muncul setelah semua soal selesai, seperti ujian sungguhan.'}</p></div>

  <div class="mc-start"><button class="btn primary big" data-act="mcstart" ${want ? '' : 'disabled'}>Mulai ${want} soal</button>
    <span class="muted">${avail ? `${avail} soal cocok dengan pilihanmu` : 'Tidak ada soal yang cocok. Ubah topik atau jenis soal.'}</span></div>

  ${last.length ? `<div class="mc-step"><h3>Sesi terakhir</h3><div class="card">${last.map(h => `<div class="row" style="padding:5px 0"><span>${esc(h.date)}</span><span class="chip">${h.exam ? 'Ujian' : 'Latihan'}</span><span class="spacer"></span><b>${h.ok}/${h.n}</b></div>`).join('')}</div></div>` : ''}
  <p style="margin-top:22px"><button class="btn small ghost" data-act="mcwipe">Hapus semua hasil pilihan ganda</button></p>`;
}

function mcRun() {
  const n = mc.items.length, id = mc.items[mc.i], q = PGBY[id], p = mc.picks[id], answered = p !== undefined;
  const show = mc.feedback && answered, last = mc.i === n - 1;
  const dots = mc.items.map((x, j) => {
    const pk = mc.picks[x], c = pk === undefined ? '' : mc.feedback ? (pk === PGBY[x].ans ? 'ok' : 'no') : 'ans';
    return `<button class="dot ${c} ${j === mc.i ? 'cur' : ''}" data-act="mcjump" data-j="${j}" aria-label="Soal ${j + 1}${c ? ', sudah dijawab' : ''}" ${j === mc.i ? 'aria-current="step"' : ''}></button>`;
  }).join('');
  const opts = q.opts.map((o, k) => {
    let cls = '', mark = 'ABCD'[k];
    if (show) { if (k === q.ans) { cls = 'right'; mark = '✓'; } else if (k === p) { cls = 'wrong'; mark = '✕'; } }
    else if (!mc.feedback && k === p) cls = 'sel';
    return `<button class="opt ${cls}" data-act="mcpick" data-k="${k}" ${show ? 'disabled' : ''}><span class="k">${mark}</span><span class="t">${inl(o)}</span></button>`;
  }).join('');
  return `<div class="mc-run">
    <div class="mc-head"><button class="btn small" data-act="mcquit">Keluar</button><b>Soal ${mc.i + 1} dari ${n}</b><span class="chip">${esc(q.topik)}</span><span class="spacer"></span><span class="muted">${mc.feedback ? 'Latihan' : 'Ujian'}</span></div>
    <div class="dots ${n > 60 ? 'dense' : ''}">${dots}</div>
    <div class="card mc-q"><div class="prose">${marked.parse(q.q)}</div><div class="opts">${opts}</div>
      ${show ? `<div class="feedback ${p === q.ans ? 'ok' : 'no'}"><b>${p === q.ans ? 'Benar.' : 'Kurang tepat. Jawaban yang benar: ' + 'ABCD'[q.ans] + '.'}</b> ${inl(q.e)}</div>` : ''}</div>
    <div class="mc-actions"><button class="btn" data-act="mcprev" ${mc.i ? '' : 'disabled'}>Sebelumnya</button><span class="spacer"></span>
      ${last ? '<button class="btn primary" data-act="mcfinish">Selesai</button>' : `<button class="btn ${answered ? 'primary' : ''}" data-act="mcnext">${answered ? 'Berikutnya' : 'Lewati'}</button>`}</div>
    <p class="keys" style="margin-top:12px"><kbd>1</kbd>–<kbd>4</kbd> atau <kbd>A</kbd>–<kbd>D</kbd> memilih jawaban, <kbd>Enter</kbd> lanjut, <kbd>←</kbd> kembali</p></div>`;
}

function mcFinish() {
  let ok = 0;
  mc.items.forEach(id => {
    const q = PGBY[id], p = mc.picks[id];
    if (p === q.ans) ok++;
    if (!mc.feedback && p !== undefined) store.pg[id] = p === q.ans ? 'ok' : 'no';
  });
  store.mc.push({ date: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }), n: mc.items.length, ok, exam: !mc.feedback });
  if (store.mc.length > 20) store.mc.shift();
  save();
  mc.phase = 'result';
}

function mcResult() {
  const rows = mc.items.map(id => ({ q: PGBY[id], p: mc.picks[id] }));
  const n = rows.length, ok = rows.filter(r => r.p === r.q.ans).length, skip = rows.filter(r => r.p === undefined).length;
  const miss = rows.filter(r => r.p !== r.q.ans), score = pct(ok, n);
  const by = {};
  rows.forEach(r => { const b = by[r.q.topik] || (by[r.q.topik] = { n: 0, ok: 0 }); b.n++; if (r.p === r.q.ans) b.ok++; });
  const verdict = score >= 85 ? 'Sudah kuat. Soal ujian dengan pola seperti ini seharusnya aman.'
    : score >= 60 ? 'Cukup baik. Ulangi soal yang salah, lalu coba sesi baru.'
      : 'Masih banyak celah. Baca lagi bab terkait di materi, lalu ulangi soal yang salah.';
  return `<div class="card" style="text-align:center">
    <div class="result-big">${ok}<span class="muted" style="font-size:.5em">/${n}</span></div>
    <p style="margin:8px 0 0;font-weight:650">${score}% benar${skip ? `, ${skip} dilewati` : ''}</p>
    <p class="muted" style="margin:6px auto 16px;max-width:46ch">${verdict}</p>
    <div class="row" style="justify-content:center">${miss.length ? `<button class="btn primary" data-act="mcretry">Ulangi ${miss.length} soal yang salah</button>` : ''}<button class="btn ${miss.length ? '' : 'primary'}" data-act="mcnew">Sesi baru</button></div></div>
  <div class="card" style="margin-top:14px"><h3 style="margin:0 0 6px">Per topik</h3>
    ${Object.entries(by).map(([t, b]) => `<div class="brk"><span>${esc(t)}</span><div class="bar"><i style="width:${pct(b.ok, b.n)}%"></i></div><span class="n">${b.ok}/${b.n}</span></div>`).join('')}</div>
  ${miss.length ? `<h3 style="margin:22px 0 4px">Tinjau soal yang salah</h3>${miss.map(({ q, p }) => `<details class="miss"><summary><span class="num">${parseInt(q.id.slice(1), 10)}</span><span>${esc(plain(q.q).slice(0, 120))}</span></summary>
      <div><div class="prose">${marked.parse(q.q)}</div>
      <p style="margin:8px 0 4px"><b>Jawabanmu:</b> ${p === undefined ? '<span class="muted">dilewati</span>' : 'ABCD'[p] + '. ' + inl(q.opts[p])}</p>
      <p style="margin:4px 0"><b>Jawaban benar:</b> ${'ABCD'[q.ans]}. ${inl(q.opts[q.ans])}</p>
      <div class="feedback ok">${inl(q.e)}</div></div></details>`).join('')}` : ''}`;
}

function mcDraw(top) {
  const box = $('#mc'); if (!box) return;
  document.body.classList.toggle('in-session', mc.phase === 'run');
  box.innerHTML = mc.phase === 'run' ? mcRun() : mc.phase === 'result' ? mcResult() : mcSetup();
  $$('.prose', box).forEach(p => enhance(p));
  if (top) window.scrollTo(0, 0);
  if (mc.phase === 'run' && mc.feedback && mc.picks[mc.items[mc.i]] !== undefined) $('.mc-actions .btn.primary', box)?.focus({ preventScroll: true });
}
function pgBody() { later(() => mcDraw(false)); return '<div id="mc"></div>'; }
function goPg() { if (location.hash === '#/latihan/pg') route(); else location.hash = '#/latihan/pg'; }

function isianBody() {
  const topics = ['Semua', ...new Set(D.bank.isian.map(q => q.topik))];
  const list = D.bank.isian.filter(q => lat.isianTopic === 'Semua' || q.topik === lat.isianTopic);
  const ok = Object.values(store.isian).filter(v => v === 'ok').length, no = Object.values(store.isian).filter(v => v === 'no').length;
  return `<div class="row" style="margin-bottom:10px">${topics.map(t => `<button class="chip ${lat.isianTopic === t ? 'on' : ''}" data-act="itopic" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
  <p class="muted">Benar ${ok} · Salah ${no} · Belum ${D.bank.isian.length - ok - no} (seluruh topik)</p>
  ${list.map(q => `<div class="card q-item ${store.isian[q.id] || ''}" id="q-${q.id}">
    <div class="head"><span class="num">${q.id}</span><span class="chip">${esc(q.topik)}</span><span class="lv">${['', 'hafalan', 'pemahaman', 'penerapan'][q.level]}</span></div>
    <p style="margin:8px 0">${esc(q.q)}</p>
    <button class="btn small" data-act="qshow" data-id="${q.id}">Lihat jawaban</button>
    <div class="ans"><b>Jawaban:</b> ${esc(q.a)}<br><span class="muted">${esc(q.e)}</span>
      <div class="row" style="margin-top:10px"><button class="btn small good" data-act="imark" data-id="${q.id}" data-v="ok">Tadi benar</button><button class="btn small bad" data-act="imark" data-id="${q.id}" data-v="no">Tadi salah</button></div></div></div>`).join('')}`;
}
function taskDone(id) { return store.tasks[id] ? `<button class="btn small" data-act="tdone" data-id="${id}">Selesai (batalkan)</button>` : `<button class="btn small primary" data-act="tdone" data-id="${id}">Tandai selesai</button>`; }
function codingBody() {
  return D.bank.coding.map(c => `<div class="card q-item" style="margin-bottom:18px" id="t-${c.id}">
    <div class="head"><span class="num">${c.id}</span><b>${esc(c.judul)}</b><span class="chip">${c.waktu} menit</span><span class="lv">${esc(c.topik)}</span></div>
    ${md(c.soal)}<h4>Main.java</h4>${codeBox(c.main)}<h4>Output yang diharapkan</h4><div class="out">${esc(c.expected)}</div>
    <textarea placeholder="Tulis jawabanmu di sini (hanya untuk latihan, tidak disimpan)"></textarea>
    <div class="row" style="margin-top:10px"><button class="btn small" data-act="treveal" data-id="${c.id}">Lihat solusi</button>${taskDone(c.id)}</div>
    <div class="reveal" id="rv-${c.id}"><p class="muted"><b>Petunjuk:</b> ${esc(c.hint)}</p>${fileViewer('c-' + c.id, c.solusi)}<p class="muted">${esc(c.smells)}</p></div></div>`).join('');
}
function refactorBody() {
  return D.bank.refactor.map(r => `<div class="card q-item" style="margin-bottom:18px" id="t-${r.id}">
    <div class="head"><span class="num">${r.id}</span><b>${esc(r.judul)}</b><span class="chip">${r.waktu} menit</span></div>
    <p class="muted">Temukan smell, tentukan teknik, lalu tulis ulang kodenya. Output harus tetap sama.</p>
    ${fileViewer('ro-' + r.id, r.orig)}<h4>Output yang harus tetap sama</h4><div class="out">${esc(r.before)}</div>
    <textarea placeholder="Daftar smell, lokasi, dan rencana refactoring-mu (hanya latihan)"></textarea>
    <div class="row" style="margin-top:10px"><button class="btn small" data-act="treveal" data-id="${r.id}">Lihat kunci</button>${taskDone(r.id)}</div>
    <div class="reveal" id="rv-${r.id}"><p><b>Smell:</b> ${r.smells.map(s => `<span class="chip">${esc(s)}</span>`).join(' ')}</p><p class="muted"><b>Petunjuk:</b> ${esc(r.petunjuk)}</p>${md(r.kunci)}<h4>Kode hasil refactoring</h4>${fileViewer('rs-' + r.id, r.sol)}</div></div>`).join('');
}
function diagramBody() {
  return D.bank.diagram.map(d => `<div class="card q-item" style="margin-bottom:18px" id="t-${d.id}">
    <div class="head"><span class="num">${d.id}</span><b>${esc(d.judul)}</b><span class="chip">${esc(d.jenis)}</span></div>
    ${md(d.soal)}<div class="row"><button class="btn small" data-act="treveal" data-id="${d.id}" data-diagram="1">Lihat jawaban</button><a class="btn small" href="#/diagram">Coba di playground</a>${taskDone(d.id)}</div>
    <div class="reveal" id="rv-${d.id}"><div class="mermaid-box" id="dg-${d.id}"></div>${codeBox(d.mmd, 'mermaid')}<p class="muted"><b>Catatan:</b> ${esc(d.catatan)}</p></div></div>`).join('');
}

/* ====================================================== playground */
const TEMPLATES = {
  'Pewarisan': 'classDiagram\n    class Hewan {\n        <<abstract>>\n        -String nama\n        +suara()* String\n    }\n    class Kucing {\n        +suara() String\n    }\n    class Anjing {\n        +suara() String\n    }\n    Hewan <|-- Kucing\n    Hewan <|-- Anjing',
  'Interface': 'classDiagram\n    class Pembayaran {\n        <<interface>>\n        +bayar(int) void\n    }\n    class Tunai\n    class Kartu\n    Pembayaran <|.. Tunai\n    Pembayaran <|.. Kartu\n    Kasir ..> Pembayaran',
  'Relasi': 'classDiagram\n    class Order\n    class OrderLine\n    class Customer\n    class Tim\n    class Pemain\n    Customer "1" --> "*" Order\n    Order "1" *-- "1..*" OrderLine\n    Tim "1" o-- "*" Pemain',
  'Enum dan record': 'classDiagram\n    class Status {\n        <<enumeration>>\n        BARU\n        SELESAI\n    }\n    class Titik {\n        <<record>>\n        int x\n        int y\n    }\n    class Tugas {\n        -String judul\n        -Status status\n    }\n    Tugas --> Status\n    Tugas --> Titik',
};
const CHEAT = [['Pewarisan', 'A <|-- B', 'B turunan A'], ['Implementasi interface', 'A <|.. B', 'B implements A'], ['Asosiasi', 'A --> B', 'A menyimpan B'], ['Dependensi', 'A ..> B', 'A hanya memakai B'], ['Agregasi', 'A o-- B', 'B bisa hidup tanpa A'], ['Komposisi', 'A *-- B', 'B ikut hilang dengan A'], ['Multiplicity', 'A "1" --> "*" B', 'satu A banyak B'], ['Stereotip', '<<interface>>  <<abstract>>  <<enumeration>>  <<record>>', 'di dalam kelas'], ['Visibilitas', '+ public   - private   # protected', 'sebelum nama'], ['Method abstrak', '+hitung()* int', 'tanda * di akhir']];
function pgView() {
  later(() => pgDraw());
  return `<h1 class="view-title">Playground Diagram</h1><p class="view-sub">Ketik kode Mermaid di kiri, hasilnya langsung tampil di kanan. Pakai untuk latihan menggambar class diagram dari kode.</p>
  <div class="row" style="margin-bottom:10px">${Object.keys(TEMPLATES).map(t => `<button class="chip" data-act="pgtpl" data-t="${esc(t)}">${esc(t)}</button>`).join('')}<span class="spacer"></span><button class="btn small" data-act="pgsvg">Unduh SVG</button></div>
  <div class="pg"><textarea id="pg-src" spellcheck="false">${esc(sessionStorage.getItem('pg') || TEMPLATES['Pewarisan'])}</textarea><div class="mermaid-box" id="pg-out"></div></div>
  <details class="fold" style="margin-top:16px"><summary>Contekan sintaks</summary><div><table class="prose" style="display:table;width:100%"><tbody>${CHEAT.map(([a, b, c]) => `<tr><td>${a}</td><td><code>${esc(b)}</code></td><td>${c}</td></tr>`).join('')}</tbody></table></div></details>`;
}
let pgTimer;
function pgDraw() { const s = $('#pg-src'); if (!s) return; sessionStorage.setItem('pg', s.value); drawMermaid($('#pg-out'), s.value); }

/* ====================================================== ujian */
let exam = null, examTick = null;
function examView() {
  later(() => examDraw());
  return `<h1 class="view-title">Simulasi Ujian</h1><p class="view-sub">Soal diacak dari bank: 10 isian, 1 coding, 1 refactoring, 1 class diagram. Waktu 90 menit. Jawab di kolom yang tersedia, lalu nilai dirimu sendiri dengan kunci.</p><div id="exam"></div>`;
}
function examStart() {
  exam = {
    start: Date.now(), limit: 90 * 60, phase: 'run',
    isian: sample(D.bank.isian, 10), coding: sample(D.bank.coding, 1)[0], refactor: sample(D.bank.refactor, 1)[0], diagram: sample(D.bank.diagram, 1)[0],
    ans: {}, score: {},
  };
  clearInterval(examTick);
  examTick = setInterval(() => {
    const t = $('#timer'); if (!t || !exam || exam.phase !== 'run') { return; }
    const left = Math.max(0, exam.limit - Math.floor((Date.now() - exam.start) / 1000));
    t.textContent = fmt(left); t.classList.toggle('low', left < 300);
    if (!left) { exam.phase = 'grade'; examDraw(); }
  }, 1000);
}
const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
function examDraw() {
  const box = $('#exam'); if (!box) return;
  if (!exam) {
    const last = store.exams.slice(-5).reverse();
    box.innerHTML = `<div class="card"><p>Siapkan kertas atau editor. Tutup materi. Timer berjalan begitu kamu menekan mulai.</p><button class="btn primary" data-act="estart">Mulai ujian</button></div>
    ${last.length ? `<h3>Riwayat</h3><div class="card">${last.map(e => `<div class="row" style="padding:6px 0"><span>${esc(e.date)}</span><span class="spacer"></span><b>${e.total}</b></div>`).join('')}</div>` : ''}`;
    return;
  }
  const e = exam;
  const ta = (k, ph) => `<textarea data-ans="${k}" placeholder="${ph}">${esc(e.ans[k] || '')}</textarea>`;
  if (e.phase === 'run') {
    const left = Math.max(0, e.limit - Math.floor((Date.now() - e.start) / 1000));
    box.innerHTML = `<div class="card row"><div class="timer" id="timer">${fmt(left)}</div><span class="spacer"></span><button class="btn primary" data-act="efinish">Selesai, lihat kunci</button></div>
    <h2>A. Isian (40%)</h2>${e.isian.map((q, i) => `<div class="card" style="margin-bottom:10px"><b>${i + 1}.</b> ${esc(q.q)}${ta('i' + i, 'Jawabanmu')}</div>`).join('')}
    <h2>B. Coding (20%): ${esc(e.coding.judul)}</h2><div class="card">${md(e.coding.soal)}${codeBox(e.coding.main)}<div class="out">${esc(e.coding.expected)}</div>${ta('c', 'Tulis kode')}</div>
    <h2>C. Refactoring (25%): ${esc(e.refactor.judul)}</h2><div class="card">${fileViewer('xe-r', e.refactor.orig)}<div class="out">${esc(e.refactor.before)}</div>${ta('r', 'Smell, lokasi, alasan, teknik, dan kode hasil refactoring')}</div>
    <h2>D. Class diagram (15%): ${esc(e.diagram.judul)}</h2><div class="card">${md(e.diagram.soal)}${ta('d', 'Tulis diagram (Mermaid) atau sketsa deskripsinya')}</div>`;
    $$('#exam .prose').forEach(p => enhance(p));
    return;
  }
  if (e.phase === 'grade') {
    box.innerHTML = `<div class="card"><b>Waktu selesai.</b> Cocokkan jawabanmu dengan kunci, lalu beri nilai sendiri jujur-jujuran.</div>
    <h2>A. Isian</h2>${e.isian.map((q, i) => `<div class="card" style="margin-bottom:10px"><b>${i + 1}.</b> ${esc(q.q)}<div class="out">Jawabanmu: ${esc(e.ans['i' + i] || '(kosong)')}</div><div class="ans" style="display:block;border-left:4px solid var(--good);padding:8px 14px;background:var(--panel-2);border-radius:8px"><b>Kunci:</b> ${esc(q.a)}</div>
      <label><input type="checkbox" data-sc="i${i}" ${e.score['i' + i] ? 'checked' : ''}> jawabanku benar</label></div>`).join('')}
    <h2>B. Coding: ${esc(e.coding.judul)}</h2><div class="card"><div class="out">Jawabanmu:\n${esc(e.ans.c || '(kosong)')}</div>${fileViewer('xg-c', e.coding.solusi)}${scoreSel('c')}</div>
    <h2>C. Refactoring: ${esc(e.refactor.judul)}</h2><div class="card"><div class="out">Jawabanmu:\n${esc(e.ans.r || '(kosong)')}</div>${md(e.refactor.kunci)}${fileViewer('xg-r', e.refactor.sol)}${scoreSel('r')}</div>
    <h2>D. Diagram: ${esc(e.diagram.judul)}</h2><div class="card"><div class="out">Jawabanmu:\n${esc(e.ans.d || '(kosong)')}</div><div class="mermaid-box" id="xd"></div>${codeBox(e.diagram.mmd, 'mermaid')}<p class="muted">${esc(e.diagram.catatan)}</p>${scoreSel('d')}</div>
    <div class="row" style="margin:18px 0"><button class="btn primary" data-act="esave">Hitung nilai akhir</button></div>`;
    $$('#exam .prose').forEach(p => enhance(p));
    drawMermaid($('#xd'), e.diagram.mmd);
    return;
  }
  box.innerHTML = `<div class="card" style="text-align:center"><div class="result-big">${e.total}</div><p class="muted">Nilai akhir (isian ${e.parts.i}/40, coding ${e.parts.c}/20, refactoring ${e.parts.r}/25, diagram ${e.parts.d}/15)</p>
    <p>${e.total >= 80 ? 'Siap. Pertahankan ritme latihan.' : e.total >= 60 ? 'Cukup baik. Ulangi bagian dengan nilai terendah.' : 'Masih ada celah. Kembali ke kamus smell dan kasus, lalu coba lagi.'}</p>
    <div class="row" style="justify-content:center"><button class="btn primary" data-act="eagain">Ujian baru</button></div></div>`;
}
const scoreSel = k => `<div class="row" style="margin-top:10px"><label>Nilai dirimu: <select data-sc="${k}" style="width:auto">${[0, 25, 50, 75, 100].map(v => `<option value="${v}" ${(exam.score[k] || 0) == v ? 'selected' : ''}>${v}%</option>`).join('')}</select></label></div>`;

/* ====================================================== router */
let afterFns = [];
const later = fn => afterFns.push(fn);
const notFound = () => `<h1 class="view-title">Halaman tidak ditemukan</h1><p><a href="#/">Kembali ke beranda</a></p>`;
const ROUTES = [
  [/^#?\/?$/, home],
  [/^#\/materi$/, materiList],
  [/^#\/materi\/(\d+)$/, m => materiView(+m[1])],
  [/^#\/smell$/, smellView],
  [/^#\/kartu$/, flashView],
  [/^#\/tebak$/, () => { const v = quizView(); later(quizDraw); return v; }],
  [/^#\/kasus$/, () => kasusView('K1')],
  [/^#\/kasus\/(K\d)$/, m => kasusView(m[1])],
  [/^#\/latihan\/(\w+)$/, m => latihanView(m[1])],
  [/^#\/diagram$/, pgView],
  [/^#\/ujian$/, examView],
];
function route() {
  afterFns = [];
  document.body.classList.remove('nav-open', 'in-session');
  const h = location.hash || '#/';
  let html = null;
  for (const [re, fn] of ROUTES) { const m = h.match(re); if (m) { html = fn(m); break; } }
  $('#main').innerHTML = html ?? notFound();
  renderSide();
  window.scrollTo(0, 0);
  afterFns.forEach(f => f());
}

/* ====================================================== aksi (event delegation) */
document.addEventListener('click', ev => {
  const t = ev.target.closest('[data-act]'); if (!t) return;
  const a = t.dataset.act;
  if (a !== 'plan' && t.tagName === 'A') ev.preventDefault();
  switch (a) {
    case 'copy': navigator.clipboard?.writeText(t.parentElement.querySelector('code').textContent); toast('Kode disalin'); break;
    case 'theme': { const n = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', n); store.theme = n; save(); break; }
    case 'reset': if (confirm('Hapus semua progres belajar di peramban ini?')) { store = fresh(); save(); route(); } break;
    case 'goto': document.getElementById(t.dataset.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); break;
    case 'read': store.read[t.dataset.i] ? delete store.read[t.dataset.i] : store.read[t.dataset.i] = 1; save(); route(); break;
    case 'plan': store.plan[t.dataset.i] ? delete store.plan[t.dataset.i] : store.plan[t.dataset.i] = 1; save(); route(); break;
    case 'file': {
      const f = registry[t.dataset.grp][+t.dataset.i], host = $('#fv-' + t.dataset.grp);
      $$('.chip', host).forEach(c => c.classList.toggle('on', c === t));
      $('.fv-body', host).innerHTML = codeBox(f.code); break;
    }
    case 'smellcat': $$('[data-act=smellcat]').forEach(c => c.classList.toggle('on', c === t)); filterSmell(); break;
    case 'ftopic': flash.topic = t.dataset.t; flashReset(false); $$('[data-act=ftopic]').forEach(c => c.classList.toggle('on', c === t)); flashDraw(); break;
    case 'flip': flash.flip = !flash.flip; $('#flash').classList.toggle('flip', flash.flip); break;
    case 'fprev': if (flash.order.length) { flash.pos = (flash.pos - 1 + flash.order.length) % flash.order.length; flash.flip = false; flashDraw(); } break;
    case 'fshuf': flashReset(true); flashDraw(); break;
    case 'fmark': flashNext(t.dataset.v); break;
    case 'qpick': quiz.picked = +t.dataset.k; { const it = quiz.items[quiz.i]; if (it.opts[quiz.picked] === it.s) quiz.score++; else quiz.miss.push(it.s); } quizDraw(); break;
    case 'qnext': quiz.i++; quiz.picked = null; if (quiz.i >= 10) { quiz.done = true; store.quiz.plays++; store.quiz.best = Math.max(store.quiz.best, quiz.score); save(); } quizDraw(); break;
    case 'qagain': quizStart(); quizDraw(); break;
    case 'ktab': kasusTab[t.dataset.k] = t.dataset.t; $$('.tabs button').forEach(b => b.classList.toggle('on', b === t)); kasusDraw(t.dataset.k); break;
    case 'kreveal': kasusReveal[t.dataset.k] = true; kasusDraw(t.dataset.k); break;
    case 'kdone': store.kasus[t.dataset.k] ? delete store.kasus[t.dataset.k] : store.kasus[t.dataset.k] = 1; save(); route(); break;
    case 'menu': document.body.classList.toggle('nav-open'); break;
    case 'mcquick': Object.assign(mc, { topics: new Set(), pool: 'prio', n: 10, feedback: true }); if (mcStart()) goPg(); break;
    case 'mcgo': mc.topics = new Set([t.dataset.t]); mc.phase = 'setup'; goPg(); break;
    case 'mctopic':
      if (t.dataset.t === 'Semua') mc.topics.clear(); else mc.topics.has(t.dataset.t) ? mc.topics.delete(t.dataset.t) : mc.topics.add(t.dataset.t);
      mcDraw(); break;
    case 'mcpool': mc.pool = t.dataset.v; mcDraw(); break;
    case 'mcn': mc.n = t.dataset.v === 'all' ? 'all' : +t.dataset.v; mcDraw(); break;
    case 'mcmode': mc.feedback = t.dataset.v === 'latihan'; mcDraw(); break;
    case 'mcstart': if (mcStart()) mcDraw(true); break;
    case 'mcpick': {
      const id = mc.items[mc.i], q = PGBY[id], k = +t.dataset.k;
      if (mc.feedback && mc.picks[id] !== undefined) break;
      mc.picks[id] = k;
      if (mc.feedback) { store.pg[id] = k === q.ans ? 'ok' : 'no'; save(); }
      mcDraw(); break;
    }
    case 'mcjump': mc.i = +t.dataset.j; mcDraw(true); break;
    case 'mcprev': if (mc.i > 0) { mc.i--; mcDraw(true); } break;
    case 'mcnext': if (mc.i < mc.items.length - 1) { mc.i++; mcDraw(true); } break;
    case 'mcfinish': {
      const open = mc.items.filter(id => mc.picks[id] === undefined).length;
      if (open && !confirm(`${open} soal belum dijawab dan dihitung salah. Selesai sekarang?`)) break;
      mcFinish(); mcDraw(true); break;
    }
    case 'mcquit':
      if (!mc.feedback && Object.keys(mc.picks).length && !confirm('Keluar dari sesi ujian? Jawabanmu di sesi ini tidak disimpan.')) break;
      mc.phase = 'setup'; mcDraw(true); break;
    case 'mcretry': {
      const ids = mc.items.filter(id => mc.picks[id] !== PGBY[id].ans);
      if (mcStart(ids)) mcDraw(true); break;
    }
    case 'mcnew': mc.phase = 'setup'; mcDraw(true); break;
    case 'mcwipe': if (confirm('Hapus hasil semua soal pilihan ganda?')) { store.pg = {}; save(); mcDraw(); } break;
    case 'itopic': lat.isianTopic = t.dataset.t; route(); break;
    case 'qshow': $('#q-' + t.dataset.id).classList.toggle('open'); break;
    case 'imark': store.isian[t.dataset.id] = t.dataset.v; save(); { const c = $('#q-' + t.dataset.id); c.classList.remove('ok', 'no'); c.classList.add(t.dataset.v); } break;
    case 'treveal': {
      const r = $('#rv-' + t.dataset.id); r.classList.toggle('open');
      if (r.classList.contains('open')) { if (t.dataset.diagram) { const d = D.bank.diagram.find(x => x.id === t.dataset.id); drawMermaid($('#dg-' + t.dataset.id), d.mmd); } $$('.prose', r).forEach(p => enhance(p)); }
      break;
    }
    case 'tdone': store.tasks[t.dataset.id] ? delete store.tasks[t.dataset.id] : store.tasks[t.dataset.id] = 1; save(); t.outerHTML = taskDone(t.dataset.id); break;
    case 'pgtpl': $('#pg-src').value = TEMPLATES[t.dataset.t]; pgDraw(); break;
    case 'pgsvg': { const svg = $('#pg-out svg'); if (!svg) break; const url = URL.createObjectURL(new Blob([svg.outerHTML], { type: 'image/svg+xml' })); const a2 = document.createElement('a'); a2.href = url; a2.download = 'diagram.svg'; a2.click(); URL.revokeObjectURL(url); break; }
    case 'estart': examStart(); examDraw(); break;
    case 'efinish': collectAns(); exam.phase = 'grade'; examDraw(); window.scrollTo(0, 0); break;
    case 'esave': examSave(); break;
    case 'eagain': exam = null; examDraw(); break;
  }
});
function collectAns() { $$('[data-ans]').forEach(t => { exam.ans[t.dataset.ans] = t.value; }); }
function examSave() {
  $$('[data-sc]').forEach(el => { exam.score[el.dataset.sc] = el.type === 'checkbox' ? (el.checked ? 1 : 0) : +el.value; });
  const i = Math.round(Object.keys(exam.score).filter(k => k[0] === 'i' && exam.score[k]).length * 4);
  const parts = { i, c: Math.round((exam.score.c || 0) * .2), r: Math.round((exam.score.r || 0) * .25), d: Math.round((exam.score.d || 0) * .15) };
  exam.parts = parts; exam.total = parts.i + parts.c + parts.r + parts.d; exam.phase = 'done';
  store.exams.push({ date: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }), total: exam.total }); save();
  examDraw();
}
document.addEventListener('input', ev => {
  if (ev.target.id === 'pg-src') { clearTimeout(pgTimer); pgTimer = setTimeout(pgDraw, 350); }
  if (ev.target.id === 'smell-q') filterSmell();
  if (ev.target.dataset && ev.target.dataset.ans && exam) exam.ans[ev.target.dataset.ans] = ev.target.value;
});
document.addEventListener('change', ev => {
  if (ev.target.id === 'f-new') { flash.onlyNew = ev.target.checked; flashReset(false); flashDraw(); }
});
document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape') document.body.classList.remove('nav-open');
  if (/INPUT|TEXTAREA|SELECT/.test(ev.target.tagName) || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  if (location.hash.startsWith('#/latihan/pg') && mc.phase === 'run') {
    const key = ev.key.length === 1 ? ev.key.toLowerCase() : ev.key;
    const k = key.length !== 1 ? -1 : '1234'.includes(key) ? '1234'.indexOf(key) : 'abcd'.indexOf(key);
    if (k >= 0) { ev.preventDefault(); $$('.mc-run .opt')[k]?.click(); }
    else if (key === 'ArrowLeft') $('[data-act=mcprev]')?.click();
    else if (key === 'ArrowRight') $('[data-act=mcnext]')?.click();
    else if (key === 'Enter' && ev.target.tagName !== 'BUTTON' && mc.picks[mc.items[mc.i]] !== undefined) $('[data-act=mcnext],[data-act=mcfinish]')?.click();
    return;
  }
  if (!location.hash.startsWith('#/kartu')) return;
  if (ev.key === ' ') { ev.preventDefault(); flash.flip = !flash.flip; $('#flash')?.classList.toggle('flip', flash.flip); }
  else if (ev.key === 'ArrowRight') flashNext('known');
  else if (ev.key === 'ArrowLeft') flashNext('again');
});
$('#menu-btn').addEventListener('click', () => document.body.classList.toggle('nav-open'));
$('#scrim').addEventListener('click', () => document.body.classList.remove('nav-open'));
window.addEventListener('hashchange', route);
route();
})();
