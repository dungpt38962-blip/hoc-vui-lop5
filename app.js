/* Học Vui Lớp 5 – phần điều khiển */
{
const MON = window.MON, HV = window.HV;
const app = document.getElementById('app');
const modal = document.getElementById('modal'), dlg = document.getElementById('dlg');
const KEY = 'hocvui5_v1';
let S = { name: '', prog: {}, last: -1, sound: true, voice: true, seen: false };
try { const t = localStorage.getItem(KEY); if (t) S = { ...S, ...JSON.parse(t) }; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
window.claude?.hot?.snapshot?.(() => S);

/* ---------- biểu tượng ---------- */
const sv = (p, v = '0 0 24 24') => `<svg class="ico" viewBox="${v}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  back: sv('<path d="M15 5l-7 7 7 7"/>'),
  home: sv('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>'),
  speak: sv('<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/>'),
  bulb: sv('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>'),
  play: sv('<path d="M7 4l13 8-13 8z" fill="currentColor"/>'),
  gear: sv('<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>'),
  help: sv('<circle cx="12" cy="12" r="9.5"/><path d="M9.3 9.3a2.8 2.8 0 015.3 1.1c0 1.9-2.6 2.3-2.6 4"/><circle cx="12" cy="17.6" r=".6" fill="currentColor"/>'),
  pencil: sv('<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>'),
  eraser: sv('<path d="M8 20h12"/><path d="M4 15l9-9 6 6-7 7H8z"/>'),
  undo: sv('<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 010 10h-3"/>'),
  trash: sv('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
  next: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  again: sv('<path d="M4 4v6h6"/><path d="M5 10a8 8 0 112 7"/>'),
};
const STAR = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.1l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="${on ? '#ffc21a' : '#e3e6f2'}" stroke="${on ? '#e09b00' : '#cfd4e6'}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
const OWL = (cls = '') => `<svg class="owl ${cls}" viewBox="0 0 200 210" aria-hidden="true">
  <ellipse cx="100" cy="202" rx="56" ry="7" fill="rgba(0,0,0,.12)"/>
  <path d="M46 60 L58 22 L80 48 Z" fill="#e8920c"/><path d="M154 60 L142 22 L120 48 Z" fill="#e8920c"/>
  <ellipse cx="100" cy="122" rx="70" ry="76" fill="#ffb21c"/>
  <ellipse cx="36" cy="132" rx="16" ry="38" fill="#ec9310" transform="rotate(14 36 132)"/>
  <ellipse cx="164" cy="132" rx="16" ry="38" fill="#ec9310" transform="rotate(-14 164 132)"/>
  <ellipse cx="100" cy="146" rx="44" ry="46" fill="#ffe6a6"/>
  <path d="M78 136q8 6 16 0M106 136q8 6 16 0M86 156q8 6 16 0M100 170q8 6 16 0M74 166q6 5 12 0" stroke="#f2c766" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="70" cy="94" r="29" fill="#fff"/><circle cx="130" cy="94" r="29" fill="#fff"/>
  <g class="eye"><circle cx="73" cy="96" r="14" fill="#1b2140"/><circle cx="78" cy="90" r="5" fill="#fff"/></g>
  <g class="eye"><circle cx="127" cy="96" r="14" fill="#1b2140"/><circle cx="132" cy="90" r="5" fill="#fff"/></g>
  <path d="M90 116 L110 116 L100 132 Z" fill="#ff6a3d"/>
  <ellipse cx="52" cy="118" rx="9" ry="5" fill="#ff8fa0" opacity=".7"/><ellipse cx="148" cy="118" rx="9" ry="5" fill="#ff8fa0" opacity=".7"/>
  <path d="M80 196 l-6 8 M88 196 v9 M120 196 l6 8 M112 196 v9" stroke="#ff6a3d" stroke-width="5" stroke-linecap="round"/>
  <path d="M60 46 L100 30 L140 46 L100 62 Z" fill="#1b2140"/><path d="M78 52 v12 q22 10 44 0 v-12" fill="#1b2140"/>
  <path d="M140 46 v22" stroke="#ffc21a" stroke-width="3"/><circle cx="140" cy="70" r="5" fill="#ffc21a"/>
</svg>`;

/* ---------- tiện ích ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const monOf = id => MON.find(m => m.bai.some(b => b.id === id));
const baiOf = id => { for (const m of MON) { const b = m.bai.find(x => x.id === id); if (b) return b; } };
const setC = m => { document.documentElement.style.setProperty('--c', m.mau); document.documentElement.style.setProperty('--cbg', m.nen); };
const starsOf = id => S.prog[id]?.stars || 0;
const totalStars = () => Object.values(S.prog).reduce((a, p) => a + (p.stars || 0), 0);
const nextIn = m => m.bai.find(b => !S.prog[b.id]) || null;
function nextRoute(fromIdx = S.last) {
  for (let k = 1; k <= MON.length; k++) { const m = MON[(fromIdx + k + MON.length) % MON.length]; const b = nextIn(m); if (b) return { m, b }; }
  return null;
}
function parseNum(s) {
  s = String(s || '').trim().replace(/\s|\u00a0/g, '').replace(/[−–]/g, '-');
  if (!s) return NaN;
  if (s.includes('/')) { const [a, b] = s.split('/'); return parseNum(a) / parseNum(b); }
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  return /^-?\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
}
const near = (x, a) => Math.abs(x - a) < 1e-6 * Math.max(1, Math.abs(a));
const sayText = html => {
  const d = document.createElement('div'); d.innerHTML = html;
  d.querySelectorAll('.fr').forEach(e => e.replaceWith(' ' + e.dataset.s + ' '));
  d.querySelectorAll('svg,.sodo').forEach(e => e.remove());
  return d.textContent.replace(/___/g, ' chỗ trống ').replace(/…/g, ' bao nhiêu ').replace(/×/g, ' nhân ').replace(/ : /g, ' chia ').replace(/ − /g, ' trừ ')
    .replace(/cm³/g, ' xăng-ti-mét khối').replace(/dm³/g, ' đề-xi-mét khối').replace(/m³/g, ' mét khối').replace(/cm²/g, ' xăng-ti-mét vuông').replace(/dm²/g, ' đề-xi-mét vuông').replace(/m²/g, ' mét vuông')
    .replace(/km\/giờ/g, ' ki-lô-mét một giờ').replace(/m\/phút/g, ' mét một phút').replace(/m\/giây/g, ' mét một giây').replace(/%/g, ' phần trăm');
};
function speak(html) {
  try {
    if (!S.voice || !window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(sayText(html)); u.lang = 'vi-VN'; u.rate = 0.95;
    const v = speechSynthesis.getVoices().find(x => /^vi/i.test(x.lang)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) {}
}
let AC;
function tone(kind) {
  if (!S.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const seq = { ok: [[660, 0], [880, .11]], bad: [[220, 0], [180, .14]], tap: [[520, 0]], win: [[523, 0], [659, .12], [784, .24], [1047, .38]] }[kind];
    for (const [f, t] of seq) {
      const o = AC.createOscillator(), g = AC.createGain(); o.type = kind === 'bad' ? 'triangle' : 'sine'; o.frequency.value = f;
      const s = AC.currentTime + t; g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(kind === 'tap' ? .06 : .22, s + .02); g.gain.exponentialRampToValueAtTime(0.0001, s + (kind === 'tap' ? .08 : .3));
      o.connect(g).connect(AC.destination); o.start(s); o.stop(s + .35);
    }
  } catch (e) {}
}
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.getElementById('confetti'), c = cv.getContext('2d'), dpr = devicePixelRatio || 1;
  cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; c.scale(dpr, dpr);
  const col = ['#ffc21a', '#ff5468', '#2443d6', '#11995a', '#ff7a00', '#8a4fdc'];
  const ps = Array.from({ length: 140 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 4, c: col[Math.random() * col.length | 0], a: Math.random() * 6 }));
  let t = 0;
  const step = () => { c.clearRect(0, 0, innerWidth, innerHeight); for (const p of ps) { p.vy += .35; p.x += p.vx; p.y += p.vy; p.a += .2; c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.fillStyle = p.c; c.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); c.restore(); } if (++t < 150) requestAnimationFrame(step); else c.clearRect(0, 0, innerWidth, innerHeight); };
  step();
}

/* ---------- hộp thoại ---------- */
function openDlg(html, onBind) { dlg.innerHTML = html; modal.classList.add('show'); onBind && onBind(dlg); const f = dlg.querySelector('input[type=text],button'); f && f.focus(); }
const closeDlg = () => modal.classList.remove('show');
modal.addEventListener('click', e => { if (e.target === modal && !modal.dataset.lock) closeDlg(); });
function ask(text, yes, no) {
  return new Promise(r => openDlg(`<h2>${text}</h2><div class="row"><button class="btn ghost" data-a="0">${no}</button><button class="btn go" data-a="1">${yes}</button></div>`, d => d.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { closeDlg(); r(b.dataset.a === '1'); })));
}
const HELP_STEPS = [
  ['Chọn môn học', 'Bấm <b>Học tiếp</b> để Cú Bông chọn bài, hoặc bấm vào một môn để tự chọn bài.'],
  ['Đọc Ghi nhớ và xem làm mẫu', 'Đọc phần Ghi nhớ, bấm <b>Xem bước tiếp</b> để xem từng bước giải bài mẫu. Bấm nút loa để nghe đọc.'],
  ['Viết đáp án', 'Dùng <b>bút Apple Pencil viết thẳng vào ô trả lời</b>, iPad sẽ tự đổi thành chữ số. Hoặc bấm các phím số to bên dưới. Bài chọn đáp án thì chạm vào đáp án.'],
  ['Tính trên giấy nháp', 'Bên phải (hoặc bên dưới) có <b>giấy nháp kẻ ô li</b>: viết, đặt tính bằng bút hoặc ngón tay. Có bút đỏ, tẩy và nút xoá.'],
  ['Kiểm tra', 'Bấm <b>Kiểm tra</b>. Sai lần đầu, Cú Bông gợi ý để con làm lại. Sai lần hai, Cú Bông chỉ lời giải.'],
  ['Sang môn khác', 'Làm xong một bài, con nhận sao rồi bấm <b>Sang môn tiếp</b> để học môn khác. Mỗi ngày cố gắng học đủ 5 môn nhé!'],
];
function showHelp() {
  openDlg(`<h2>Cách học với Cú Bông</h2>${HELP_STEPS.map((s, i) => `<div class="step" style="margin:12px 0"><span>${i + 1}</span><div><b>${s[0]}</b><br>${s[1]}</div></div>`).join('')}<div class="row"><button class="btn go" id="hOk">Con hiểu rồi!</button></div>`, d => d.querySelector('#hOk').onclick = () => { S.seen = true; save(); closeDlg(); });
}
function showSettings(first) {
  openDlg(`<h2>${first ? 'Chào con! Con tên là gì?' : 'Cài đặt'}</h2>
    <label for="tenHS">Tên của con</label><input type="text" id="tenHS" maxlength="30" autocomplete="off" value="${esc(S.name)}" placeholder="Ví dụ: Bông">
    ${first ? '' : `<div class="sw"><span>Âm thanh khi làm đúng, sai</span><input type="checkbox" id="amThanh" ${S.sound ? 'checked' : ''}></div>
    <div class="sw"><span>Đọc to câu hỏi khi bấm nút loa</span><input type="checkbox" id="docTo" ${S.voice ? 'checked' : ''}></div>
    <div class="sw"><span>Xoá toàn bộ kết quả để học lại từ đầu</span><button class="btn ghost danger" id="xoaKQ">Xoá</button></div>`}
    <div class="row"><button class="btn go" id="sOk">${first ? 'Bắt đầu học' : 'Xong'}</button></div>`, d => {
    const done = () => { S.name = d.querySelector('#tenHS').value.trim(); if (!first) { S.sound = d.querySelector('#amThanh').checked; S.voice = d.querySelector('#docTo').checked; } save(); closeDlg(); home(); if (first && !S.seen) showHelp(); };
    d.querySelector('#sOk').onclick = done;
    d.querySelector('#tenHS').onkeydown = e => { if (e.key === 'Enter') done(); };
    const x = d.querySelector('#xoaKQ');
    if (x) x.onclick = async () => { closeDlg(); if (await ask('Xoá hết sao và kết quả đã làm?', 'Xoá hết', 'Không xoá')) { S.prog = {}; S.last = -1; save(); home(); } };
  });
}

/* ---------- TRANG CHỦ ---------- */
function home() {
  window.speechSynthesis?.cancel?.();
  setC(MON[0]);
  const r = nextRoute(), td = today();
  const doneToday = m => m.bai.some(b => S.prog[b.id]?.ts === td);
  const nDone = MON.filter(doneToday).length;
  app.innerHTML = `
  <header class="hero"><div class="wrap" style="padding-bottom:0">
    <div class="hero-top"><div class="brand"><i>5</i>Học Vui Lớp 5</div><span class="sp"></span>
      <span class="stars-pill">${STAR(1)}${totalStars()}</span>
      <button class="round" id="bHelp" aria-label="Hướng dẫn">${I.help}</button>
      <button class="round" id="bSet" aria-label="Cài đặt">${I.gear}</button></div>
    <div class="hero-in">
      <div>
        <p class="hi">Chào ${esc(S.name || 'con')}!</p>
        <h1>Hôm nay mình học gì nào?</h1>
        <p class="sub">Làm xong một bài của môn này, Cú Bông sẽ dẫn con sang môn tiếp theo.</p>
        ${r ? `<button class="btn go big" id="bNext">${I.play}<span>Học tiếp: ${r.m.ten} – ${r.b.ten}</span></button>` : `<button class="btn go big" id="bAll">Con đã học hết các bài! Ôn lại Toán</button>`}
        <div class="today"><b>Hôm nay: ${nDone}/${MON.length} môn</b>${MON.map(m => `<span class="dot ${doneToday(m) ? 'done' : ''}"><i></i>${m.ten}</span>`).join('')}</div>
      </div>
      <div class="hero-art">${OWL()}</div>
    </div></div></header>
  <main class="wrap">
    <h2 class="sec">Các môn học</h2>
    <div class="mons">${MON.map(m => { const d = m.bai.filter(b => S.prog[b.id]).length, st = m.bai.reduce((a, b) => a + starsOf(b.id), 0);
      return `<button class="mon" style="--c:${m.mau};--cbg:${m.nen}" data-mon="${m.id}"><span class="mi">${m.kihieu}</span><b>${m.ten}</b><small>${m.sach}</small><span class="bar"><i style="width:${Math.round(d / m.bai.length * 100)}%"></i></span><span class="cnt">Đã học ${d}/${m.bai.length} bài · ${st} sao</span></button>`; }).join('')}</div>
    <section class="howto" aria-label="Cách học">${HELP_STEPS.slice(0, 4).map((s, i) => `<div class="step"><span>${i + 1}</span><div><b>${s[0]}</b><br>${s[1]}</div></div>`).join('')}</section>
    <p class="foot">Bài học bám theo mục lục Vở bài tập lớp 5 (NXB Giáo dục Việt Nam). Câu hỏi được soạn mới để luyện tập; môn Toán đổi số mỗi lần làm. Kết quả lưu trên chính chiếc máy này.</p>
  </main>`;
  app.querySelector('#bHelp').onclick = showHelp;
  app.querySelector('#bSet').onclick = () => showSettings(false);
  const bn = app.querySelector('#bNext'); if (bn) bn.onclick = () => hoc(r.b.id);
  const ba = app.querySelector('#bAll'); if (ba) ba.onclick = () => hoc('t75');
  app.querySelectorAll('[data-mon]').forEach(b => b.onclick = () => monView(b.dataset.mon));
  scrollTo(0, 0);
}

/* ---------- DANH SÁCH BÀI CỦA MÔN ---------- */
function monView(id) {
  const m = MON.find(x => x.id === id); setC(m);
  const nx = nextIn(m); let cd = '', rows = '';
  for (const b of m.bai) {
    if (b.chude !== cd) { cd = b.chude; rows += `<h3 class="cd">${cd}</h3>`; }
    const st = starsOf(b.id), dn = !!S.prog[b.id];
    rows += `<button class="li ${nx === b ? 'next' : ''}" data-b="${b.id}"><span class="no">${b.so}</span><span class="tt">${b.ten}${nx === b ? '<span class="tag">Học tiếp</span>' : ''}</span><span class="st" aria-label="${st} sao">${dn ? STAR(st > 0) + STAR(st > 1) + STAR(st > 2) : ''}</span></button>`;
  }
  app.innerHTML = `<header class="band"><div class="wrap band-in" style="padding-bottom:12px"><button class="round" id="bBack" aria-label="Về trang chủ">${I.home}</button><div><div class="kick">${m.sach}</div><h1>${m.ten}</h1></div></div></header>
  <main class="wrap"><div class="ls">${rows}</div></main>`;
  app.querySelector('#bBack').onclick = home;
  app.querySelectorAll('[data-b]').forEach(b => b.onclick = () => hoc(b.dataset.b));
  scrollTo(0, 0);
}

/* ---------- HƯỚNG DẪN TRƯỚC KHI LÀM ---------- */
function hoc(id) {
  const b = baiOf(id), m = monOf(id); setC(m);
  let shown = 1;
  app.innerHTML = `<header class="band"><div class="wrap band-in" style="padding-bottom:12px"><button class="round" id="bBack" aria-label="Quay lại">${I.back}</button><div><div class="kick">${m.ten} · ${b.so}</div><h1>${b.ten}</h1></div></div></header>
  <main class="wrap"><div class="guide">
    <section class="card"><h3>${I.bulb}Ghi nhớ <button class="tool" id="docNho" aria-label="Đọc to phần ghi nhớ" style="margin-left:auto">${I.speak}</button></h3>
      <ul class="nho">${b.nho.map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="coach">${OWL()}<div class="bubble">Con đọc phần Ghi nhớ, rồi xem Cú Bông làm mẫu từng bước nhé. Hiểu rồi thì bấm <b>Bắt đầu làm bài</b>!</div></div>
    </section>
    <section class="card"><h3>${I.pencil}Cú Bông làm mẫu <button class="tool" id="docVd" aria-label="Đọc to ví dụ" style="margin-left:auto">${I.speak}</button></h3>
      <div class="de">${b.vd.de}</div><ol class="buoc" id="buoc"></ol>
      <div class="gacts"><button class="btn ghost" id="bStep">${I.next}Xem bước tiếp</button><button class="btn go" id="bGo">Bắt đầu làm bài</button></div>
    </section></div></main>`;
  const ol = app.querySelector('#buoc'), bs = app.querySelector('#bStep');
  const draw = () => { while (ol.children.length < shown) ol.insertAdjacentHTML('beforeend', `<li><div>${b.vd.buoc[ol.children.length]}</div></li>`); bs.style.display = shown >= b.vd.buoc.length ? 'none' : ''; };
  draw();
  bs.onclick = () => { shown++; tone('tap'); draw(); speak(b.vd.buoc[shown - 1]); };
  app.querySelector('#bGo').onclick = () => lam(id);
  app.querySelector('#bBack').onclick = () => monView(m.id);
  app.querySelector('#docNho').onclick = () => speak(b.nho.join('. '));
  app.querySelector('#docVd').onclick = () => speak(b.vd.de + '. ' + b.vd.buoc.slice(0, shown).join('. '));
  scrollTo(0, 0);
}

/* ---------- LÀM BÀI ---------- */
let Q = null;
function lam(id) {
  const b = baiOf(id), m = monOf(id); setC(m);
  const list = b.gen ? b.gen() : HV.sh(b.cau);
  Q = { b, m, list, i: 0, score: 0, res: [] };
  renderQ();
}
const TYPE = { num: 'Viết đáp số', mc: 'Chọn đáp án đúng', order: 'Sắp xếp theo thứ tự', match: 'Nối cho đúng', group: 'Xếp vào nhóm' };
const PRAISE = ['Giỏi quá!', 'Chính xác!', 'Tuyệt vời!', 'Con làm đúng rồi!', 'Xuất sắc!', 'Đúng rồi, hay lắm!'];
const PCOL = ['#2443d6', '#e8336d', '#11995a', '#ff7a00', '#8a4fdc', '#0aa3b5'];

function renderQ() {
  const q = Q.list[Q.i]; Q.q = q; Q.tries = 0; Q.lock = false; Q.sel = null; Q.act = 0; Q.pick = null;
  const qtext = q.t === 'mc' && q.q.includes('___') ? q.q.replace('___', '<span class="blank" id="blank">?</span>').replace(/___/g, '<span class="blank">?</span>') : q.q;
  app.innerHTML = `<header class="band"><div class="wrap band-in"><button class="round" id="bBack" aria-label="Dừng bài">${I.back}</button>
    <div style="flex:1"><div class="kick">${Q.m.ten} · ${Q.b.so} · ${Q.b.ten}</div><div class="prog" aria-label="Câu ${Q.i + 1} trên ${Q.list.length}">${Q.list.map((_, k) => `<i class="${k === Q.i ? 'now' : k < Q.i ? 'r' + Q.res[k] : ''}"></i>`).join('')}</div></div></div></header>
  <main class="wrap"><div class="lam">
    <section class="qcard">
      <div class="qtop"><span class="qn">Câu ${Q.i + 1}/${Q.list.length}</span><span class="qtype">${TYPE[q.t]}</span><span class="sp"></span>
        <button class="tool" id="bRead" aria-label="Đọc to câu hỏi">${I.speak}</button></div>
      <div class="qtext">${qtext}</div>
      <div class="ans" id="ans"></div>
      <div class="fb" id="fb"></div>
      <div class="qact"><button class="btn ghost" id="bHint">${I.bulb}Gợi ý</button><button class="btn go" id="bCheck">Kiểm tra</button></div>
    </section>
    <section class="nhap" aria-label="Giấy nháp">
      <div class="ntop"><h3>${I.pencil}Giấy nháp</h3>
        <button class="pen on" data-pen="#1f3fd1" aria-label="Bút xanh"><i style="background:#1f3fd1"></i></button>
        <button class="pen" data-pen="#e2364d" aria-label="Bút đỏ"><i style="background:#e2364d"></i></button>
        <button class="pen" data-pen="#1b2140" aria-label="Bút đen"><i style="background:#1b2140"></i></button>
        <button class="pen" data-pen="erase" aria-label="Tẩy">${I.eraser}</button>
        <button class="pen" id="pUndo" aria-label="Hoàn tác">${I.undo}</button>
        <button class="pen" id="pClear" aria-label="Xoá hết">${I.trash}</button></div>
      <div class="paper"><canvas id="pad"></canvas><span class="ntip">Viết, đặt tính ở đây bằng bút hoặc ngón tay</span></div>
    </section></div></main>`;
  app.querySelector('#bBack').onclick = async () => { if (await ask('Con muốn dừng bài này?', 'Dừng bài', 'Làm tiếp')) monView(Q.m.id); };
  app.querySelector('#bRead').onclick = () => speak(q.q + (q.t === 'mc' ? '. ' + Q.ordText() : ''));
  app.querySelector('#bHint').onclick = () => { if (!Q.lock) fb('hint', 'Gợi ý của Cú Bông', hintOf(q)); };
  app.querySelector('#bCheck').onclick = () => Q.lock ? nextQ() : check();
  RENDER[q.t](q);
  pad(app.querySelector('.nhap'));
  scrollTo(0, 0);
}

const hintOf = q => q.g || (q.t === 'mc' ? 'Con đọc lại câu hỏi và phần Ghi nhớ, loại bỏ dần những đáp án chắc chắn sai nhé.' : q.t === 'order' ? 'Tìm phần đứng đầu trước, rồi tìm phần nối tiếp theo.' : q.t === 'match' ? 'Bắt đầu từ cặp con chắc chắn nhất, rồi nối các cặp còn lại.' : 'Đọc từng thẻ và nghĩ xem nó giống nhóm nào nhất.');
function fb(kind, title, body) {
  const el = app.querySelector('#fb');
  el.className = 'fb show ' + kind;
  el.innerHTML = `${OWL()}<div><b class="t">${title}</b><div>${body || ''}</div></div>`;
  el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

/* các kiểu câu hỏi */
const RENDER = {
  num(q) {
    const a = app.querySelector('#ans');
    a.innerHTML = `<div class="flds">${q.f.map((f, k) => `<label class="fld"><span>${f.l || 'Đáp số'}</span><input class="inp" id="o${Q.i}_${k}" data-k="${k}" inputmode="none" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="?" aria-label="${f.l || 'Đáp số'}"><em>${f.u || ''}</em></label>`).join('')}</div>
      <div class="kp">${['7', '8', '9', '⌫', '4', '5', '6', ',', '1', '2', '3', '/', '0'].map(k => `<button data-key="${k}" class="${k === '⌫' ? 'del' : ''}" aria-label="${k === '⌫' ? 'Xoá một số' : k}">${k}</button>`).join('')}<button data-key="C" class="del" style="grid-column:span 3;font-size:19px">Xoá ô này</button></div>
      <p class="tip">Viết bằng bút Apple Pencil thẳng vào ô, hoặc bấm phím số. Số thập phân dùng dấu phẩy, ví dụ 2,5.</p>`;
    const ins = [...a.querySelectorAll('.inp')];
    const on = k => { Q.act = k; ins.forEach((x, j) => x.classList.toggle('on', j === k)); };
    on(0);
    ins.forEach((x, k) => {
      x.addEventListener('focus', () => on(k));
      x.addEventListener('pointerdown', () => on(k));
      x.addEventListener('input', () => x.classList.remove('bad', 'ok'));
      x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (k < ins.length - 1 && !ins[k + 1].value) ins[k + 1].focus(); else app.querySelector('#bCheck').click(); } });
    });
    a.querySelectorAll('[data-key]').forEach(btn => {
      btn.addEventListener('pointerdown', e => e.preventDefault());
      btn.addEventListener('click', () => {
        if (Q.lock) return;
        const x = ins[Q.act], k = btn.dataset.key; tone('tap');
        if (k === '⌫') x.value = x.value.slice(0, -1); else if (k === 'C') x.value = ''; else x.value += k;
        x.classList.remove('bad', 'ok');
      });
    });
    Q.check = () => {
      if (ins.some(x => !x.value.trim())) return null;
      const r = q.f.map((f, k) => near(parseNum(ins[k].value), f.a));
      ins.forEach((x, k) => x.classList.add(r[k] ? 'ok' : 'bad'));
      return r.every(Boolean);
    };
    Q.reveal = () => ins.forEach((x, k) => { x.value = HV.fmt(q.f[k].a); x.classList.remove('bad'); x.classList.add('ok'); });
    Q.answerText = () => q.f.map(f => `${f.l ? f.l + ': ' : ''}${HV.fmt(f.a)} ${f.u || ''}`).join('<br>');
    Q.ordText = () => '';
  },
  mc(q) {
    const a = app.querySelector('#ans'), ca = q.a || 0;
    const ord = q.keep ? q.o.map((_, i) => i) : HV.sh(q.o.map((_, i) => i));
    a.innerHTML = `<div class="opts">${ord.map((oi, j) => `<button class="opt" data-j="${j}"><span class="lt">${'ABCDE'[j]}</span><span>${q.o[oi]}</span></button>`).join('')}</div>`;
    const bs = [...a.querySelectorAll('.opt')], blank = app.querySelector('#blank');
    bs.forEach((b, j) => b.onclick = () => {
      if (Q.lock || b.disabled) return; tone('tap');
      Q.sel = j; bs.forEach((x, k) => x.classList.toggle('sel', k === j));
      if (blank) blank.textContent = q.o[ord[j]];
    });
    Q.check = () => {
      if (Q.sel == null) return null;
      const ok = ord[Q.sel] === ca;
      bs[Q.sel].classList.remove('sel'); bs[Q.sel].classList.add(ok ? 'ok' : 'bad');
      if (!ok) { bs[Q.sel].disabled = true; Q.sel = null; }
      return ok;
    };
    Q.reveal = () => { const j = ord.indexOf(ca); bs[j].classList.add('ok'); if (blank) blank.textContent = q.o[ca]; };
    Q.answerText = () => `${'ABCDE'[ord.indexOf(ca)]}. ${q.o[ca]}`;
    Q.ordText = () => ord.map((oi, j) => `${'ABCDE'[j]}: ${q.o[oi]}`).join('. ');
  },
  order(q) {
    const a = app.querySelector('#ans'), n = q.o.length;
    let pool = HV.sh([...Array(n).keys()]); if (pool.every((v, k) => v === k)) pool.reverse();
    let seq = [], marks = {};
    const draw = () => {
      a.innerHTML = `<div class="seq" aria-label="Thứ tự con chọn">${seq.length ? seq.map((v, k) => `<button class="chip ${marks[k] || ''}" data-s="${k}"><b>${k + 1}</b><span>${q.o[v]}</span></button>`).join('') : '<span class="hintline">Chạm lần lượt vào các thẻ bên dưới theo đúng thứ tự. Chạm lại thẻ ở đây để bỏ ra.</span>'}</div>
        <div class="chips pool">${pool.map(v => `<button class="chip" data-p="${v}">${q.o[v]}</button>`).join('')}</div>`;
      a.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { if (Q.lock) return; tone('tap'); const v = +b.dataset.p; pool = pool.filter(x => x !== v); seq.push(v); marks = {}; draw(); });
      a.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { if (Q.lock) return; tone('tap'); const k = +b.dataset.s; pool.push(seq[k]); seq.splice(k, 1); marks = {}; draw(); });
    };
    draw();
    Q.check = () => {
      if (pool.length) return null;
      marks = {}; seq.forEach((v, k) => marks[k] = v === k ? 'ok' : 'bad'); draw();
      return seq.every((v, k) => v === k);
    };
    Q.reveal = () => { seq = [...Array(n).keys()]; pool = []; marks = {}; seq.forEach((_, k) => marks[k] = 'ok'); draw(); };
    Q.answerText = () => q.o.map((x, k) => `${k + 1}. ${x}`).join('<br>');
    Q.ordText = () => '';
  },
  match(q) {
    const a = app.querySelector('#ans'), n = q.p.length;
    const L = HV.sh([...Array(n).keys()]), Rr = HV.sh([...Array(n).keys()]);
    let link = {}, pick = null, marks = {};
    const order = () => Object.keys(link).map(Number);
    const draw = () => {
      const ol = order();
      const tag = (side, i) => {
        const li = side === 'l' ? (i in link ? i : null) : (+Object.keys(link).find(k => link[k] === i));
        if (li == null || Number.isNaN(li)) return '';
        const c = PCOL[ol.indexOf(li) % PCOL.length]; return ` data-n="${ol.indexOf(li) + 1}" style="--pc:${c}"`;
      };
      a.innerHTML = `<p class="hintline" style="padding:0 0 8px">Chạm một thẻ bên trái, rồi chạm thẻ hợp với nó bên phải.</p><div class="match">
        <div class="col">${L.map(i => `<button class="chip ${pick === i ? 'sel' : ''} ${marks['l' + i] || ''}" data-l="${i}"${tag('l', i)}>${q.p[i][0]}</button>`).join('')}</div>
        <div class="col">${Rr.map(i => `<button class="chip ${marks['r' + i] || ''}" data-r="${i}"${tag('r', i)}>${q.p[i][1]}</button>`).join('')}</div></div>`;
      a.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { if (Q.lock) return; tone('tap'); const i = +b.dataset.l; marks = {}; if (i in link) delete link[i]; pick = pick === i ? null : i; draw(); });
      a.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
        if (Q.lock) return; tone('tap'); const j = +b.dataset.r; marks = {};
        for (const k of Object.keys(link)) if (link[k] === j) delete link[k];
        if (pick != null) { link[pick] = j; pick = null; }
        draw();
      });
    };
    draw();
    Q.check = () => {
      if (Object.keys(link).length < n) return null;
      marks = {}; let all = true;
      for (const k of Object.keys(link)) { const ok = link[k] === +k; if (!ok) { all = false; marks['l' + k] = 'bad'; marks['r' + link[k]] = 'bad'; delete link[k]; } }
      draw();
      return all;
    };
    Q.reveal = () => { link = {}; for (let i = 0; i < n; i++) link[i] = i; marks = {}; pick = null; draw(); };
    Q.answerText = () => q.p.map(p => `${p[0]} — ${p[1]}`).join('<br>');
    Q.ordText = () => '';
  },
  group(q) {
    const a = app.querySelector('#ans'), items = HV.sh([...q.i.keys()]);
    let place = {}, pick = null, marks = {};
    const draw = () => {
      const pool = items.filter(i => !(i in place));
      a.innerHTML = `<p class="hintline" style="padding:0 0 8px">Chạm một thẻ, rồi chạm vào nhóm đúng của nó. Chạm thẻ trong nhóm để lấy ra.</p>
        <div class="chips pool">${pool.length ? pool.map(i => `<button class="chip ${pick === i ? 'sel' : ''}" data-i="${i}">${q.i[i][0]}</button>`).join('') : '<span class="hintline">Đã xếp hết thẻ, con bấm Kiểm tra nhé!</span>'}</div>
        <div class="bins">${q.b.map((t, bi) => `<div class="bin" data-bin="${bi}" role="button" tabindex="0" aria-label="Nhóm ${t}"><h4>${t}</h4>${items.filter(i => place[i] === bi).map(i => `<button class="chip ${marks[i] || ''}" data-in="${i}">${q.i[i][0]}</button>`).join('')}</div>`).join('')}</div>`;
      a.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (Q.lock) return; tone('tap'); const i = +b.dataset.i; pick = pick === i ? null : i; draw(); });
      a.querySelectorAll('[data-in]').forEach(b => b.onclick = e => { e.stopPropagation(); if (Q.lock) return; tone('tap'); const i = +b.dataset.in; delete place[i]; delete marks[i]; pick = i; draw(); });
      a.querySelectorAll('[data-bin]').forEach(b => b.onclick = () => { if (Q.lock || pick == null) return; tone('tap'); place[pick] = +b.dataset.bin; pick = null; draw(); });
    };
    draw();
    Q.check = () => {
      if (items.some(i => !(i in place))) return null;
      marks = {}; let all = true;
      for (const i of items) { if (place[i] === q.i[i][1]) marks[i] = 'ok'; else { all = false; delete place[i]; } }
      draw();
      return all;
    };
    Q.reveal = () => { for (const i of items) { place[i] = q.i[i][1]; marks[i] = 'ok'; } pick = null; draw(); };
    Q.answerText = () => q.b.map((t, bi) => `<b>${t}:</b> ${q.i.filter(x => x[1] === bi).map(x => x[0]).join(', ')}`).join('<br>');
    Q.ordText = () => '';
  },
};

function check() {
  const q = Q.q, r = Q.check();
  if (r === null) { fb('hint', 'Con chưa làm xong', q.t === 'num' ? 'Con hãy điền đủ các ô trả lời nhé.' : q.t === 'mc' ? 'Con hãy chạm chọn một đáp án.' : 'Con hãy xếp hết các thẻ nhé.'); return; }
  if (r) {
    const pts = Q.tries === 0 ? 1 : 0.5; Q.score += pts; Q.res[Q.i] = Q.tries === 0 ? 2 : 1;
    tone('ok'); Q.reveal(); done(true);
    fb('ok', PRAISE[Math.random() * PRAISE.length | 0], (Q.tries ? 'Lần thứ hai con đã làm đúng. ' : '') + (q.l ? `<div style="margin-top:6px">${q.l}</div>` : ''));
  } else {
    Q.tries++; tone('bad');
    if (Q.tries === 1) fb('warn', 'Chưa đúng rồi, con thử lại nhé!', `<b>Gợi ý:</b> ${hintOf(q)}`);
    else {
      Q.res[Q.i] = 0; Q.reveal(); done(false);
      fb('bad', 'Cùng xem lời giải nhé', `<b>Đáp án đúng:</b><br>${Q.answerText()}${q.l ? `<div style="margin-top:8px">${q.l}</div>` : ''}`);
    }
  }
}
function done() {
  Q.lock = true;
  const bc = app.querySelector('#bCheck'); bc.innerHTML = `${Q.i + 1 < Q.list.length ? 'Câu tiếp theo' : 'Xem kết quả'}${I.next}`;
  app.querySelector('#bHint').style.display = 'none';
  app.querySelectorAll('.inp').forEach(x => x.readOnly = true);
}
function nextQ() { window.speechSynthesis?.cancel?.(); Q.i++; if (Q.i < Q.list.length) renderQ(); else ketQua(); }

/* ---------- KẾT QUẢ ---------- */
function ketQua() {
  const { b, m, list, score } = Q, n = list.length, pct = score / n;
  const st = pct >= .9 ? 3 : pct >= .7 ? 2 : pct >= .4 ? 1 : 0;
  const old = S.prog[b.id] || {};
  S.prog[b.id] = { stars: Math.max(st, old.stars || 0), best: Math.max(pct, old.best || 0), ts: today() };
  S.last = MON.indexOf(m); save();
  const idx = m.bai.indexOf(b), nextB = m.bai[idx + 1] || nextIn(m);
  const r = nextRoute();
  const nm = r && r.m !== m ? r : null;
  const right = Q.res.filter(x => x > 0).length;
  const msg = st === 3 ? 'Tuyệt vời! Con làm rất giỏi!' : st === 2 ? 'Giỏi lắm! Con làm tốt rồi!' : st === 1 ? 'Cố lên! Con làm được rồi!' : 'Mình ôn lại nhé!';
  app.innerHTML = `<header class="band"><div class="wrap band-in" style="padding-bottom:12px"><button class="round" id="bHome" aria-label="Về trang chủ">${I.home}</button><div><div class="kick">${m.ten} · ${b.so}</div><h1>${b.ten}</h1></div></div></header>
  <main class="wrap"><div class="res">
    <div>${OWL()}</div>
    <div><h1>${msg}</h1>
      <div class="bigstars">${STAR(st > 0)}${STAR(st > 1)}${STAR(st > 2)}</div>
      <p class="score">Con làm đúng <b>${right}/${n}</b> câu${Q.res.some(x => x === 1) ? ' (có câu đúng ở lần thứ hai)' : ''}.</p>
      <div class="rdots">${Q.res.map((x, k) => `<i style="background:${x === 2 ? '#11995a' : x === 1 ? '#e7a500' : '#e2364d'}">${k + 1}</i>`).join('')}</div>
      <div class="racts">
        ${nm ? `<button class="nextmon" style="--nc:${nm.m.mau}" id="bMon"><span class="mi">${nm.m.kihieu}</span><span><small>Sang môn tiếp theo</small><b>${nm.m.ten}: ${nm.b.ten}</b></span></button>` : ''}
        ${nextB && nextB !== b ? `<button class="btn pri" id="bNextB">${I.next}Bài tiếp theo của môn ${m.ten}</button>` : ''}
        <button class="btn ghost" id="bAgain">${I.again}Làm lại bài này${b.gen ? ' (số mới)' : ''}</button>
        <button class="btn ghost" id="bHome2">${I.home}Về trang chủ</button>
      </div></div></div></main>`;
  app.querySelector('#bHome').onclick = home; app.querySelector('#bHome2').onclick = home;
  app.querySelector('#bAgain').onclick = () => lam(b.id);
  const bm = app.querySelector('#bMon'); if (bm) bm.onclick = () => hoc(nm.b.id);
  const bn = app.querySelector('#bNextB'); if (bn) bn.onclick = () => hoc(nextB.id);
  tone(st >= 2 ? 'win' : 'ok'); if (st >= 2) confetti();
  speak(msg + ' Con làm đúng ' + right + ' trên ' + n + ' câu.');
  scrollTo(0, 0);
}

/* ---------- GIẤY NHÁP ---------- */
let sawPen = false;
function pad(box) {
  const cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
  let strokes = [], cur = null, color = '#1f3fd1', erase = false, dpr = 1;
  const fit = () => { const r = cv.getBoundingClientRect(); if (!r.width) return; dpr = devicePixelRatio || 1; cv.width = r.width * dpr; cv.height = r.height * dpr; redraw(); };
  const seg = (s, a, b) => {
    ctx.globalCompositeOperation = s.er ? 'destination-out' : 'source-over';
    ctx.strokeStyle = s.c; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineWidth = s.w * (s.pen ? (0.55 + (b[2] || .5) * 0.9) : 1) * dpr;
    ctx.beginPath(); ctx.moveTo(a[0] * dpr, a[1] * dpr); ctx.lineTo(b[0] * dpr, b[1] * dpr); ctx.stroke();
  };
  const dotAt = (s, p) => { ctx.globalCompositeOperation = s.er ? 'destination-out' : 'source-over'; ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(p[0] * dpr, p[1] * dpr, s.w * dpr / 2, 0, 7); ctx.fill(); };
  const redraw = () => { ctx.clearRect(0, 0, cv.width, cv.height); for (const s of strokes) { dotAt(s, s.p[0]); for (let k = 1; k < s.p.length; k++) seg(s, s.p[k - 1], s.p[k]); } ctx.globalCompositeOperation = 'source-over'; };
  const xy = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, e.pressure || .5]; };
  cv.addEventListener('pointerdown', e => {
    if (e.pointerType === 'pen') sawPen = true;
    if (e.pointerType === 'touch' && sawPen) return; // chống chạm lòng bàn tay khi dùng bút
    e.preventDefault(); cv.setPointerCapture(e.pointerId);
    cur = { c: color, er: erase, pen: e.pointerType === 'pen', w: erase ? 26 : e.pointerType === 'pen' ? 3 : 4, p: [xy(e)], id: e.pointerId };
    strokes.push(cur); dotAt(cur, cur.p[0]);
  });
  cv.addEventListener('pointermove', e => {
    if (!cur || e.pointerId !== cur.id) return; e.preventDefault();
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of (evs.length ? evs : [e])) { const p = xy(ev), l = cur.p[cur.p.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 0.8) continue; cur.p.push(p); seg(cur, l, p); }
  });
  const end = e => { if (cur && e.pointerId === cur.id) cur = null; ctx.globalCompositeOperation = 'source-over'; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  box.querySelectorAll('[data-pen]').forEach(b => b.onclick = () => {
    box.querySelectorAll('[data-pen]').forEach(x => x.classList.toggle('on', x === b));
    erase = b.dataset.pen === 'erase'; if (!erase) color = b.dataset.pen;
  });
  box.querySelector('#pUndo').onclick = () => { strokes.pop(); redraw(); };
  box.querySelector('#pClear').onclick = () => { strokes = []; redraw(); };
  const ro = new ResizeObserver(fit); ro.observe(cv);
  fit();
}

/* ---------- KHỞI ĐỘNG ---------- */
function start(d) {
  if (d && d.prog && !Object.keys(S.prog).length) S = { ...S, ...d };
  home();
  if (!S.name) showSettings(true); else if (!S.seen) showHelp();
}
try { window.speechSynthesis?.getVoices(); } catch (e) {}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
