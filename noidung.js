/* Nội dung bài học – Học Vui Lớp 5
   Bám theo mục lục Vở bài tập lớp 5 (NXB Giáo dục Việt Nam). Câu hỏi được soạn mới, không chép nguyên văn sách.
   Môn Toán: mỗi lần làm, số liệu được sinh ngẫu nhiên nên con luyện được nhiều lần.
   Quy ước câu hỏi:
     {t:'num', q, f:[{l,a,u}], g, l}         – điền số (a là đáp số)
     {t:'mc',  q, o:[đúng, sai, sai...], g, l, keep} – chọn đáp án (đáp án đúng đặt đầu, máy tự trộn)
     {t:'order', q, o:[theo đúng thứ tự], l} – sắp xếp
     {t:'match', q, p:[[trái, phải],...], l} – nối
     {t:'group', q, b:[tên nhóm...], i:[[mục, số nhóm],...], l} – xếp nhóm
*/
(() => {
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const P = a => a[Math.floor(Math.random() * a.length)];
const sh = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const N = x => {
  x = Math.round(x * 10000) / 10000;
  let [i, d] = String(Math.abs(x)).split('.');
  if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  return (x < 0 ? '-' : '') + i + (d ? ',' + d : '');
};
const fr = (a, b) => `<span class="fr" data-s="${a} phần ${b}"><b>${a}</b><i>${b}</i></span>`;
const nq = (q, f, g, l, x) => ({ t: 'num', q, f, g, l, ...x });
const mq = (q, o, l, g, keep, a) => ({ t: 'mc', q, o, l, g, keep, a });
const uniq = (c, cands) => { const s = [c]; for (const x of cands) if (!s.includes(x) && s.length < 4) s.push(x); return s; };
const ROMA = n => { const t = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; for (const [v, r] of t) while (n >= v) { s += r; n -= v; } return s; };

/* ---------- Hình vẽ ---------- */
// Hình hộp xếp từ các khối lập phương nhỏ (vẽ kiểu phối cảnh)
function khoi(a, b, c) {
  const s = 26, cx = Math.cos(Math.PI / 6) * s, cy = Math.sin(Math.PI / 6) * s;
  const p = (x, y, z) => [(x - y) * cx, (x + y) * cy - z * s];
  const pts = [];
  for (const x of [0, a]) for (const y of [0, b]) for (const z of [0, c]) pts.push(p(x, y, z));
  const xs = pts.map(v => v[0]), ys = pts.map(v => v[1]);
  const x0 = Math.min(...xs) - 6, y0 = Math.min(...ys) - 6, w = Math.max(...xs) - x0 + 6, h = Math.max(...ys) - y0 + 6;
  const poly = (arr, fill) => `<polygon points="${arr.map(v => p(...v).map(n => n.toFixed(1)).join(',')).join(' ')}" fill="${fill}" stroke="#7a3a00" stroke-width="1.2" stroke-linejoin="round"/>`;
  const cubes = [];
  for (let z = 0; z < c; z++) for (let y = 0; y < b; y++) for (let x = 0; x < a; x++) cubes.push([x, y, z]);
  cubes.sort((m, n) => (m[0] + m[1] + m[2]) - (n[0] + n[1] + n[2]) || m[2] - n[2]);
  let g = '';
  for (const [x, y, z] of cubes) {
    g += poly([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], '#ffd76e');
    g += poly([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]], '#ffa23f');
    g += poly([[x, y + 1, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], '#f07b17');
  }
  return `<figure class="fig"><svg viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" style="max-width:${Math.min(320, w * 1.25).toFixed(0)}px" role="img" aria-label="Hình hộp xếp bằng các khối lập phương nhỏ">${g}</svg></figure>`;
}
// Hình hộp chữ nhật có ghi kích thước
function hop(a, b, c, u, ten) {
  const k = Math.min(190 / (a + b * 0.4), 120 / (c + b * 0.4));
  const W = a * k, H = c * k, D = b * k * 0.55, dx = D * 0.75, dy = D * 0.6, L = 46, T = 18;
  const F = [[L, T + dy], [L + W, T + dy], [L + W, T + dy + H], [L, T + dy + H]];
  const B = F.map(([x, y]) => [x + dx, y - dy]);
  const pg = (arr, fill) => `<polygon points="${arr.map(v => v.join(',')).join(' ')}" fill="${fill}" stroke="#5a2d00" stroke-width="2" stroke-linejoin="round"/>`;
  const ln = (p, q, d) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#5a2d00" stroke-width="1.6" ${d ? 'stroke-dasharray="5 5"' : ''}/>`;
  const tx = (x, y, s, an = 'middle') => `<text x="${x}" y="${y}" text-anchor="${an}" font-size="15" font-weight="700" fill="#1b2140">${s}</text>`;
  const vw = L + W + dx + 70, vh = T + dy + H + 34;
  return `<figure class="fig"><svg viewBox="0 0 ${vw.toFixed(0)} ${vh.toFixed(0)}" style="max-width:${Math.round(vw * 1.25)}px" role="img" aria-label="${ten || 'Hình hộp chữ nhật'}">
  ${ln(B[3], F[3], 1)}${ln(B[3], B[2], 1)}${ln(B[3], B[0], 1)}
  ${pg([F[0], F[1], B[1], B[0]], '#fff0d2')}${pg([F[1], B[1], B[2], F[2]], '#ffc979')}${pg(F, '#ffe0a8')}
  ${tx(L + W / 2, T + dy + H + 24, N(a) + ' ' + u)}
  ${tx(L - 8, T + dy + H / 2 + 5, N(c) + ' ' + u, 'end')}
  ${tx(L + W + dx / 2 + 10, T + dy + H - dy / 2 + 18, N(b) + ' ' + u, 'start')}
  </svg></figure>`;
}
// Biểu đồ hình quạt tròn
function quat(data, ten) {
  const C = ['#ff7a00', '#2d6cdf', '#13a35a', '#e8336d', '#8a4fdc'];
  const r = 140, cx = 160, cy = 160; let a0 = -Math.PI / 2, g = '', t = '';
  data.forEach(([n, v], i) => {
    const a1 = a0 + v / 100 * Math.PI * 2, big = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    g += `<path d="M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${big} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${C[i]}" stroke="#fff" stroke-width="3"/>`;
    const am = (a0 + a1) / 2, lx = cx + r * 0.6 * Math.cos(am), ly = cy + r * 0.6 * Math.sin(am);
    t += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" fill="#fff" font-weight="800" font-size="14"><tspan x="${lx.toFixed(1)}" dy="-2">${n}</tspan><tspan x="${lx.toFixed(1)}" dy="17">${v}%</tspan></text>`;
    a0 = a1;
  });
  return `<figure class="fig"><svg viewBox="0 0 320 320" style="max-width:300px" role="img" aria-label="${ten}">${g}${t}</svg><figcaption>${ten}</figcaption></figure>`;
}
// Sơ đồ đoạn thẳng cho bài toán tổng – tỉ, hiệu – tỉ
function soDo(m, n, o) {
  const seg = (k, c) => `<i${c ? ' class="x"' : ''}></i>`.repeat(k);
  return `<div class="sodo">
    <div class="sd-r"><span class="sd-n">${o.t1}</span><span class="sd-b">${seg(m)}</span></div>
    <div class="sd-r"><span class="sd-n">${o.t2}</span><span class="sd-b">${seg(m)}${seg(n - m, !!o.hieu)}</span></div>
    <div class="sd-t">${o.tong != null ? 'Tổng: ' + o.tong : 'Hiệu (phần tô đậm): ' + o.hieu}</div></div>`;
}

/* ---------- TOÁN 5 – TẬP HAI ---------- */
const RAT = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 7], [2, 7], [5, 7], [3, 8], [5, 8]];
function ratioU(list, lo, hi, umin = 2) { // chọn tỉ số và giá trị 1 phần sao cho số lớn nằm trong [lo,hi]
  for (let k = 0; k < 200; k++) { const [m, n] = P(list); const u = R(umin, 40); if (n * u >= lo && n * u <= hi && m * u >= 4) return [m, n, u]; }
  return [1, 3, 10];
}
function tongTi(ctx) {
  const { q, t1, t2, un, m, n, u } = ctx, S = u * (m + n), un2 = un ? ' ' + un : '';
  return nq(q(S), [{ l: t1, a: u * m, u: un }, { l: t2, a: u * n, u: un }],
    `Vẽ sơ đồ: ${t1.toLowerCase()} là ${m} phần, ${t2.toLowerCase()} là ${n} phần bằng nhau. Tìm tổng số phần, rồi lấy tổng chia cho số phần để được giá trị một phần.${soDo(m, n, { t1, t2, tong: N(S) + un2 })}`,
    `${soDo(m, n, { t1, t2, tong: N(S) + un2 })}Tổng số phần bằng nhau: ${m} + ${n} = ${m + n} (phần)<br>Giá trị một phần: ${N(S)} : ${m + n} = ${N(u)}<br>${t1}: ${N(u)} × ${m} = <b>${N(u * m)}${un2}</b><br>${t2}: ${N(S)} − ${N(u * m)} = <b>${N(u * n)}${un2}</b>`);
}
function hieuTi(ctx) {
  const { q, t1, t2, un, m, n, u } = ctx, D = u * (n - m), un2 = un ? ' ' + un : '';
  return nq(q(D), [{ l: t1, a: u * m, u: un }, { l: t2, a: u * n, u: un }],
    `Vẽ sơ đồ: ${t1.toLowerCase()} là ${m} phần, ${t2.toLowerCase()} là ${n} phần. Hiệu ứng với ${n} − ${m} = ${n - m} phần. Lấy hiệu chia cho số phần đó để được giá trị một phần.${soDo(m, n, { t1, t2, hieu: N(D) + un2 })}`,
    `${soDo(m, n, { t1, t2, hieu: N(D) + un2 })}Hiệu số phần bằng nhau: ${n} − ${m} = ${n - m} (phần)<br>Giá trị một phần: ${N(D)} : ${n - m} = ${N(u)}<br>${t1}: ${N(u)} × ${m} = <b>${N(u * m)}${un2}</b><br>${t2}: ${N(u * m)} + ${N(D)} = <b>${N(u * n)}${un2}</b>`);
}

const TOAN = [
{ id: 't36', so: 'Bài 36', ten: 'Tỉ số. Tỉ số phần trăm', chude: 'Tỉ số và các bài toán liên quan',
  nho: ['Tỉ số của a và b viết là <b>a : b</b> hay ' + fr('a', 'b') + ' (b khác 0). Số nào nói trước thì viết trước.',
        'Tỉ số phần trăm là tỉ số có mẫu số 100, viết bằng kí hiệu <b>%</b>. Ví dụ: ' + fr(25, 100) + ' = 25%.',
        'Đổi số thập phân sang tỉ số phần trăm: nhân với 100 rồi thêm %. Ví dụ: 0,35 = 35%.'],
  vd: { de: 'Viết ' + fr(3, 4) + ' thành tỉ số phần trăm.', buoc: ['Tìm số nhân với mẫu số 4 để được 100: 4 × 25 = 100.', 'Nhân cả tử số và mẫu số với 25: ' + fr(3, 4) + ' = ' + fr(75, 100) + '.', 'Viết thành tỉ số phần trăm: ' + fr(75, 100) + ' = <b>75%</b>.'] },
  gen() {
    const a = R(12, 20); let b = R(10, 19); while (b === a) b = R(10, 19);
    const d = R(11, 99);
    const F = P([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10], [9, 20], [11, 20], [3, 25], [6, 25], [7, 50]]);
    const k = 100 / F[1], p = R(5, 95), cam = R(15, 85), tot = P([20, 25, 50]), part = R(3, tot - 3);
    return [
      mq(`Lớp 5A có ${a} bạn nam và ${b} bạn nữ. Tỉ số của số bạn nam và số bạn nữ là:`, [`${a} : ${b}`, `${b} : ${a}`, `${a} : ${a + b}`, `${b} : ${a + b}`],
        `Số bạn nam nói trước nên viết trước: tỉ số là ${a} : ${b} (hay ${fr(a, b)}).`, 'Số nào được nói trước trong câu hỏi thì viết trước.'),
      nq(`Viết thành tỉ số phần trăm: ${N(d / 100)} = … %`, [{ a: d, u: '%' }], 'Nhân số đó với 100 rồi viết thêm kí hiệu %. Ví dụ: 0,25 = 25%.', `${N(d / 100)} = ${fr(d, 100)} = <b>${d}%</b>`),
      nq(`Viết thành tỉ số phần trăm: ${fr(F[0], F[1])} = … %`, [{ a: F[0] * k, u: '%' }], 'Đưa phân số về phân số có mẫu số 100: nhân cả tử số và mẫu số với cùng một số.', `${F[1]} × ${k} = 100, nên ${fr(F[0], F[1])} = ${fr(F[0] * k, 100)} = <b>${F[0] * k}%</b>`),
      nq(`Viết ${p}% dưới dạng số thập phân.`, [{ l: 'Số thập phân', a: p / 100 }], 'Bỏ kí hiệu % rồi chia cho 100 (dời dấu phẩy sang trái 2 chữ số).', `${p}% = ${fr(p, 100)} = <b>${N(p / 100)}</b>`),
      nq(`Một vườn có 100 cây ăn quả, trong đó có ${cam} cây cam. Số cây cam chiếm bao nhiêu phần trăm số cây trong vườn?`, [{ a: cam, u: '%' }], 'Viết tỉ số của số cây cam và số cây cả vườn, mẫu số là 100.', `${cam} : 100 = ${fr(cam, 100)} = <b>${cam}%</b>`),
      nq(`Tổ em có ${tot} bạn, trong đó ${part} bạn biết bơi. Số bạn biết bơi chiếm bao nhiêu phần trăm số bạn của tổ?`, [{ a: part * 100 / tot, u: '%' }], `Viết tỉ số ${fr(part, tot)} rồi đổi về phân số có mẫu số 100.`, `${fr(part, tot)} = ${fr(part * 100 / tot, 100)} = <b>${N(part * 100 / tot)}%</b>`),
    ];
  } },
{ id: 't37', so: 'Bài 37', ten: 'Tỉ lệ bản đồ và ứng dụng', chude: 'Tỉ số và các bài toán liên quan',
  nho: ['Tỉ lệ bản đồ 1 : 1000 cho biết: <b>1 cm</b> trên bản đồ ứng với <b>1000 cm</b> ngoài thực tế.',
        'Độ dài thật = độ dài trên bản đồ <b>×</b> mẫu số của tỉ lệ.',
        'Độ dài trên bản đồ = độ dài thật <b>:</b> mẫu số của tỉ lệ (đổi độ dài thật ra xăng-ti-mét trước).',
        'Nhớ đổi đơn vị: 100 cm = 1 m; 100 000 cm = 1 km.'],
  vd: { de: 'Bản đồ tỉ lệ 1 : 500 000. Quãng đường trên bản đồ dài 4 cm. Quãng đường thật dài bao nhiêu ki-lô-mét?', buoc: ['Độ dài thật tính bằng xăng-ti-mét: 4 × 500 000 = 2 000 000 (cm).', 'Đổi ra ki-lô-mét: 2 000 000 cm = 20 km (vì 100 000 cm = 1 km).', 'Đáp số: <b>20 km</b>.'] },
  gen() {
    const S1 = P([1000, 2000, 5000, 10000]), d1 = R(2, 9);
    const S2 = P([100000, 500000, 1000000]), d2 = R(2, 12);
    const S3 = P([100000, 500000, 1000000]); const km3 = S3 === 100000 ? R(3, 15) : S3 === 500000 ? 5 * R(2, 10) : 10 * R(2, 12);
    const dai = R(4, 9), rong = R(2, dai - 1);
    return sh([
      mq(`Trên bản đồ tỉ lệ 1 : ${N(S1)}, độ dài 1 cm ứng với độ dài thật là:`, [`${N(S1)} cm`, `${N(S1)} m`, `${N(S1)} km`, '1 cm'], `Tỉ lệ 1 : ${N(S1)} nghĩa là 1 cm trên bản đồ ứng với ${N(S1)} cm ngoài thực tế (cùng đơn vị).`),
      nq(`Trên bản đồ tỉ lệ 1 : ${N(S1)}, quãng đường từ nhà Minh đến trường dài ${d1} cm. Độ dài thật của quãng đường đó là bao nhiêu mét?`, [{ a: d1 * S1 / 100, u: 'm' }], `Tính ${d1} × ${N(S1)} (cm) rồi đổi ra mét bằng cách chia cho 100.`, `${d1} × ${N(S1)} = ${N(d1 * S1)} (cm) = <b>${N(d1 * S1 / 100)} m</b>`),
      nq(`Trên bản đồ tỉ lệ 1 : ${N(S2)}, khoảng cách giữa hai thành phố là ${d2} cm. Khoảng cách thật là bao nhiêu ki-lô-mét?`, [{ a: d2 * S2 / 100000, u: 'km' }], `Tính ${d2} × ${N(S2)} (cm) rồi đổi ra ki-lô-mét (chia cho 100 000).`, `${d2} × ${N(S2)} = ${N(d2 * S2)} (cm) = <b>${N(d2 * S2 / 100000)} km</b>`),
      nq(`Quãng đường thật dài ${km3} km. Trên bản đồ tỉ lệ 1 : ${N(S3)}, quãng đường đó dài bao nhiêu xăng-ti-mét?`, [{ a: km3 * 100000 / S3, u: 'cm' }], `Đổi ${km3} km ra xăng-ti-mét (nhân 100 000), rồi chia cho ${N(S3)}.`, `${km3} km = ${N(km3 * 100000)} cm<br>${N(km3 * 100000)} : ${N(S3)} = <b>${N(km3 * 100000 / S3)} cm</b>`),
      nq(`Sân trường hình chữ nhật được vẽ trên bản đồ tỉ lệ 1 : 1000 có chiều dài ${dai} cm, chiều rộng ${rong} cm. Tính chiều dài và chiều rộng thật của sân trường.`, [{ l: 'Chiều dài thật', a: dai * 10, u: 'm' }, { l: 'Chiều rộng thật', a: rong * 10, u: 'm' }], 'Mỗi cạnh nhân với 1000 được số xăng-ti-mét, rồi chia 100 để ra mét. Mẹo: nhân với 10 là ra mét.', `Chiều dài: ${dai} × 1000 = ${N(dai * 1000)} cm = <b>${dai * 10} m</b><br>Chiều rộng: ${rong} × 1000 = ${N(rong * 1000)} cm = <b>${rong * 10} m</b>`),
    ]);
  } },
{ id: 't38', so: 'Bài 38', ten: 'Tìm hai số khi biết tổng và tỉ số', chude: 'Tỉ số và các bài toán liên quan',
  nho: ['Bước 1: <b>Vẽ sơ đồ</b> đoạn thẳng theo tỉ số.', 'Bước 2: Tìm <b>tổng số phần</b> bằng nhau.', 'Bước 3: Tìm <b>giá trị một phần</b> = tổng : tổng số phần.', 'Bước 4: Tìm từng số: số bé = giá trị một phần × số phần của số bé; số lớn = tổng − số bé.'],
  vd: { de: 'Tổng của hai số là 60. Tỉ số của hai số là ' + fr(2, 3) + '. Tìm hai số.', buoc: ['Vẽ sơ đồ: số bé 2 phần, số lớn 3 phần.' + soDo(2, 3, { t1: 'Số bé', t2: 'Số lớn', tong: '60' }), 'Tổng số phần bằng nhau: 2 + 3 = 5 (phần).', 'Giá trị một phần: 60 : 5 = 12.', 'Số bé: 12 × 2 = <b>24</b>. Số lớn: 60 − 24 = <b>36</b>.'] },
  gen() {
    const C = [
      () => { const [m, n] = P(RAT), u = R(4, 30); return { q: S => `Tổng của hai số là ${N(S)}. Tỉ số của hai số đó là ${fr(m, n)}. Tìm hai số đó.`, t1: 'Số bé', t2: 'Số lớn', un: '', m, n, u }; },
      () => { const [m, n] = P(RAT), u = R(5, 20); return { q: S => `Hai thùng có tất cả ${N(S)} lít dầu. Số dầu ở thùng thứ nhất bằng ${fr(m, n)} số dầu ở thùng thứ hai. Hỏi mỗi thùng có bao nhiêu lít dầu?`, t1: 'Thùng thứ nhất', t2: 'Thùng thứ hai', un: 'l', m, n, u }; },
      () => { const [m, n, u] = ratioU([[1, 4], [2, 7], [1, 3], [2, 9], [1, 5], [1, 6]], 26, 45); return { q: S => `Tổng số tuổi của mẹ và con là ${S} tuổi. Tuổi con bằng ${fr(m, n)} tuổi mẹ. Tính tuổi của mỗi người.`, t1: 'Tuổi con', t2: 'Tuổi mẹ', un: 'tuổi', m, n, u }; },
      () => { const [m, n] = P(RAT), u = R(3, 15); return { q: S => `Một mảnh vườn hình chữ nhật có nửa chu vi là ${N(S)} m. Chiều rộng bằng ${fr(m, n)} chiều dài. Tính chiều rộng và chiều dài của mảnh vườn.`, t1: 'Chiều rộng', t2: 'Chiều dài', un: 'm', m, n, u }; },
      () => { const [m, n] = P([[3, 4], [4, 5], [5, 6], [2, 3], [5, 7], [3, 5]]); let u = 2; for (let k = 0; k < 50; k++) { u = R(2, 8); if (u * (m + n) >= 24 && u * (m + n) <= 40) break; } return { q: S => `Lớp 5B có ${S} học sinh. Số học sinh nam bằng ${fr(m, n)} số học sinh nữ. Hỏi lớp có bao nhiêu học sinh nam, bao nhiêu học sinh nữ?`, t1: 'Học sinh nam', t2: 'Học sinh nữ', un: 'bạn', m, n, u }; },
    ];
    const qs = sh(C).slice(0, 4).map(f => tongTi(f()));
    const [m, n] = P(RAT), u = R(5, 20), S = u * (m + n);
    qs.push(mq(`Bài toán: “Tổng hai số là ${N(S)}, tỉ số của hai số là ${fr(m, n)}.” Tổng số phần bằng nhau là:`, uniq(String(m + n), [String(n - m), String(m * n), String(n), String(m + n + 1)]), `Số bé ${m} phần, số lớn ${n} phần, tổng số phần là ${m} + ${n} = ${m + n}.`, 'Cộng số phần của số bé và số phần của số lớn.'));
    const [m2, n2] = P(RAT);
    qs.push(mq(`Nhìn sơ đồ, tỉ số của số bé và số lớn là:${soDo(m2, n2, { t1: 'Số bé', t2: 'Số lớn', tong: '?' })}`, uniq(`${m2} : ${n2}`, [`${n2} : ${m2}`, `${m2} : ${m2 + n2}`, `${n2} : ${m2 + n2}`]), `Số bé có ${m2} phần, số lớn có ${n2} phần nên tỉ số là ${m2} : ${n2}.`, 'Đếm số ô của mỗi đoạn.'));
    return qs;
  } },
{ id: 't39', so: 'Bài 39', ten: 'Tìm hai số khi biết hiệu và tỉ số', chude: 'Tỉ số và các bài toán liên quan',
  nho: ['Bước 1: <b>Vẽ sơ đồ</b> đoạn thẳng theo tỉ số.', 'Bước 2: Tìm <b>hiệu số phần</b> bằng nhau.', 'Bước 3: Tìm <b>giá trị một phần</b> = hiệu : hiệu số phần.', 'Bước 4: Số bé = giá trị một phần × số phần của số bé; số lớn = số bé + hiệu.'],
  vd: { de: 'Hiệu của hai số là 24. Tỉ số của hai số là ' + fr(3, 5) + '. Tìm hai số.', buoc: ['Vẽ sơ đồ: số bé 3 phần, số lớn 5 phần.' + soDo(3, 5, { t1: 'Số bé', t2: 'Số lớn', hieu: '24' }), 'Hiệu số phần bằng nhau: 5 − 3 = 2 (phần).', 'Giá trị một phần: 24 : 2 = 12.', 'Số bé: 12 × 3 = <b>36</b>. Số lớn: 36 + 24 = <b>60</b>.'] },
  gen() {
    const C = [
      () => { const [m, n] = P(RAT), u = R(4, 30); return { q: D => `Hiệu của hai số là ${N(D)}. Tỉ số của hai số đó là ${fr(m, n)}. Tìm hai số đó.`, t1: 'Số bé', t2: 'Số lớn', un: '', m, n, u }; },
      () => { const [m, n, u] = ratioU([[1, 4], [1, 5], [2, 7], [1, 3], [2, 9], [1, 6]], 26, 45); return { q: D => `Mẹ hơn con ${D} tuổi. Tuổi con bằng ${fr(m, n)} tuổi mẹ. Tính tuổi của mỗi người.`, t1: 'Tuổi con', t2: 'Tuổi mẹ', un: 'tuổi', m, n, u }; },
      () => { const [m, n] = P([[3, 4], [4, 5], [5, 6], [2, 3], [3, 5]]); const u = R(2, 5); return { q: D => `Lớp 5C có số học sinh nữ nhiều hơn số học sinh nam là ${D} bạn. Số học sinh nam bằng ${fr(m, n)} số học sinh nữ. Tìm số học sinh nam, số học sinh nữ.`, t1: 'Học sinh nam', t2: 'Học sinh nữ', un: 'bạn', m, n, u }; },
      () => { const [m, n] = P(RAT), u = R(3, 15); return { q: D => `Một thửa ruộng hình chữ nhật có chiều dài hơn chiều rộng ${D} m. Chiều rộng bằng ${fr(m, n)} chiều dài. Tính chiều rộng và chiều dài.`, t1: 'Chiều rộng', t2: 'Chiều dài', un: 'm', m, n, u }; },
      () => { const [m, n] = P(RAT), u = R(6, 25); return { q: D => `Cửa hàng bán số gạo nếp ít hơn số gạo tẻ là ${N(D)} kg. Số gạo nếp bằng ${fr(m, n)} số gạo tẻ. Hỏi cửa hàng bán mỗi loại bao nhiêu ki-lô-gam?`, t1: 'Gạo nếp', t2: 'Gạo tẻ', un: 'kg', m, n, u }; },
    ];
    const qs = sh(C).slice(0, 4).map(f => hieuTi(f()));
    const [m, n] = P(RAT.filter(([a, b]) => b - a > 1)), u = R(5, 20), D = u * (n - m);
    qs.push(mq(`Bài toán: “Hiệu hai số là ${N(D)}, tỉ số của hai số là ${fr(m, n)}.” Hiệu số phần bằng nhau là:`, uniq(String(n - m), [String(m + n), String(n), String(m), String(n - m + 1)]), `Số lớn ${n} phần, số bé ${m} phần, hiệu số phần là ${n} − ${m} = ${n - m}.`, 'Lấy số phần của số lớn trừ số phần của số bé.'));
    qs.push(mq('Muốn tìm số lớn khi đã biết số bé và hiệu, ta làm thế nào?', ['Lấy số bé cộng với hiệu', 'Lấy số bé trừ đi hiệu', 'Lấy hiệu chia cho số bé', 'Lấy số bé nhân với hiệu'], 'Số lớn hơn số bé đúng bằng hiệu, nên số lớn = số bé + hiệu.'));
    return qs;
  } },
{ id: 't40', so: 'Bài 40', ten: 'Tìm tỉ số phần trăm của hai số', chude: 'Tỉ số và các bài toán liên quan',
  nho: ['Muốn tìm tỉ số phần trăm của a và b: lấy <b>a : b</b>, rồi <b>nhân thương với 100</b> và viết thêm <b>%</b> vào bên phải.', 'Ví dụ: tỉ số phần trăm của 9 và 12: 9 : 12 = 0,75; 0,75 × 100 = 75. Vậy là 75%.'],
  vd: { de: 'Lớp có 40 học sinh, trong đó 18 bạn là nữ. Số học sinh nữ chiếm bao nhiêu phần trăm?', buoc: ['Chia số học sinh nữ cho số học sinh cả lớp: 18 : 40 = 0,45.', 'Nhân với 100: 0,45 × 100 = 45.', 'Viết thêm %: số học sinh nữ chiếm <b>45%</b>.'] },
  gen() {
    const pk = () => { for (;;) { const p = P([5, 10, 12, 15, 20, 25, 30, 35, 40, 45, 60, 65, 75, 80, 85]); const b = P([20, 40, 60, 80, 200, 400, 500, 800]); if (p * b % 100 === 0) return [p * b / 100, b, p]; } };
    const [a1, b1, p1] = pk();
    const b2 = P([20, 25, 40, 50]); let a2 = R(5, b2 - 3); while (a2 * 100 % b2) a2++;
    const b3 = P([4, 5, 8, 10, 20, 25]); const p3 = P([20, 25, 30, 35, 40, 60, 75, 80]);
    const kh = P([200, 400, 500, 800, 1000]), p4 = P([80, 90, 110, 120, 125]);
    const a5 = 2 * R(1, 19) + 1;
    return [
      nq(`Tìm tỉ số phần trăm của ${N(a1)} và ${N(b1)}.`, [{ a: p1, u: '%' }], 'Lấy số thứ nhất chia cho số thứ hai, nhân kết quả với 100 rồi viết thêm %.', `${N(a1)} : ${N(b1)} = ${N(a1 / b1)}<br>${N(a1 / b1)} × 100 = ${N(p1)} → <b>${N(p1)}%</b>`),
      nq(`Lớp 5B có ${b2} học sinh, trong đó có ${a2} học sinh được khen thưởng. Số học sinh được khen thưởng chiếm bao nhiêu phần trăm số học sinh cả lớp?`, [{ a: a2 * 100 / b2, u: '%' }], `Tính ${a2} : ${b2}, rồi nhân với 100.`, `${a2} : ${b2} = ${N(a2 / b2)}<br>${N(a2 / b2)} × 100 = <b>${N(a2 * 100 / b2)}%</b>`),
      nq(`Tìm tỉ số phần trăm của ${N(p3 * b3 / 100)} và ${b3}.`, [{ a: p3, u: '%' }], 'Chia số thập phân cho số tự nhiên, rồi nhân với 100.', `${N(p3 * b3 / 100)} : ${b3} = ${N(p3 / 100)}<br>${N(p3 / 100)} × 100 = <b>${p3}%</b>`),
      nq(`Theo kế hoạch, xưởng may phải làm ${N(kh)} chiếc áo. Thực tế xưởng làm được ${N(kh * p4 / 100)} chiếc áo. Hỏi xưởng đã đạt bao nhiêu phần trăm kế hoạch?`, [{ a: p4, u: '%' }], 'Lấy số áo làm được chia cho số áo theo kế hoạch, rồi nhân với 100. Kết quả có thể lớn hơn 100%.', `${N(kh * p4 / 100)} : ${N(kh)} = ${N(p4 / 100)}<br>${N(p4 / 100)} × 100 = <b>${p4}%</b>`),
      nq(`Tìm tỉ số phần trăm của ${a5} và 40.`, [{ a: a5 * 2.5, u: '%' }], `${a5} : 40 được số thập phân, nhân với 100. Kết quả có thể có chữ số sau dấu phẩy, viết dấu phẩy nhé.`, `${a5} : 40 = ${N(a5 / 40)}<br>${N(a5 / 40)} × 100 = <b>${N(a5 * 2.5)}%</b>`),
      mq('Muốn tìm tỉ số phần trăm của 9 và 12, ta làm thế nào?', ['9 : 12 = 0,75; 0,75 × 100 = 75 → 75%', '12 : 9 rồi nhân với 100', '9 × 12 rồi chia cho 100', '9 + 12 = 21 → 21%'], 'Luôn lấy số thứ nhất chia cho số thứ hai, nhân thương với 100 rồi thêm %.'),
    ];
  } },
{ id: 't41', so: 'Bài 41', ten: 'Tìm giá trị phần trăm của một số', chude: 'Tỉ số và các bài toán liên quan',
  nho: ['Muốn tìm <b>p%</b> của một số, ta lấy số đó <b>chia cho 100 rồi nhân với p</b> (hoặc nhân với p rồi chia cho 100).', 'Ví dụ: 15% của 300 là 300 : 100 × 15 = 45.', 'Thử thách: biết p% của một số là v, muốn tìm số đó ta lấy <b>v : p × 100</b>.'],
  vd: { de: 'Một trường có 800 học sinh, trong đó 52% là học sinh nữ. Trường có bao nhiêu học sinh nữ?', buoc: ['Tìm 1% số học sinh: 800 : 100 = 8 (học sinh).', 'Tìm 52% số học sinh: 8 × 52 = 416.', 'Trường có <b>416 học sinh nữ</b>.'] },
  gen() {
    const p1 = P([10, 15, 20, 25, 30, 40, 45, 60, 75]), N1 = R(2, 30) * 20;
    const p2 = P([15, 20, 25, 30, 35, 40, 45]), N2 = R(3, 15) * 100;
    const M3 = R(2, 20) * 1000000;
    const N4 = P([20, 25, 40]); const p4 = N4 === 25 ? P([12, 20, 24, 36, 40, 60, 80]) : P([10, 15, 20, 25, 30, 35, 40, 45, 60]);
    const p5 = P([10, 20, 25, 50]), x5 = R(11, 99) / 10;
    const p6 = P([10, 20, 25, 40, 50]), N6 = R(2, 20) * 20;
    return [
      nq(`Tìm ${p1}% của ${N(N1)}.`, [{ a: p1 * N1 / 100 }], `Lấy ${N(N1)} chia cho 100 rồi nhân với ${p1}.`, `${N(N1)} : 100 × ${p1} = <b>${N(p1 * N1 / 100)}</b>`),
      nq(`Một cửa hàng có ${N(N2)} kg gạo, đã bán được ${p2}% số gạo đó. Hỏi cửa hàng đã bán được bao nhiêu ki-lô-gam gạo?`, [{ a: p2 * N2 / 100, u: 'kg' }], `Tìm ${p2}% của ${N(N2)}.`, `${N(N2)} : 100 × ${p2} = <b>${N(p2 * N2 / 100)} kg</b>`),
      nq(`Lãi suất tiết kiệm là 0,5% một tháng. Bác Hoa gửi ${N(M3)} đồng. Hỏi sau một tháng bác nhận được bao nhiêu tiền lãi?`, [{ a: M3 * 0.005, u: 'đồng' }], `Tìm 0,5% của ${N(M3)} đồng: chia cho 100 rồi nhân với 0,5.`, `${N(M3)} : 100 × 0,5 = <b>${N(M3 * 0.005)} đồng</b>`),
      nq(`Lớp em có ${N4} bạn, trong đó ${p4}% số bạn tham gia câu lạc bộ cờ vua. Hỏi có bao nhiêu bạn tham gia câu lạc bộ cờ vua?`, [{ a: p4 * N4 / 100, u: 'bạn' }], `Tìm ${p4}% của ${N4}.`, `${N4} × ${p4} : 100 = <b>${N(p4 * N4 / 100)} bạn</b>`),
      nq(`Tìm ${p5}% của ${N(x5)}.`, [{ a: x5 * p5 / 100 }], 'Nhân số thập phân với p rồi chia cho 100 (dời dấu phẩy sang trái 2 chữ số).', `${N(x5)} × ${p5} : 100 = <b>${N(x5 * p5 / 100)}</b>`),
      nq(`Thử thách: ${p6}% của một số là ${N(p6 * N6 / 100)}. Tìm số đó.`, [{ a: N6 }], `Lấy ${N(p6 * N6 / 100)} chia cho ${p6} (được 1%), rồi nhân với 100.`, `${N(p6 * N6 / 100)} : ${p6} × 100 = <b>${N(N6)}</b>`),
    ];
  } },
{ id: 't46', so: 'Bài 45–47', ten: 'Thể tích. Xăng-ti-mét khối, đề-xi-mét khối, mét khối', chude: 'Thể tích. Đơn vị đo thể tích',
  nho: ['1 dm³ = 1000 cm³', '1 m³ = 1000 dm³ = 1 000 000 cm³', '1 dm³ = 1 lít', 'Mỗi đơn vị đo thể tích gấp <b>1000 lần</b> đơn vị bé hơn liền sau. Khi đổi, ta dời dấu phẩy <b>3 chữ số</b>.'],
  vd: { de: 'Đổi 2,5 m³ = … dm³', buoc: ['1 m³ = 1000 dm³ nên ta nhân với 1000.', '2,5 × 1000 = 2500 (dời dấu phẩy sang phải 3 chữ số).', 'Vậy 2,5 m³ = <b>2 500 dm³</b>.'] },
  gen() {
    const a = R(2, 4), b = R(2, 3), c = R(1, 3);
    const conv = sh([
      () => { const k = P([2, 3, 4, 5, 7, 9]); return nq(`${k} dm³ = … cm³`, [{ a: k * 1000, u: 'cm³' }], '1 dm³ = 1000 cm³, nhân với 1000.', `${k} × 1000 = <b>${N(k * 1000)} cm³</b>`); },
      () => { const x = R(11, 99) / 10; return nq(`${N(x)} m³ = … dm³`, [{ a: x * 1000, u: 'dm³' }], '1 m³ = 1000 dm³, dời dấu phẩy sang phải 3 chữ số.', `${N(x)} × 1000 = <b>${N(x * 1000)} dm³</b>`); },
      () => { const n = R(11, 99) * 100; return nq(`${N(n)} cm³ = … dm³`, [{ a: n / 1000, u: 'dm³' }], '1000 cm³ = 1 dm³, chia cho 1000 (dời dấu phẩy sang trái 3 chữ số).', `${N(n)} : 1000 = <b>${N(n / 1000)} dm³</b>`); },
      () => { const k = R(2, 30); return nq(`Một chai nước có thể tích ${k} dm³. Chai đó chứa được bao nhiêu lít nước?`, [{ a: k, u: 'lít' }], '1 dm³ = 1 lít.', `${k} dm³ = <b>${k} lít</b>`); },
      () => { const n = R(2, 9) * 1000; return nq(`${N(n)} dm³ = … m³`, [{ a: n / 1000, u: 'm³' }], '1000 dm³ = 1 m³.', `${N(n)} : 1000 = <b>${N(n / 1000)} m³</b>`); },
    ]).slice(0, 3).map(f => f());
    const k = R(2, 6), dl = P([-1, 0, 5]);
    const cmp = dl < 0 ? '>' : dl > 0 ? '<' : '=';
    return [
      nq(`Hình hộp dưới đây được xếp từ các hình lập phương nhỏ cạnh 1 cm. Thể tích của hình là bao nhiêu xăng-ti-mét khối?${khoi(a, b, c)}`, [{ a: a * b * c, u: 'cm³' }], 'Đếm số hình lập phương ở một lớp (số hàng × số cột), rồi nhân với số lớp. Con có thể đánh dấu vào giấy nháp khi đếm.', `Một lớp có ${a} × ${b} = ${a * b} hình. Có ${c} lớp: ${a * b} × ${c} = <b>${a * b * c} cm³</b>`),
      ...conv,
      mq(`Chọn dấu thích hợp: ${k} m³ … ${N(k * 1000 + dl)} dm³`, ['>', '<', '='], `${k} m³ = ${N(k * 1000)} dm³, so sánh với ${N(k * 1000 + dl)} dm³ ta được dấu “${cmp}”.`, 'Đổi về cùng đơn vị dm³ rồi so sánh.', true, ['>', '<', '='].indexOf(cmp)),
      mq('Đơn vị nào thích hợp nhất để đo thể tích một bể bơi?', ['m³', 'cm³', 'dm³'], 'Bể bơi rất lớn nên dùng mét khối (m³).'),
    ];
  } },
{ id: 't50', so: 'Bài 50', ten: 'Diện tích xung quanh, toàn phần của hình hộp chữ nhật', chude: 'Diện tích và thể tích của một số hình khối',
  nho: ['<b>Diện tích xung quanh</b> = chu vi đáy × chiều cao = (dài + rộng) × 2 × cao.', '<b>Diện tích toàn phần</b> = diện tích xung quanh + diện tích hai đáy (2 × dài × rộng).', 'Các kích thước phải cùng đơn vị đo.'],
  vd: { de: 'Hình hộp chữ nhật dài 5 cm, rộng 4 cm, cao 3 cm. Tính diện tích xung quanh và diện tích toàn phần.' + hop(5, 4, 3, 'cm'), buoc: ['Chu vi đáy: (5 + 4) × 2 = 18 (cm).', 'Diện tích xung quanh: 18 × 3 = <b>54 cm²</b>.', 'Diện tích một đáy: 5 × 4 = 20 (cm²).', 'Diện tích toàn phần: 54 + 20 × 2 = <b>94 cm²</b>.'] },
  gen() {
    const one = (dec) => {
      let a = R(5, 12), b = R(3, a - 1), c = R(2, 8);
      if (dec) { a = R(9, 20) / 2; b = R(4, Math.floor(a * 2) - 1) / 2; c = R(2, 8); }
      const xq = (a + b) * 2 * c, tp = xq + 2 * a * b;
      return nq(`Tính diện tích xung quanh và diện tích toàn phần của hình hộp chữ nhật có chiều dài ${N(a)} cm, chiều rộng ${N(b)} cm, chiều cao ${N(c)} cm.${hop(a, b, c, 'cm')}`, [{ l: 'Diện tích xung quanh', a: xq, u: 'cm²' }, { l: 'Diện tích toàn phần', a: tp, u: 'cm²' }],
        'Tìm chu vi đáy (dài + rộng) × 2, nhân với chiều cao. Sau đó cộng thêm diện tích hai đáy.',
        `Chu vi đáy: (${N(a)} + ${N(b)}) × 2 = ${N((a + b) * 2)} (cm)<br>Diện tích xung quanh: ${N((a + b) * 2)} × ${N(c)} = <b>${N(xq)} cm²</b><br>Diện tích toàn phần: ${N(xq)} + ${N(a)} × ${N(b)} × 2 = <b>${N(tp)} cm²</b>`);
    };
    const a = R(4, 8), b = R(2, a - 1), c = R(2, 5);
    const hop0 = (a + b) * 2 * c + a * b;
    return [one(false), one(false), one(true),
      nq(`Người ta làm một cái hộp <b>không có nắp</b> dạng hình hộp chữ nhật, dài ${a} dm, rộng ${b} dm, cao ${c} dm. Tính diện tích bìa cần dùng (không tính mép dán).`, [{ a: hop0, u: 'dm²' }], 'Hộp không nắp chỉ có diện tích xung quanh và <b>một</b> mặt đáy.', `Diện tích xung quanh: (${a} + ${b}) × 2 × ${c} = ${(a + b) * 2 * c} (dm²)<br>Diện tích đáy: ${a} × ${b} = ${a * b} (dm²)<br>Bìa cần dùng: ${(a + b) * 2 * c} + ${a * b} = <b>${hop0} dm²</b>`),
      mq('Diện tích xung quanh của hình hộp chữ nhật bằng:', ['Chu vi đáy nhân với chiều cao', 'Diện tích đáy nhân với chiều cao', 'Chiều dài nhân với chiều rộng', 'Tổng diện tích của 6 mặt'], 'Diện tích xung quanh = chu vi đáy × chiều cao.'),
    ];
  } },
{ id: 't51', so: 'Bài 51', ten: 'Diện tích xung quanh, toàn phần của hình lập phương', chude: 'Diện tích và thể tích của một số hình khối',
  nho: ['Hình lập phương có 6 mặt là các hình vuông bằng nhau.', '<b>Diện tích xung quanh</b> = diện tích một mặt × 4 = cạnh × cạnh × 4.', '<b>Diện tích toàn phần</b> = diện tích một mặt × 6 = cạnh × cạnh × 6.'],
  vd: { de: 'Hình lập phương cạnh 5 cm. Tính diện tích xung quanh và diện tích toàn phần.', buoc: ['Diện tích một mặt: 5 × 5 = 25 (cm²).', 'Diện tích xung quanh: 25 × 4 = <b>100 cm²</b>.', 'Diện tích toàn phần: 25 × 6 = <b>150 cm²</b>.'] },
  gen() {
    const one = (a, u) => nq(`Tính diện tích xung quanh và diện tích toàn phần của hình lập phương có cạnh ${N(a)} ${u}.`, [{ l: 'Diện tích xung quanh', a: a * a * 4, u: u + '²' }, { l: 'Diện tích toàn phần', a: a * a * 6, u: u + '²' }],
      'Tính diện tích một mặt (cạnh × cạnh), rồi nhân với 4 và với 6.', `Một mặt: ${N(a)} × ${N(a)} = ${N(a * a)} (${u}²)<br>Xung quanh: ${N(a * a)} × 4 = <b>${N(a * a * 4)} ${u}²</b><br>Toàn phần: ${N(a * a)} × 6 = <b>${N(a * a * 6)} ${u}²</b>`);
    const a3 = R(3, 9), s = R(2, 9);
    return [one(R(2, 12), 'cm'), one(R(3, 9), 'dm'), one(R(11, 25) / 10, 'm'),
      nq(`Một cái hộp hình lập phương <b>không có nắp</b> có cạnh ${a3} dm. Tính diện tích bìa dùng để làm hộp.`, [{ a: a3 * a3 * 5, u: 'dm²' }], 'Hộp không nắp có 5 mặt.', `Diện tích một mặt: ${a3} × ${a3} = ${a3 * a3} (dm²)<br>Hộp có 5 mặt: ${a3 * a3} × 5 = <b>${a3 * a3 * 5} dm²</b>`),
      nq(`Diện tích toàn phần của một hình lập phương là ${s * s * 6} cm². Tính cạnh của hình lập phương.`, [{ l: 'Cạnh', a: s, u: 'cm' }], 'Chia diện tích toàn phần cho 6 để có diện tích một mặt, rồi tìm số nhân với chính nó bằng diện tích đó.', `Diện tích một mặt: ${s * s * 6} : 6 = ${s * s} (cm²)<br>Vì ${s} × ${s} = ${s * s} nên cạnh là <b>${s} cm</b>`),
      mq('Diện tích toàn phần của hình lập phương bằng diện tích một mặt nhân với:', ['6', '4', '2', '8'], 'Hình lập phương có 6 mặt bằng nhau.'),
    ];
  } },
{ id: 't52', so: 'Bài 52–53', ten: 'Thể tích hình hộp chữ nhật, hình lập phương', chude: 'Diện tích và thể tích của một số hình khối',
  nho: ['<b>Thể tích hình hộp chữ nhật</b> = chiều dài × chiều rộng × chiều cao (cùng đơn vị).', '<b>Thể tích hình lập phương</b> = cạnh × cạnh × cạnh.', '1 dm³ = 1 lít; 1 m³ = 1000 lít.'],
  vd: { de: 'Bể nước dạng hình hộp chữ nhật dài 2 m, rộng 1,5 m, cao 1 m. Bể chứa được nhiều nhất bao nhiêu lít nước?', buoc: ['Thể tích bể: 2 × 1,5 × 1 = 3 (m³).', 'Đổi: 3 m³ = 3000 dm³.', 'Vì 1 dm³ = 1 lít nên bể chứa được <b>3000 lít</b> nước.'] },
  gen() {
    const a = R(4, 12), b = R(2, a - 1), c = R(2, 9), s = R(2, 10);
    const a3 = R(5, 20) / 2, b3 = R(2, 8) / 2, c3 = R(2, 6);
    const d4 = R(2, 4), r4 = P([1, 1.5, 2]), h4 = P([1, 1.2, 1.5]);
    const q = R(3, 5);
    const v1 = q * q * q, v2 = (q + 1) * q * (q - 1);
    return [
      nq(`Tính thể tích hình hộp chữ nhật có chiều dài ${a} cm, chiều rộng ${b} cm, chiều cao ${c} cm.${hop(a, b, c, 'cm')}`, [{ a: a * b * c, u: 'cm³' }], 'Nhân ba kích thước với nhau.', `${a} × ${b} × ${c} = <b>${N(a * b * c)} cm³</b>`),
      nq(`Tính thể tích hình lập phương có cạnh ${s} dm.`, [{ a: s * s * s, u: 'dm³' }], 'Cạnh × cạnh × cạnh.', `${s} × ${s} × ${s} = <b>${N(s * s * s)} dm³</b>`),
      nq(`Tính thể tích hình hộp chữ nhật có chiều dài ${N(a3)} m, chiều rộng ${N(b3)} m, chiều cao ${c3} m.`, [{ a: a3 * b3 * c3, u: 'm³' }], 'Nhân ba kích thước, chú ý dấu phẩy.', `${N(a3)} × ${N(b3)} × ${c3} = <b>${N(a3 * b3 * c3)} m³</b>`),
      nq(`Một bể nước dạng hình hộp chữ nhật dài ${d4} m, rộng ${N(r4)} m, cao ${N(h4)} m. Bể chứa được nhiều nhất bao nhiêu lít nước?`, [{ a: d4 * r4 * h4 * 1000, u: 'lít' }], 'Tính thể tích theo m³, đổi ra dm³ (nhân 1000), rồi nhớ 1 dm³ = 1 lít.', `Thể tích: ${d4} × ${N(r4)} × ${N(h4)} = ${N(d4 * r4 * h4)} (m³) = ${N(d4 * r4 * h4 * 1000)} dm³<br>Bể chứa được <b>${N(d4 * r4 * h4 * 1000)} lít</b>`),
      mq(`Hình lập phương cạnh ${q} cm và hình hộp chữ nhật kích thước ${q + 1} cm, ${q} cm, ${q - 1} cm. Hình nào có thể tích lớn hơn?`, ['Hình lập phương', 'Hình hộp chữ nhật', 'Bằng nhau'], `Lập phương: ${q} × ${q} × ${q} = ${v1} cm³. Hộp chữ nhật: ${q + 1} × ${q} × ${q - 1} = ${v2} cm³. Vậy hình lập phương lớn hơn.`, 'Tính thể tích từng hình rồi so sánh.'),
    ];
  } },
{ id: 't56', so: 'Bài 56–57', ten: 'Đơn vị đo thời gian. Cộng, trừ số đo thời gian', chude: 'Số đo thời gian. Vận tốc. Chuyển động đều',
  nho: ['1 thế kỉ = 100 năm; 1 năm = 12 tháng; 1 ngày = 24 giờ.', '1 giờ = 60 phút; 1 phút = 60 giây.', 'Cộng, trừ: đặt tính thẳng cột theo từng đơn vị. Nếu số phút ≥ 60 thì đổi <b>60 phút = 1 giờ</b>.', 'Khi trừ, nếu số phút bị trừ bé hơn thì <b>đổi 1 giờ = 60 phút</b> rồi trừ.'],
  vd: { de: 'Tính: 2 giờ 45 phút + 1 giờ 30 phút', buoc: ['Cộng giờ với giờ, phút với phút: 3 giờ 75 phút.', '75 phút = 1 giờ 15 phút.', 'Vậy kết quả là <b>4 giờ 15 phút</b>.'] },
  gen() {
    const H = R(1, 4), M = P([10, 15, 20, 30, 45]);
    const conv2 = P([['năm', 'tháng', 12, R(2, 6)], ['ngày', 'giờ', 24, R(2, 5)], ['phút', 'giây', 60, R(2, 9)], ['thế kỉ', 'năm', 100, R(2, 5)]]);
    const Y = P([938, 1010, 1288, 1428, 1802, 1945, 1975, 2026]), C = Math.floor((Y - 1) / 100) + 1;
    const h1 = R(1, 5), m1 = R(25, 55), h2 = R(1, 4), m2 = R(60 - m1 + 1, 55);
    const s = (h1 + h2) * 60 + m1 + m2;
    const h3 = R(4, 8), m3 = R(5, 30), h4 = R(1, h3 - 1), m4 = R(m3 + 5, 55);
    const d = (h3 * 60 + m3) - (h4 * 60 + m4);
    const st = R(7, 19) * 60 + P([0, 15, 30, 45]), du = R(1, 2) * 60 + P([15, 20, 40, 45]), en = st + du;
    const hm = x => `${Math.floor(x / 60)} giờ ${x % 60} phút`;
    return [
      nq(`${H} giờ ${M} phút = … phút`, [{ a: H * 60 + M, u: 'phút' }], '1 giờ = 60 phút. Đổi số giờ ra phút rồi cộng thêm số phút.', `${H} × 60 + ${M} = <b>${H * 60 + M} phút</b>`),
      nq(`${conv2[3]} ${conv2[0]} = … ${conv2[1]}`, [{ a: conv2[3] * conv2[2], u: conv2[1] }], `1 ${conv2[0]} = ${conv2[2]} ${conv2[1]}.`, `${conv2[3]} × ${conv2[2]} = <b>${conv2[3] * conv2[2]} ${conv2[1]}</b>`),
      mq(`Năm ${Y} thuộc thế kỉ thứ mấy?`, uniq('Thế kỉ ' + ROMA(C), ['Thế kỉ ' + ROMA(C - 1), 'Thế kỉ ' + ROMA(C + 1), 'Thế kỉ ' + ROMA(C - 2)]), `Thế kỉ ${ROMA(C)} tính từ năm ${(C - 1) * 100 + 1} đến năm ${C * 100}, nên năm ${Y} thuộc thế kỉ ${ROMA(C)}.`, 'Thế kỉ I: năm 1 đến năm 100; thế kỉ II: năm 101 đến năm 200; …'),
      nq(`Tính: ${h1} giờ ${m1} phút + ${h2} giờ ${m2} phút`, [{ l: 'Giờ', a: Math.floor(s / 60), u: 'giờ' }, { l: 'Phút', a: s % 60, u: 'phút' }], 'Cộng riêng giờ và phút. Nếu số phút từ 60 trở lên, đổi 60 phút thành 1 giờ.', `${h1 + h2} giờ ${m1 + m2} phút = <b>${hm(s)}</b> (vì ${m1 + m2} phút = 1 giờ ${m1 + m2 - 60} phút)`),
      nq(`Tính: ${h3} giờ ${m3} phút − ${h4} giờ ${m4} phút`, [{ l: 'Giờ', a: Math.floor(d / 60), u: 'giờ' }, { l: 'Phút', a: d % 60, u: 'phút' }], `${m3} phút bé hơn ${m4} phút, nên đổi 1 giờ = 60 phút: ${h3} giờ ${m3} phút = ${h3 - 1} giờ ${m3 + 60} phút.`, `${h3 - 1} giờ ${m3 + 60} phút − ${h4} giờ ${m4} phút = <b>${hm(d)}</b>`),
      nq(`Một bộ phim bắt đầu lúc ${hm(st)} và kéo dài ${hm(du)}. Hỏi phim kết thúc lúc mấy giờ?`, [{ l: 'Giờ', a: Math.floor(en / 60), u: 'giờ' }, { l: 'Phút', a: en % 60, u: 'phút' }], 'Lấy giờ bắt đầu cộng với thời gian kéo dài.', `${hm(st)} + ${hm(du)} = <b>${hm(en)}</b>`),
    ];
  } },
{ id: 't58', so: 'Bài 58', ten: 'Nhân, chia số đo thời gian với một số', chude: 'Số đo thời gian. Vận tốc. Chuyển động đều',
  nho: ['<b>Nhân</b>: nhân từng đơn vị (giờ, phút) với số đó, rồi đổi nếu số phút ≥ 60.', '<b>Chia</b>: chia từng đơn vị từ lớn đến bé. Nếu giờ còn dư thì đổi ra phút, cộng vào số phút rồi chia tiếp.', 'Có thể đổi hết ra phút để tính cho dễ.'],
  vd: { de: 'Tính: 3 giờ 20 phút : 4', buoc: ['Đổi ra phút: 3 giờ 20 phút = 180 + 20 = 200 phút.', 'Chia: 200 : 4 = 50 phút.', 'Kết quả: <b>50 phút</b>.'] },
  gen() {
    const hm = x => `${Math.floor(x / 60)} giờ ${x % 60} phút`;
    const h1 = R(1, 3), m1 = P([15, 20, 25, 35, 40, 45]), k1 = R(2, 5), t1 = (h1 * 60 + m1) * k1;
    const k2 = R(2, 5); let per2 = R(70, 130); const t2 = per2 * k2;
    const m3 = R(2, 6), s3 = P([15, 20, 25, 35, 40, 45]), k3 = R(2, 4), t3 = (m3 * 60 + s3) * k3;
    const p4 = P([20, 25, 30, 35, 40]), t4 = p4 * 7;
    const k5 = P([3, 4, 5]), per5 = R(30, 59), t5 = per5 * k5;
    return [
      nq(`Tính: ${h1} giờ ${m1} phút × ${k1}`, [{ l: 'Giờ', a: Math.floor(t1 / 60), u: 'giờ' }, { l: 'Phút', a: t1 % 60, u: 'phút' }], 'Nhân giờ với số đó, nhân phút với số đó, rồi đổi phút ra giờ nếu đủ 60.', `${h1 * k1} giờ ${m1 * k1} phút = <b>${hm(t1)}</b>`),
      nq(`Tính: ${hm(t2)} : ${k2}`, [{ l: 'Giờ', a: Math.floor(per2 / 60), u: 'giờ' }, { l: 'Phút', a: per2 % 60, u: 'phút' }], 'Đổi hết ra phút rồi chia.', `${hm(t2)} = ${t2} phút<br>${t2} : ${k2} = ${per2} phút = <b>${hm(per2)}</b>`),
      nq(`Tính: ${m3} phút ${s3} giây × ${k3}`, [{ l: 'Phút', a: Math.floor(t3 / 60), u: 'phút' }, { l: 'Giây', a: t3 % 60, u: 'giây' }], '1 phút = 60 giây. Nhân từng đơn vị rồi đổi giây ra phút.', `${m3 * k3} phút ${s3 * k3} giây = <b>${Math.floor(t3 / 60)} phút ${t3 % 60} giây</b>`),
      nq(`Mỗi ngày Lan đọc sách ${p4} phút. Hỏi trong một tuần (7 ngày) Lan đọc sách hết bao nhiêu thời gian?`, [{ l: 'Giờ', a: Math.floor(t4 / 60), u: 'giờ' }, { l: 'Phút', a: t4 % 60, u: 'phút' }], `Nhân ${p4} phút với 7, rồi đổi ra giờ và phút.`, `${p4} × 7 = ${t4} phút = <b>${hm(t4)}</b>`),
      nq(`Một người thợ làm ${k5} sản phẩm hết ${hm(t5)}. Hỏi trung bình làm một sản phẩm hết bao nhiêu phút?`, [{ a: per5, u: 'phút' }], 'Đổi thời gian ra phút rồi chia cho số sản phẩm.', `${hm(t5)} = ${t5} phút<br>${t5} : ${k5} = <b>${per5} phút</b>`),
    ];
  } },
{ id: 't59', so: 'Bài 59', ten: 'Vận tốc của một chuyển động đều', chude: 'Số đo thời gian. Vận tốc. Chuyển động đều',
  nho: ['Muốn tính vận tốc, ta lấy <b>quãng đường chia cho thời gian</b>: v = s : t.', 'Đơn vị vận tốc đi theo đơn vị quãng đường và thời gian: <b>km/giờ</b>, <b>m/phút</b>, <b>m/giây</b>.', 'Nếu thời gian có phút, đổi ra giờ: 30 phút = 0,5 giờ; 15 phút = 0,25 giờ.'],
  vd: { de: 'Một ô tô đi 150 km trong 3 giờ. Tính vận tốc của ô tô.', buoc: ['Vận tốc = quãng đường : thời gian.', '150 : 3 = 50.', 'Vận tốc của ô tô là <b>50 km/giờ</b>.'] },
  gen() {
    const v1 = P([36, 40, 45, 48, 50, 54, 60]), t1 = R(2, 4);
    const v2 = P([30, 36, 40, 42, 48]);
    const v3 = R(4, 8), t3 = P([10, 12, 15, 20, 25]);
    const v4 = P([150, 180, 200, 250]), t4 = P([10, 12, 20]);
    const a = P([[120, 3], [150, 3], [160, 4], [180, 4]]), b = P([[90, 2], [100, 2], [135, 3], [92, 2]]);
    const va = a[0] / a[1], vb = b[0] / b[1];
    const ans = va > vb ? 'Xe A' : va < vb ? 'Xe B' : 'Hai xe nhanh bằng nhau';
    return [
      nq(`Một ô tô đi quãng đường ${v1 * t1} km hết ${t1} giờ. Tính vận tốc của ô tô.`, [{ a: v1, u: 'km/giờ' }], 'Vận tốc = quãng đường : thời gian.', `${v1 * t1} : ${t1} = <b>${v1} km/giờ</b>`),
      nq(`Một xe máy đi quãng đường ${N(v2 * 1.5)} km hết 1 giờ 30 phút. Tính vận tốc của xe máy.`, [{ a: v2, u: 'km/giờ' }], 'Đổi 1 giờ 30 phút = 1,5 giờ rồi lấy quãng đường chia cho 1,5.', `1 giờ 30 phút = 1,5 giờ<br>${N(v2 * 1.5)} : 1,5 = <b>${v2} km/giờ</b>`),
      nq(`Một vận động viên chạy ${v3 * t3} m hết ${t3} giây. Tính vận tốc chạy của vận động viên đó.`, [{ a: v3, u: 'm/giây' }], 'Quãng đường tính bằng mét, thời gian tính bằng giây nên vận tốc là m/giây.', `${v3 * t3} : ${t3} = <b>${v3} m/giây</b>`),
      nq(`Một người đi xe đạp được ${N(v4 * t4 / 1000)} km trong ${t4} phút. Tính vận tốc của người đó theo đơn vị m/phút.`, [{ a: v4, u: 'm/phút' }], 'Đổi ki-lô-mét ra mét (nhân 1000) rồi chia cho số phút.', `${N(v4 * t4 / 1000)} km = ${N(v4 * t4)} m<br>${N(v4 * t4)} : ${t4} = <b>${v4} m/phút</b>`),
      mq(`Xe A đi ${a[0]} km trong ${a[1]} giờ. Xe B đi ${b[0]} km trong ${b[1]} giờ. Xe nào đi nhanh hơn?`, [ans, ...['Xe A', 'Xe B', 'Hai xe nhanh bằng nhau'].filter(x => x !== ans)], `Vận tốc xe A: ${a[0]} : ${a[1]} = ${N(va)} km/giờ. Vận tốc xe B: ${b[0]} : ${b[1]} = ${N(vb)} km/giờ.`, 'Tính vận tốc của từng xe rồi so sánh.'),
      mq('Muốn tính vận tốc, ta lấy:', ['Quãng đường chia cho thời gian', 'Thời gian chia cho quãng đường', 'Quãng đường nhân với thời gian', 'Quãng đường cộng thời gian'], 'v = s : t.'),
    ];
  } },
{ id: 't60', so: 'Bài 60', ten: 'Quãng đường, thời gian của một chuyển động đều', chude: 'Số đo thời gian. Vận tốc. Chuyển động đều',
  nho: ['<b>Quãng đường</b> = vận tốc × thời gian: s = v × t.', '<b>Thời gian</b> = quãng đường : vận tốc: t = s : v.', 'Đổi thời gian lẻ: 0,5 giờ = 30 phút; 0,25 giờ = 15 phút; 0,75 giờ = 45 phút.'],
  vd: { de: 'Một người đi xe máy với vận tốc 40 km/giờ trong 2,5 giờ. Tính quãng đường đi được.', buoc: ['Quãng đường = vận tốc × thời gian.', '40 × 2,5 = 100.', 'Quãng đường đi được là <b>100 km</b>.'] },
  gen() {
    const hm = x => `${Math.floor(x / 60)} giờ ${x % 60} phút`;
    const v1 = P([35, 40, 42, 45, 48, 55]), t1 = R(2, 4);
    const v2 = P([12, 14, 16, 18, 36, 44]);
    const v3 = P([40, 45, 50, 60]), t3 = R(2, 5);
    const v4 = P([40, 48, 60]), m4 = P([45, 75, 90, 150]), s4 = v4 * m4 / 60;
    const v5 = P([40, 48, 60]), m5 = P([45, 75, 90]), s5 = v5 * m5 / 60, st5 = R(6, 9) * 60 + P([0, 15, 30]), en5 = st5 + m5;
    return [
      nq(`Một ô tô đi với vận tốc ${v1} km/giờ trong ${t1} giờ. Tính quãng đường ô tô đi được.`, [{ a: v1 * t1, u: 'km' }], 'Quãng đường = vận tốc × thời gian.', `${v1} × ${t1} = <b>${v1 * t1} km</b>`),
      nq(`Một người đi xe đạp với vận tốc ${v2} km/giờ trong 2,5 giờ. Tính quãng đường người đó đi được.`, [{ a: v2 * 2.5, u: 'km' }], 'Nhân vận tốc với 2,5.', `${v2} × 2,5 = <b>${N(v2 * 2.5)} km</b>`),
      nq(`Quãng đường AB dài ${v3 * t3} km. Một ô tô đi với vận tốc ${v3} km/giờ. Hỏi ô tô đi hết quãng đường AB trong bao lâu?`, [{ a: t3, u: 'giờ' }], 'Thời gian = quãng đường : vận tốc.', `${v3 * t3} : ${v3} = <b>${t3} giờ</b>`),
      nq(`Một xe máy đi quãng đường ${s4} km với vận tốc ${v4} km/giờ. Tính thời gian xe máy đi hết quãng đường (viết theo giờ và phút).`, [{ l: 'Giờ', a: Math.floor(m4 / 60), u: 'giờ' }, { l: 'Phút', a: m4 % 60, u: 'phút' }], 'Tính s : v được số giờ (có thể là số thập phân), rồi đổi phần lẻ ra phút (nhân 60).', `${s4} : ${v4} = ${N(m4 / 60)} giờ = <b>${hm(m4)}</b>`),
      nq(`Một ô tô khởi hành lúc ${hm(st5)}, đi quãng đường ${s5} km với vận tốc ${v5} km/giờ. Hỏi ô tô đến nơi lúc mấy giờ?`, [{ l: 'Giờ', a: Math.floor(en5 / 60), u: 'giờ' }, { l: 'Phút', a: en5 % 60, u: 'phút' }], 'Tìm thời gian đi (s : v), đổi ra giờ và phút, rồi cộng với giờ khởi hành.', `Thời gian đi: ${s5} : ${v5} = ${N(m5 / 60)} giờ = ${hm(m5)}<br>Đến nơi lúc: ${hm(st5)} + ${hm(m5)} = <b>${hm(en5)}</b>`),
      mq('Muốn tính quãng đường, ta lấy:', ['Vận tốc nhân với thời gian', 'Vận tốc chia cho thời gian', 'Thời gian chia cho vận tốc', 'Vận tốc cộng thời gian'], 's = v × t.'),
    ];
  } },
{ id: 't63', so: 'Bài 63–65', ten: 'Thống kê. Biểu đồ hình quạt tròn', chude: 'Một số yếu tố thống kê và xác suất',
  nho: ['Biểu đồ hình quạt tròn cho biết <b>mỗi phần chiếm bao nhiêu phần trăm</b> so với tổng thể (cả hình tròn là 100%).', 'Muốn biết số lượng của một phần: tìm p% của tổng số.', 'Tỉ số của số lần một sự kiện xảy ra và tổng số lần thực hiện, ví dụ: tung đồng xu 10 lần, 4 lần mặt ngửa → tỉ số 4 : 10.'],
  vd: { de: 'Lớp có 40 bạn, 25% số bạn thích bơi. Có bao nhiêu bạn thích bơi?', buoc: ['Tìm 25% của 40.', '40 : 100 × 25 = 10.', 'Có <b>10 bạn</b> thích bơi.'] },
  gen() {
    const sets = [[40, 25, 20, 15], [35, 30, 25, 10], [45, 20, 25, 10], [30, 35, 20, 15]];
    const pct = P(sets), names = sh(['Bóng đá', 'Bơi lội', 'Cầu lông', 'Cờ vua']);
    const data = names.map((n, i) => [n, pct[i]]);
    const tot = P([40, 80, 120, 200]);
    const max = data.reduce((m, d) => d[1] > m[1] ? d : m);
    const k = R(1, 3), dk = data[k], two = [data[0], data[3]];
    const T = P([10, 20, 25, 50]), h = R(2, T - 2);
    const T2 = P([20, 25, 50]), k2 = R(2, T2 / 2);
    const fig = quat(data, `Môn thể thao yêu thích của ${tot} bạn học sinh`);
    return [
      mq(`Quan sát biểu đồ. Môn thể thao nào được nhiều bạn yêu thích nhất?${fig}`, [max[0], ...names.filter(n => n !== max[0])], `${max[0]} chiếm ${max[1]}%, phần lớn nhất trên biểu đồ.`, 'Tìm phần hình quạt lớn nhất.'),
      nq(`Theo biểu đồ, có bao nhiêu bạn thích môn ${dk[0]}?${fig}`, [{ a: tot * dk[1] / 100, u: 'bạn' }], `Tìm ${dk[1]}% của ${tot}.`, `${tot} : 100 × ${dk[1]} = <b>${tot * dk[1] / 100} bạn</b>`),
      nq(`Theo biểu đồ, số bạn thích ${two[0][0]} và ${two[1][0]} chiếm tất cả bao nhiêu phần trăm?${fig}`, [{ a: two[0][1] + two[1][1], u: '%' }], 'Cộng hai tỉ số phần trăm.', `${two[0][1]}% + ${two[1][1]}% = <b>${two[0][1] + two[1][1]}%</b>`),
      mq(`Tung một đồng xu ${T} lần, có ${h} lần xuất hiện mặt ngửa. Tỉ số của số lần xuất hiện mặt ngửa và tổng số lần tung là:`, uniq(`${h} : ${T}`, [`${T} : ${h}`, `${T - h} : ${T}`, `${h} : ${T - h}`]), `Số lần mặt ngửa là ${h}, tổng số lần tung là ${T}, nên tỉ số là ${h} : ${T}.`),
      nq(`Gieo một con xúc xắc ${T2} lần, có ${k2} lần xuất hiện mặt 6 chấm. Số lần xuất hiện mặt 6 chấm chiếm bao nhiêu phần trăm tổng số lần gieo?`, [{ a: k2 * 100 / T2, u: '%' }], `Tính ${k2} : ${T2} rồi nhân với 100.`, `${k2} : ${T2} = ${N(k2 / T2)}; ${N(k2 / T2)} × 100 = <b>${N(k2 * 100 / T2)}%</b>`),
      mq('Biểu đồ hình quạt tròn thường dùng để biểu diễn:', ['Tỉ số phần trăm của các phần so với tổng thể', 'Nhiệt độ trong một ngày', 'Chiều cao của các bạn', 'Đường đi từ nhà đến trường'], 'Cả hình tròn là 100%, mỗi hình quạt là một phần của tổng thể.'),
    ];
  } },
];
// Ôn tập cuối năm: trộn câu hỏi của các bài trước
TOAN.push({ id: 't75', so: 'Bài 68–75', ten: 'Ôn tập cuối năm', chude: 'Ôn tập cuối năm',
  nho: ['Bài ôn tập trộn câu hỏi của tất cả các bài: tỉ số phần trăm, thể tích, diện tích, thời gian, vận tốc, thống kê.', 'Gặp câu nào chưa nhớ cách làm, con bấm <b>Gợi ý</b> để xem lại.', 'Mỗi lần vào ôn tập, máy ra đề mới.'],
  vd: { de: 'Mẹo làm bài ôn tập', buoc: ['Đọc kĩ đề, gạch chân cái đã cho và cái phải tìm (viết ra giấy nháp).', 'Nhớ lại công thức của dạng bài đó.', 'Tính cẩn thận, viết đúng đơn vị và <b>kiểm tra lại</b> trước khi bấm Kiểm tra.'] },
  gen() { return sh(TOAN.filter(b => b.id !== 't75')).slice(0, 8).map(b => P(b.gen())); } });

/* ---------- TIẾNG VIỆT 5 ---------- */
const mc = (q, o, l, g, keep, a) => ({ t: 'mc', q, o, l, g, keep, a });
const TV = [
{ id: 'v1', so: 'Luyện từ và câu', ten: 'Câu đơn và câu ghép', chude: 'Câu',
  nho: ['<b>Câu đơn</b> có một cụm chủ ngữ – vị ngữ (C – V). Ví dụ: <i>Chim hót líu lo.</i>', '<b>Câu ghép</b> có từ hai cụm C – V trở lên. Mỗi cụm C – V gọi là một <b>vế câu</b>.', 'Các vế câu ghép được nối bằng dấu phẩy, dấu chấm phẩy hoặc từ nối (và, nhưng, còn, vì … nên …).'],
  vd: { de: 'Câu “Mặt trời lên cao, sương sớm tan dần.” là câu đơn hay câu ghép?', buoc: ['Tìm cụm C – V thứ nhất: <u>Mặt trời</u> / <u>lên cao</u>.', 'Tìm cụm C – V thứ hai: <u>sương sớm</u> / <u>tan dần</u>.', 'Có 2 cụm C – V nên đây là <b>câu ghép</b>.'] },
  cau: [
    mc('Câu nào dưới đây là câu ghép?', ['Trời đổ mưa, những tán lá reo vui.', 'Đàn chim sẻ ríu rít trên mái nhà.', 'Buổi sáng, em đi học từ rất sớm.', 'Cánh đồng lúa chín vàng óng.'], 'Câu “Trời đổ mưa, những tán lá reo vui.” có 2 cụm C – V: <i>trời / đổ mưa</i> và <i>những tán lá / reo vui</i>.', 'Tìm câu có hai cụm “ai – làm gì / thế nào”.'),
    mc('Câu “Gió thổi mạnh, sóng biển dâng cao.” có mấy vế câu?', ['1 vế', '2 vế', '3 vế'], 'Vế 1: <i>Gió / thổi mạnh</i>. Vế 2: <i>sóng biển / dâng cao</i>.', '', true, 1),
    mc('Câu “Mẹ em là cô giáo dạy Toán.” là:', ['Câu đơn', 'Câu ghép'], 'Câu chỉ có một cụm C – V: <i>Mẹ em / là cô giáo dạy Toán</i>.', '', true),
    mc('Trong câu “Bố đọc báo, còn em làm bài tập.”, chủ ngữ của vế thứ hai là:', ['em', 'Bố', 'bài tập', 'đọc báo'], 'Vế thứ hai: <i>em</i> (chủ ngữ) / <i>làm bài tập</i> (vị ngữ).'),
    { t: 'order', q: 'Sắp xếp các phần để tạo thành câu ghép đúng:', o: ['Vì trời mưa to', 'nên', 'con đường làng', 'rất trơn.'], l: 'Vì trời mưa to nên con đường làng rất trơn.' },
    mc('Câu nào là câu đơn?', ['Tiếng trống trường vang lên giòn giã.', 'Hoa phượng nở, ve kêu râm ran.', 'Em quét nhà, còn chị nấu cơm.', 'Nắng lên, mây tan dần.'], '“Tiếng trống trường / vang lên giòn giã” chỉ có một cụm C – V.'),
    mc('“Chú mèo nằm ngủ trên chiếc ghế mây.” là câu ghép. Đúng hay sai?', ['Đúng', 'Sai'], 'Sai. Câu chỉ có một cụm C – V: <i>Chú mèo / nằm ngủ trên chiếc ghế mây</i>, nên là câu đơn.', 'Đếm xem câu có mấy cụm chủ ngữ – vị ngữ.', true, 1),
  ] },
{ id: 'v2', so: 'Luyện từ và câu', ten: 'Cách nối các vế câu ghép', chude: 'Câu',
  nho: ['Nối bằng <b>một từ nối</b>: và, rồi, thì, nhưng, còn, hay, hoặc…', 'Nối bằng <b>cặp từ nối</b>: vì … nên (nguyên nhân – kết quả); nếu … thì (điều kiện – kết quả); tuy … nhưng (tương phản); không những … mà còn (tăng tiến).', 'Nối bằng <b>cặp từ hô ứng</b>: càng … càng; vừa … đã; đâu … đấy.'],
  vd: { de: 'Điền cặp từ thích hợp: “___ trời rét ___ em mặc thêm áo ấm.”', buoc: ['Đọc kĩ hai vế: “trời rét” là nguyên nhân, “em mặc thêm áo ấm” là kết quả.', 'Quan hệ nguyên nhân – kết quả dùng cặp từ vì … nên.', 'Câu đúng: “<b>Vì</b> trời rét <b>nên</b> em mặc thêm áo ấm.”'] },
  cau: [
    mc('Chọn từ điền vào chỗ trống: “Trời đã khuya ___ bố vẫn miệt mài làm việc.”', ['nhưng', 'vì', 'nên', 'nếu'], 'Hai vế trái ngược nhau (đã khuya – vẫn làm việc) nên dùng “nhưng”.'),
    mc('Chọn cặp từ đúng: “___ em chăm học ___ em sẽ tiến bộ.”', ['Nếu … thì', 'Tuy … nhưng', 'Càng … càng', 'Không những … mà còn'], 'Vế đầu là điều kiện, vế sau là kết quả: “Nếu em chăm học thì em sẽ tiến bộ.”'),
    mc('Chọn cặp từ đúng: “___ nhà xa trường ___ Lan chưa bao giờ đi học muộn.”', ['Tuy … nhưng', 'Vì … nên', 'Nếu … thì', 'Vừa … đã'], 'Nhà xa nhưng vẫn không muộn – hai ý trái ngược, dùng tuy … nhưng.'),
    mc('Chọn cặp từ hô ứng: “Mưa ___ to, nước sông ___ dâng cao.”', ['càng … càng', 'vì … nên', 'tuy … nhưng', 'nếu … thì'], '“Mưa càng to, nước sông càng dâng cao.”'),
    { t: 'match', q: 'Nối cặp từ với quan hệ mà nó biểu thị:', p: [['vì … nên', 'nguyên nhân – kết quả'], ['nếu … thì', 'điều kiện – kết quả'], ['tuy … nhưng', 'tương phản'], ['không những … mà còn', 'tăng tiến']], l: 'Vì … nên: nguyên nhân – kết quả; nếu … thì: điều kiện – kết quả; tuy … nhưng: tương phản; không những … mà còn: tăng tiến.' },
    mc('Câu “Bạn Minh không những học giỏi mà còn hát hay.” dùng cặp từ nối nào?', ['không những … mà còn', 'học … hát', 'giỏi … hay', 'mà … còn']),
    mc('Chọn cặp từ hô ứng: “Em ___ về đến nhà, trời ___ đổ mưa.”', ['vừa … đã', 'vì … nên', 'tuy … nhưng', 'nếu … thì'], '“Em vừa về đến nhà, trời đã đổ mưa.”'),
  ] },
{ id: 'v3', so: 'Luyện từ và câu', ten: 'Liên kết câu bằng lặp từ ngữ, thay thế từ ngữ', chude: 'Liên kết câu',
  nho: ['<b>Lặp từ ngữ</b>: dùng lại ở câu sau từ ngữ đã có ở câu trước để nối các câu.', '<b>Thay thế từ ngữ</b>: dùng đại từ (nó, chúng, bạn ấy, ở đó…) hoặc từ ngữ cùng nghĩa để thay cho từ ngữ ở câu trước, tránh lặp lại nhiều lần.'],
  vd: { de: '“Chú mèo mướp nằm sưởi nắng. Nó lim dim đôi mắt.” Hai câu liên kết bằng cách nào?', buoc: ['Tìm từ ở câu sau chỉ cùng sự vật với câu trước: “Nó”.', '“Nó” được dùng thay cho “chú mèo mướp”.', 'Vậy hai câu liên kết bằng cách <b>thay thế từ ngữ</b>.'] },
  cau: [
    mc('“Bà em năm nay đã ngoài bảy mươi tuổi. Bà vẫn dậy sớm tưới rau.” Từ nào được lặp lại để liên kết hai câu?', ['Bà', 'em', 'tuổi', 'rau']),
    mc('“Hà Nội có nhiều hồ nước đẹp. Thủ đô của nước ta còn có nhiều di tích lịch sử.” Cụm từ “Thủ đô của nước ta” thay thế cho:', ['Hà Nội', 'hồ nước', 'di tích', 'lịch sử']),
    mc('Chọn từ thích hợp: “Lan rất thích đọc sách. ___ thường ra thư viện vào giờ ra chơi.”', ['Bạn ấy', 'Chúng', 'Họ', 'Ở đó'], '“Bạn ấy” thay cho Lan.'),
    mc('“Con đường làng rợp bóng tre. Con đường ấy gắn với tuổi thơ của em.” Hai câu liên kết bằng cách nào?', ['Lặp từ ngữ', 'Thay thế từ ngữ', 'Dùng từ ngữ nối'], 'Từ “con đường” được lặp lại ở câu sau.', '', true),
    mc('“Ông nội tặng em một chiếc diều. Em rất quý món quà ấy.” Cụm từ “món quà ấy” thay cho:', ['chiếc diều', 'ông nội', 'em', 'tặng']),
    mc('Chọn từ thay thế phù hợp: “Đàn cò trắng bay về cánh đồng. ___ sải cánh nhịp nhàng trên nền trời xanh.”', ['Chúng', 'Bạn ấy', 'Ở đó', 'Bà'], '“Chúng” thay cho “đàn cò trắng” (nhiều con).'),
  ] },
{ id: 'v4', so: 'Luyện từ và câu', ten: 'Liên kết câu bằng từ ngữ nối', chude: 'Liên kết câu',
  nho: ['Từ ngữ nối giúp các câu gắn với nhau và cho biết quan hệ giữa chúng.', 'Chỉ trình tự: <b>đầu tiên, sau đó, tiếp theo, cuối cùng</b>.', 'Chỉ kết quả: <b>vì vậy, do đó, vì thế</b>.', 'Chỉ sự trái ngược: <b>nhưng, tuy vậy, thế nhưng, trái lại</b>.', 'Bổ sung: <b>ngoài ra, hơn nữa, bên cạnh đó</b>.'],
  vd: { de: 'Điền từ nối: “Nam ôn bài rất kĩ. ___, cậu đạt điểm cao.”', buoc: ['Câu trước nói việc làm, câu sau nói kết quả của việc làm đó.', 'Quan hệ kết quả dùng: vì vậy, do đó.', 'Câu đúng: “Nam ôn bài rất kĩ. <b>Vì vậy</b>, cậu đạt điểm cao.”'] },
  cau: [
    mc('“Trời mưa rất to. ___, các bạn vẫn đến lớp đúng giờ.”', ['Tuy vậy', 'Vì vậy', 'Sau đó', 'Ngoài ra'], 'Mưa to mà vẫn đúng giờ – ý trái ngược, dùng “Tuy vậy”.'),
    mc('“Đầu tiên, em nhặt và rửa sạch rau. ___, em cắt rau thành từng khúc.”', ['Sau đó', 'Tuy nhiên', 'Trái lại', 'Vì thế'], 'Các việc nối tiếp nhau, dùng từ chỉ trình tự.'),
    mc('“Thư viện trường em có rất nhiều sách hay. ___, thư viện còn có góc đọc truyện tranh.”', ['Ngoài ra', 'Tuy nhiên', 'Vì vậy', 'Cuối cùng'], 'Câu sau bổ sung thêm ý, dùng “Ngoài ra”.'),
    mc('“Hùng quên mang áo mưa. Do đó, cậu bị ướt hết.” Từ ngữ nối trong đoạn văn là:', ['Do đó', 'quên', 'bị ướt', 'cậu']),
    { t: 'order', q: 'Sắp xếp các câu thành đoạn văn hướng dẫn trồng cây:', o: ['Đầu tiên, em đào một hố nhỏ.', 'Tiếp theo, em đặt cây con vào giữa hố.', 'Sau đó, em lấp đất và nén nhẹ quanh gốc.', 'Cuối cùng, em tưới nước cho cây.'], l: 'Dựa vào từ nối chỉ trình tự: Đầu tiên → Tiếp theo → Sau đó → Cuối cùng.' },
    mc('Từ ngữ nối nào chỉ sự trái ngược?', ['Thế nhưng', 'Hơn nữa', 'Sau đó', 'Vì thế']),
  ] },
{ id: 'v5', so: 'Luyện từ và câu', ten: 'Dấu gạch ngang', chude: 'Dấu câu',
  nho: ['Đánh dấu chỗ bắt đầu <b>lời nói của nhân vật</b> trong đối thoại.', 'Đánh dấu <b>phần chú thích</b> trong câu.', 'Đánh dấu <b>các ý liệt kê</b>.', '<b>Nối các từ</b> trong một liên danh (ví dụ: tuyến đường Hà Nội – Hải Phòng).'],
  vd: { de: '“Lan – lớp trưởng lớp em – học rất giỏi.” Dấu gạch ngang có tác dụng gì?', buoc: ['Bỏ phần giữa hai dấu gạch ngang, câu vẫn đủ ý: “Lan học rất giỏi.”', 'Phần “lớp trưởng lớp em” giải thích thêm về Lan.', 'Vậy dấu gạch ngang đánh dấu <b>phần chú thích</b>.'] },
  cau: [
    mc('“– Mẹ ơi, con được điểm mười!” Dấu gạch ngang có tác dụng gì?', ['Đánh dấu chỗ bắt đầu lời nói của nhân vật', 'Đánh dấu phần chú thích', 'Đánh dấu các ý liệt kê', 'Nối các từ trong một liên danh']),
    mc('“Chuyến tàu Thống Nhất chạy tuyến Hà Nội – Thành phố Hồ Chí Minh.” Dấu gạch ngang dùng để:', ['Nối các từ trong một liên danh', 'Đánh dấu chỗ bắt đầu lời nói của nhân vật', 'Đánh dấu phần chú thích', 'Đánh dấu các ý liệt kê']),
    mc('“Để học tốt, em cần: – ngủ đủ giấc; – ăn sáng đầy đủ; – chuẩn bị bài trước khi đến lớp.” Dấu gạch ngang dùng để:', ['Đánh dấu các ý liệt kê', 'Nối các từ trong một liên danh', 'Đánh dấu chỗ bắt đầu lời nói của nhân vật', 'Đánh dấu phần chú thích']),
    { t: 'match', q: 'Nối mỗi câu với tác dụng của dấu gạch ngang:', p: [['Cô Hoa – cô giáo chủ nhiệm – rất hiền.', 'Chú thích'], ['– Cháu chào bác ạ!', 'Lời nói nhân vật'], ['Trận đấu Việt Nam – Thái Lan', 'Nối liên danh'], ['Đồ dùng cần mang: – bút; – thước.', 'Liệt kê']], l: 'Mỗi câu một tác dụng khác nhau của dấu gạch ngang.' },
    mc('Câu nào dùng dấu gạch ngang để đánh dấu phần chú thích?', ['Ông em – một người lính già – rất thích trồng hoa.', '– Ông ơi, ông kể chuyện đi!', 'Đường bay Đà Nẵng – Cần Thơ rất đông khách.', 'Em thích: – vẽ tranh; – đá cầu.']),
  ] },
{ id: 'v6', so: 'Luyện từ và câu', ten: 'Điệp từ, điệp ngữ', chude: 'Biện pháp tu từ',
  nho: ['<b>Điệp từ, điệp ngữ</b> là lặp lại một từ hoặc một cụm từ trong câu, đoạn văn, đoạn thơ.', 'Tác dụng: <b>nhấn mạnh</b> ý muốn nói, gây ấn tượng và tạo <b>nhịp điệu</b> cho câu văn, câu thơ.'],
  vd: { de: '“Em yêu mùa hè, em yêu tiếng ve, em yêu những chùm phượng đỏ.” Tìm điệp ngữ.', buoc: ['Tìm cụm từ xuất hiện nhiều lần: “em yêu” (3 lần).', 'Cụm “em yêu” được lặp lại để nhấn mạnh tình cảm của bạn nhỏ với mùa hè.', 'Điệp ngữ là: <b>em yêu</b>.'] },
  cau: [
    mc('“Học, học nữa, học mãi.” Từ nào được lặp lại?', ['học', 'nữa', 'mãi']),
    mc('“Nhớ sao tiếng mõ trâu chiều, nhớ sao bếp lửa bà nhen sớm mai.” Điệp ngữ trong câu là:', ['nhớ sao', 'tiếng mõ', 'bếp lửa', 'sớm mai']),
    mc('Tác dụng chính của điệp từ, điệp ngữ là gì?', ['Nhấn mạnh ý và tạo nhịp điệu', 'Làm câu văn ngắn hơn', 'Giải thích nghĩa của từ', 'Thay thế cho dấu câu']),
    mc('Câu nào có sử dụng điệp ngữ?', ['Quê em có dòng sông xanh, quê em có cánh đồng vàng, quê em có lũy tre làng.', 'Quê em có dòng sông xanh và cánh đồng vàng.', 'Buổi chiều, đàn trâu thong thả về làng.', 'Lũy tre làng xanh mát quanh năm.'], 'Cụm “quê em có” được lặp lại 3 lần.'),
    mc('“Cố lên, cố lên nữa, sắp tới đích rồi!” Cụm từ được lặp lại thể hiện điều gì?', ['Lời cổ vũ, động viên mạnh mẽ', 'Sự buồn bã', 'Lời trách móc', 'Sự sợ hãi']),
  ] },
{ id: 'v7', so: 'Chính tả', ten: 'Viết hoa tên cơ quan, tổ chức, danh hiệu', chude: 'Chính tả',
  nho: ['Tên cơ quan, tổ chức: viết hoa chữ cái đầu của <b>mỗi bộ phận</b> tạo thành tên. Ví dụ: <i>Bộ Giáo dục và Đào tạo</i> (Bộ / Giáo dục / và / Đào tạo).', 'Tên danh hiệu, giải thưởng cũng viết hoa chữ cái đầu của mỗi bộ phận. Ví dụ: <i>Anh hùng Lao động</i>, <i>Nhà giáo Nhân dân</i>.', 'Tên riêng người, địa danh trong tên thì viết hoa từng tiếng: <i>Kim Đồng</i>, <i>Việt Nam</i>.'],
  vd: { de: 'Viết đúng tên: “trường tiểu học kim đồng”', buoc: ['Tách các bộ phận: trường / tiểu học / kim đồng.', 'Viết hoa chữ cái đầu mỗi bộ phận, tên riêng viết hoa từng tiếng.', 'Kết quả: <b>Trường Tiểu học Kim Đồng</b>.'] },
  cau: [
    mc('Tên nào viết đúng chính tả?', ['Bộ Giáo dục và Đào tạo', 'Bộ giáo dục và đào tạo', 'Bộ Giáo Dục Và Đào Tạo', 'bộ Giáo dục và Đào tạo']),
    mc('Tên nào viết đúng?', ['Đội Thiếu niên Tiền phong Hồ Chí Minh', 'Đội thiếu niên tiền phong Hồ Chí Minh', 'Đội Thiếu Niên Tiền Phong Hồ Chí Minh', 'đội Thiếu niên Tiền phong Hồ Chí Minh']),
    mc('Tên nào viết đúng?', ['Hội Chữ thập đỏ Việt Nam', 'Hội chữ thập đỏ Việt Nam', 'Hội Chữ Thập Đỏ Việt Nam', 'hội Chữ thập đỏ việt nam']),
    mc('Danh hiệu nào viết đúng?', ['Anh hùng Lao động', 'anh hùng lao động', 'Anh Hùng Lao Động', 'Anh hùng lao động']),
    mc('Tên trường nào viết đúng?', ['Trường Tiểu học Lê Quý Đôn', 'Trường tiểu học Lê Quý Đôn', 'Trường Tiểu Học Lê Quý Đôn', 'trường Tiểu học Lê quý Đôn']),
    mc('Danh hiệu nào viết đúng?', ['Nhà giáo Nhân dân', 'Nhà Giáo Nhân Dân', 'nhà giáo nhân dân', 'Nhà giáo nhân dân']),
  ] },
{ id: 'v8', so: 'Ôn tập', ten: 'Ôn tập: từ ngữ và biện pháp tu từ', chude: 'Ôn tập',
  nho: ['<b>Từ đồng nghĩa</b>: nghĩa giống hoặc gần giống nhau (siêng năng – chăm chỉ).', '<b>Từ trái nghĩa</b>: nghĩa trái ngược nhau (rộng – hẹp).', '<b>So sánh</b>: đối chiếu sự vật này với sự vật khác có nét giống nhau (thường có từ “như”).', '<b>Nhân hoá</b>: gọi hoặc tả con vật, đồ vật bằng từ ngữ dùng cho người.'],
  vd: { de: '“Ông mặt trời thức dậy, vươn vai chào buổi sáng.” Câu dùng biện pháp gì?', buoc: ['Mặt trời được gọi là “ông”.', 'Mặt trời “thức dậy, vươn vai, chào” – những hoạt động của người.', 'Đây là biện pháp <b>nhân hoá</b>.'] },
  cau: [
    mc('Từ nào đồng nghĩa với “chăm chỉ”?', ['siêng năng', 'lười biếng', 'nhanh nhẹn', 'thông minh']),
    mc('Từ nào trái nghĩa với “dũng cảm”?', ['hèn nhát', 'gan dạ', 'anh hùng', 'can đảm']),
    mc('“Ông mặt trời thức dậy, vươn vai chào buổi sáng.” Câu văn dùng biện pháp gì?', ['Nhân hoá', 'So sánh', 'Điệp từ', 'Liệt kê']),
    mc('“Mặt hồ phẳng lặng như một tấm gương khổng lồ.” Câu văn dùng biện pháp gì?', ['So sánh', 'Nhân hoá', 'Điệp ngữ', 'Liệt kê'], 'Có từ “như” so sánh mặt hồ với tấm gương.'),
    { t: 'match', q: 'Nối từ với từ trái nghĩa của nó:', p: [['rộng', 'hẹp'], ['sáng', 'tối'], ['nhanh', 'chậm'], ['khoẻ', 'yếu']], l: 'rộng – hẹp; sáng – tối; nhanh – chậm; khoẻ – yếu.' },
    { t: 'group', q: 'Xếp các từ vào đúng nhóm:', b: ['Từ chỉ sự vật', 'Từ chỉ hoạt động'], i: [['quyển vở', 0], ['cây bàng', 0], ['dòng sông', 0], ['chạy nhảy', 1], ['đọc sách', 1], ['tưới cây', 1]], l: 'Sự vật: quyển vở, cây bàng, dòng sông. Hoạt động: chạy nhảy, đọc sách, tưới cây.' },
  ] },
];

/* ---------- KHOA HỌC 5 ---------- */
const KH = [
{ id: 'k1', so: 'Chủ đề Chất', ten: 'Hỗn hợp và dung dịch', chude: 'Chất',
  nho: ['<b>Hỗn hợp</b>: hai hay nhiều chất trộn lẫn, mỗi chất vẫn giữ nguyên tính chất. Ví dụ: muối trộn tiêu, gạo lẫn sạn.', '<b>Dung dịch</b>: một chất hoà tan đều vào chất lỏng. Ví dụ: nước muối, nước đường.', 'Cách tách: <b>lọc</b> (nước lẫn cát), <b>làm bay hơi</b> (lấy muối từ nước muối), <b>dùng nam châm</b> (tách mạt sắt), <b>để lắng</b>.'],
  vd: { de: 'Làm thế nào để lấy muối từ nước muối?', buoc: ['Nước muối là dung dịch: muối đã tan đều trong nước, không lọc ra được.', 'Đun nóng hoặc phơi nắng để nước bay hơi hết.', 'Phần còn lại là <b>muối</b>. Cách này gọi là làm bay hơi.'] },
  cau: [
    mc('Chất nào dưới đây là dung dịch?', ['Nước đường', 'Nước lẫn cát', 'Gạo lẫn sạn', 'Dầu ăn đổ vào nước'], 'Đường tan đều trong nước tạo thành dung dịch.'),
    mc('Muốn tách cát ra khỏi nước, ta dùng cách nào?', ['Lọc qua giấy lọc hoặc vải', 'Dùng nam châm', 'Cho thêm muối', 'Khuấy thật mạnh']),
    mc('Để tách mạt sắt lẫn trong cát, cách nhanh nhất là:', ['Dùng nam châm hút mạt sắt', 'Đổ nước vào rồi đun sôi', 'Phơi nắng', 'Dùng giấy lọc']),
    { t: 'group', q: 'Xếp vào đúng nhóm:', b: ['Hỗn hợp', 'Dung dịch'], i: [['muối trộn tiêu', 0], ['gạo lẫn sạn', 0], ['cát lẫn sỏi', 0], ['nước muối', 1], ['nước đường', 1]], l: 'Hỗn hợp: các chất vẫn tách biệt, nhìn thấy được. Dung dịch: chất đã tan đều trong nước.' },
    mc('“Trong hỗn hợp, mỗi chất vẫn giữ nguyên tính chất của nó.” Đúng hay sai?', ['Đúng', 'Sai'], 'Ví dụ: muối trộn tiêu, muối vẫn mặn, tiêu vẫn cay.', '', true),
    mc('Muối tan hết trong nước tạo thành:', ['Dung dịch', 'Chất rắn mới', 'Chất khí', 'Nước tinh khiết']),
  ] },
{ id: 'k2', so: 'Chủ đề Chất', ten: 'Trạng thái của chất. Biến đổi của chất', chude: 'Chất',
  nho: ['<b>Chất rắn</b> có hình dạng xác định (đá, sắt, gỗ).', '<b>Chất lỏng</b> có hình dạng của vật chứa (nước, dầu ăn).', '<b>Chất khí</b> không có hình dạng xác định, chiếm đầy vật chứa (không khí, hơi nước).', 'Nóng chảy: rắn → lỏng. Đông đặc: lỏng → rắn. Bay hơi: lỏng → khí. Ngưng tụ: khí → lỏng.', '<b>Biến đổi hoá học</b> tạo ra chất mới (đốt giấy, đinh sắt bị gỉ).'],
  vd: { de: 'Hơi nước đọng thành giọt trên nắp nồi là hiện tượng gì?', buoc: ['Hơi nước là chất khí.', 'Gặp nắp nồi mát hơn, hơi nước chuyển thành giọt nước (chất lỏng).', 'Khí → lỏng gọi là <b>ngưng tụ</b>.'] },
  cau: [
    { t: 'match', q: 'Nối hiện tượng với tên gọi:', p: [['Cục nước đá tan thành nước', 'Nóng chảy'], ['Nước trong tủ đá thành đá', 'Đông đặc'], ['Quần áo ướt phơi nắng khô dần', 'Bay hơi'], ['Hơi nước đọng trên nắp nồi', 'Ngưng tụ']], l: 'Rắn → lỏng: nóng chảy; lỏng → rắn: đông đặc; lỏng → khí: bay hơi; khí → lỏng: ngưng tụ.' },
    mc('Chất nào có hình dạng của vật chứa nó?', ['Nước', 'Hòn đá', 'Chiếc đinh sắt', 'Viên gạch']),
    mc('Hiện tượng nào là biến đổi hoá học?', ['Đốt cháy tờ giấy', 'Xé tờ giấy thành mảnh nhỏ', 'Nước đá tan chảy', 'Hoà tan đường vào nước'], 'Đốt giấy tạo ra tro và khói – những chất mới.'),
    { t: 'group', q: 'Xếp vào đúng nhóm:', b: ['Chất rắn', 'Chất lỏng', 'Chất khí'], i: [['hòn sỏi', 0], ['cái thìa nhôm', 0], ['dầu ăn', 1], ['nước mắm', 1], ['không khí', 2], ['hơi nước', 2]], l: 'Rắn: hòn sỏi, thìa nhôm. Lỏng: dầu ăn, nước mắm. Khí: không khí, hơi nước.' },
    mc('Chiếc đinh sắt để ngoài mưa lâu ngày bị gỉ. Đây là:', ['Biến đổi hoá học', 'Sự nóng chảy', 'Sự bay hơi', 'Sự ngưng tụ'], 'Gỉ sắt là chất mới, khác sắt.'),
    mc('Khi đun nóng, sáp nến chuyển từ thể rắn sang thể lỏng. Hiện tượng này gọi là:', ['Nóng chảy', 'Đông đặc', 'Ngưng tụ', 'Bay hơi']),
  ] },
{ id: 'k3', so: 'Chủ đề Năng lượng', ten: 'Năng lượng điện. Mạch điện đơn giản', chude: 'Năng lượng',
  nho: ['Mạch điện đơn giản gồm: <b>nguồn điện</b> (pin), <b>dây dẫn</b>, <b>bóng đèn</b>, có thể có <b>công tắc</b>. Mạch kín thì đèn sáng.', '<b>Vật dẫn điện</b>: kim loại như đồng, nhôm, sắt.', '<b>Vật cách điện</b>: nhựa, cao su, gỗ khô, thuỷ tinh, sứ.', 'An toàn: không chạm tay ướt vào ổ điện. Tiết kiệm: tắt đèn, quạt khi không dùng.'],
  vd: { de: 'Vì sao dây điện có lõi bằng đồng và vỏ bằng nhựa?', buoc: ['Lõi đồng là kim loại, dẫn điện tốt để đưa điện đến đồ dùng.', 'Vỏ nhựa là vật cách điện, ngăn điện truyền ra ngoài.', 'Nhờ vậy ta dùng điện được và <b>an toàn</b> khi chạm vào dây.'] },
  cau: [
    { t: 'group', q: 'Xếp các vật vào đúng nhóm:', b: ['Dẫn điện', 'Cách điện'], i: [['dây đồng', 0], ['thìa nhôm', 0], ['chiếc đinh sắt', 0], ['thước nhựa', 1], ['dây chun cao su', 1], ['đũa gỗ khô', 1]], l: 'Kim loại dẫn điện; nhựa, cao su, gỗ khô cách điện.' },
    mc('Để bóng đèn trong mạch điện sáng, mạch điện phải:', ['Kín (được nối liền)', 'Hở một chỗ', 'Không có pin', 'Có dây bằng nhựa']),
    mc('Việc làm nào giúp tiết kiệm điện?', ['Tắt đèn, quạt khi ra khỏi phòng', 'Mở tủ lạnh thật lâu', 'Bật ti vi khi không xem', 'Để đèn sáng cả ngày']),
    mc('Việc làm nào KHÔNG an toàn?', ['Dùng tay ướt cắm phích điện', 'Nhờ người lớn sửa đồ điện hỏng', 'Tránh xa dây điện bị đứt', 'Rút phích điện bằng tay khô']),
    mc('Công tắc trong mạch điện dùng để:', ['Đóng, ngắt mạch điện', 'Tạo ra điện', 'Làm bóng đèn to hơn', 'Thay cho pin']),
  ] },
{ id: 'k4', so: 'Chủ đề Năng lượng', ten: 'Chất đốt. Năng lượng mặt trời, gió, nước chảy', chude: 'Năng lượng',
  nho: ['<b>Chất đốt</b>: than, củi, xăng, dầu, khí ga – dùng đun nấu, chạy máy, phát điện. Khi đốt tạo khói bụi, cần dùng tiết kiệm.', '<b>Năng lượng mặt trời</b>: sưởi ấm, phơi khô, pin mặt trời tạo ra điện.', '<b>Năng lượng gió</b>: đẩy thuyền buồm, quay tua-bin gió phát điện.', '<b>Năng lượng nước chảy</b>: quay guồng nước, nhà máy thuỷ điện.', 'Mặt trời, gió, nước chảy là nguồn năng lượng sạch, không cạn kiệt.'],
  vd: { de: 'Pin mặt trời trên mái nhà dùng nguồn năng lượng nào?', buoc: ['Pin mặt trời hứng ánh nắng.', 'Nó biến năng lượng mặt trời thành điện.', 'Đó là <b>năng lượng mặt trời</b> – một nguồn năng lượng sạch.'] },
  cau: [
    { t: 'group', q: 'Mỗi việc dùng nguồn năng lượng nào?', b: ['Mặt trời', 'Gió', 'Nước chảy'], i: [['Phơi lúa cho khô', 0], ['Pin mặt trời trên mái nhà', 0], ['Thuyền buồm ra khơi', 1], ['Tua-bin gió phát điện', 1], ['Guồng nước đưa nước lên ruộng', 2], ['Nhà máy thuỷ điện', 2]], l: 'Nắng: phơi lúa, pin mặt trời. Gió: thuyền buồm, tua-bin gió. Nước chảy: guồng nước, thuỷ điện.' },
    mc('Chất nào là chất đốt?', ['Khí ga', 'Nước', 'Cát', 'Muối']),
    mc('Nguồn năng lượng nào sạch và không bị cạn kiệt?', ['Năng lượng gió', 'Than đá', 'Xăng', 'Dầu hoả']),
    mc('Việc làm nào giúp tiết kiệm chất đốt?', ['Tắt bếp ga ngay khi nấu xong', 'Để bếp cháy khi không nấu', 'Đun nước thật nhiều rồi đổ đi', 'Đi xe máy cho quãng đường rất gần']),
    mc('Khi đốt than, củi sẽ:', ['Tạo ra khói, bụi làm ô nhiễm không khí', 'Làm không khí sạch hơn', 'Tạo ra nước sạch', 'Không tạo ra gì']),
  ] },
{ id: 'k5', so: 'Chủ đề Thực vật và động vật', ten: 'Sự sinh sản của thực vật và động vật', chude: 'Thực vật và động vật',
  nho: ['Hoa là cơ quan sinh sản: <b>nhị</b> có hạt phấn, <b>nhuỵ</b> có bầu nhuỵ chứa noãn.', '<b>Thụ phấn</b>: hạt phấn rơi vào đầu nhuỵ (nhờ côn trùng, gió). Sau đó bầu nhuỵ → <b>quả</b>, noãn → <b>hạt</b>.', 'Cây con có thể mọc từ hạt, từ thân (mía, sắn), từ lá (lá bỏng), từ rễ (khoai lang).', 'Động vật đẻ trứng (gà, cá, ếch) hoặc đẻ con (mèo, chó, bò).'],
  vd: { de: 'Sắp xếp vòng đời của ếch.', buoc: ['Ếch mẹ đẻ trứng dưới nước.', 'Trứng nở thành nòng nọc có đuôi, sống dưới nước.', 'Nòng nọc mọc chân, rụng đuôi thành ếch con, rồi lớn lên thành <b>ếch trưởng thành</b>.'] },
  cau: [
    { t: 'order', q: 'Sắp xếp vòng đời của ếch theo đúng thứ tự:', o: ['Trứng', 'Nòng nọc', 'Ếch con', 'Ếch trưởng thành'], l: 'Trứng → nòng nọc → ếch con → ếch trưởng thành.' },
    { t: 'order', q: 'Sắp xếp vòng đời của bướm:', o: ['Trứng', 'Sâu', 'Nhộng', 'Bướm'], l: 'Trứng → sâu → nhộng → bướm.' },
    mc('Bộ phận nào của hoa phát triển thành quả?', ['Bầu nhuỵ', 'Cánh hoa', 'Đài hoa', 'Cuống hoa']),
    { t: 'group', q: 'Xếp các con vật vào đúng nhóm:', b: ['Đẻ trứng', 'Đẻ con'], i: [['gà', 0], ['cá chép', 0], ['rùa', 0], ['mèo', 1], ['bò', 1], ['cá heo', 1]], l: 'Cá heo sống dưới nước nhưng đẻ con và nuôi con bằng sữa.' },
    { t: 'match', q: 'Nối cây với bộ phận có thể mọc thành cây con:', p: [['Cây mía', 'Thân'], ['Cây lá bỏng', 'Lá'], ['Củ khoai lang', 'Rễ'], ['Cây đậu xanh', 'Hạt']], l: 'Mía trồng bằng thân, lá bỏng mọc từ lá, khoai lang mọc từ củ (rễ), đậu xanh gieo hạt.' },
    mc('Hoa thường được thụ phấn nhờ:', ['Côn trùng và gió', 'Ánh trăng', 'Đất', 'Bóng tối']),
  ] },
{ id: 'k6', so: 'Chủ đề Nấm, vi khuẩn', ten: 'Nấm và vi khuẩn', chude: 'Nấm và vi khuẩn',
  nho: ['Nấm ăn được: nấm rơm, nấm hương, mộc nhĩ. Có loại nấm độc – <b>không ăn nấm lạ</b>.', 'Nấm men dùng làm bánh mì; nấm mốc làm hỏng thức ăn.', 'Vi khuẩn rất nhỏ, chỉ thấy qua kính hiển vi. Vi khuẩn có ích: làm sữa chua, muối dưa.', 'Vi khuẩn gây bệnh (tả, lị, thương hàn…). Phòng bệnh: rửa tay bằng xà phòng, ăn chín, uống sôi.'],
  vd: { de: 'Vì sao phải rửa tay trước khi ăn?', buoc: ['Tay chạm nhiều đồ vật nên có thể dính vi khuẩn gây bệnh.', 'Rửa tay bằng xà phòng và nước sạch làm trôi vi khuẩn.', 'Nhờ vậy em <b>phòng được bệnh</b> đường tiêu hoá.'] },
  cau: [
    mc('Loại nấm nào dùng để làm bánh mì nở xốp?', ['Nấm men', 'Nấm rơm', 'Nấm mốc', 'Nấm độc']),
    { t: 'group', q: 'Xếp vào đúng nhóm:', b: ['Vi khuẩn có ích', 'Vi khuẩn có hại'], i: [['Vi khuẩn làm sữa chua', 0], ['Vi khuẩn trong dưa muối', 0], ['Vi khuẩn gây bệnh tả', 1], ['Vi khuẩn làm thức ăn bị ôi thiu', 1]], l: 'Có ích: làm sữa chua, muối dưa. Có hại: gây bệnh, làm hỏng thức ăn.' },
    mc('Em nên làm gì khi thấy một cây nấm lạ mọc trong vườn?', ['Không hái ăn, báo cho người lớn', 'Hái về nấu canh', 'Nếm thử một chút', 'Cho vật nuôi ăn']),
    mc('Cách nào giúp phòng bệnh do vi khuẩn?', ['Ăn chín, uống sôi, rửa tay bằng xà phòng', 'Uống nước lã', 'Ăn thức ăn để qua đêm không đậy', 'Không cần rửa tay']),
    mc('Bánh mì để lâu nổi những đốm xanh, trắng. Đó là:', ['Nấm mốc', 'Nấm men', 'Nấm rơm', 'Mộc nhĩ']),
  ] },
{ id: 'k7', so: 'Chủ đề Con người và sức khoẻ', ten: 'Tuổi dậy thì. Phòng tránh bị xâm hại', chude: 'Con người và sức khoẻ',
  nho: ['Các giai đoạn: tuổi ấu thơ → tuổi dậy thì → tuổi trưởng thành → tuổi già.', 'Tuổi dậy thì: cơ thể lớn nhanh, có nhiều thay đổi. Cần tắm rửa, thay quần áo sạch hằng ngày, ăn đủ chất, ngủ đủ giấc.', 'Phòng tránh xâm hại: không đi một mình nơi vắng; ai đụng chạm khiến em sợ thì nói “Không!”, bỏ đi và <b>kể ngay với người lớn tin cậy</b>.'],
  vd: { de: 'Ở tuổi dậy thì, em cần giữ vệ sinh thế nào?', buoc: ['Cơ thể ra nhiều mồ hôi hơn.', 'Tắm rửa, gội đầu thường xuyên, thay quần áo lót sạch mỗi ngày.', 'Như vậy cơ thể <b>sạch sẽ, khoẻ mạnh</b> và tự tin.'] },
  cau: [
    { t: 'order', q: 'Sắp xếp các giai đoạn phát triển của con người:', o: ['Tuổi ấu thơ', 'Tuổi dậy thì', 'Tuổi trưởng thành', 'Tuổi già'], l: 'Tuổi ấu thơ → tuổi dậy thì → tuổi trưởng thành → tuổi già.' },
    mc('Việc nên làm ở tuổi dậy thì:', ['Tắm rửa, thay quần áo sạch hằng ngày', 'Thức khuya chơi điện thoại', 'Bỏ bữa sáng', 'Ăn đồ ngọt thay cơm']),
    mc('Nếu có người lạ rủ em đi chơi và cho quà, em nên:', ['Từ chối, đi chỗ khác và kể với bố mẹ', 'Đi theo ngay', 'Nhận quà rồi giữ bí mật', 'Đứng lại nói chuyện thật lâu']),
    mc('Khi gặp chuyện khiến em sợ hãi, em nên kể với ai?', ['Bố mẹ, thầy cô giáo', 'Người lạ trên mạng', 'Người vừa gặp ngoài đường', 'Không kể với ai']),
    mc('Để cơ thể khoẻ mạnh, mỗi ngày em nên:', ['Ăn đủ chất, tập thể dục, ngủ đủ giấc', 'Chỉ ăn mì tôm', 'Ngồi xem ti vi cả ngày', 'Ngủ thật muộn']),
  ] },
{ id: 'k8', so: 'Chủ đề Sinh vật và môi trường', ten: 'Sinh vật và môi trường', chude: 'Sinh vật và môi trường',
  nho: ['Môi trường cho sinh vật: <b>không khí, nước, thức ăn, nơi ở</b>.', 'Chặt phá rừng, xả rác, khói bụi làm môi trường ô nhiễm, sinh vật mất nơi sống.', 'Bảo vệ môi trường: trồng cây, phân loại rác, tiết kiệm nước, điện, hạn chế túi ni lông.'],
  vd: { de: 'Vì sao chặt phá rừng làm nhiều loài động vật gặp nguy hiểm?', buoc: ['Rừng là nơi ở và nơi kiếm thức ăn của nhiều loài.', 'Khi rừng bị chặt, chúng mất nơi ở, thiếu thức ăn.', 'Nhiều loài có thể <b>bị tuyệt chủng</b>; ta cần bảo vệ và trồng rừng.'] },
  cau: [
    { t: 'group', q: 'Việc làm nào bảo vệ, việc nào gây hại cho môi trường?', b: ['Bảo vệ môi trường', 'Gây hại môi trường'], i: [['Trồng cây xanh', 0], ['Phân loại rác', 0], ['Mang túi vải đi chợ', 0], ['Vứt rác xuống sông', 1], ['Chặt phá rừng', 1], ['Đốt rác bừa bãi', 1]], l: 'Trồng cây, phân loại rác, dùng túi vải giúp bảo vệ môi trường.' },
    mc('Môi trường cung cấp cho sinh vật những gì?', ['Không khí, nước, thức ăn, nơi ở', 'Chỉ có nước', 'Chỉ có thức ăn', 'Chỉ có ánh sáng']),
    mc('Rác thải nhựa trôi ra biển gây hại gì?', ['Động vật biển ăn phải có thể chết', 'Làm biển sạch hơn', 'Giúp cá lớn nhanh', 'Không ảnh hưởng gì']),
    mc('Ở trường, em có thể làm gì để bảo vệ môi trường?', ['Bỏ rác đúng nơi quy định, tắt quạt khi ra về', 'Vẽ lên tường', 'Bẻ cành cây', 'Để vòi nước chảy']),
  ] },
];

/* ---------- LỊCH SỬ VÀ ĐỊA LÍ 5 ---------- */
const LS = [
{ id: 's1', so: 'Đất nước và con người', ten: 'Vị trí, lãnh thổ, Quốc kì, Quốc ca', chude: 'Đất nước và con người Việt Nam',
  nho: ['Việt Nam nằm trên bán đảo Đông Dương, thuộc khu vực <b>Đông Nam Á</b>.', 'Phía bắc giáp Trung Quốc; phía tây giáp Lào và Cam-pu-chia; phía đông và phía nam giáp <b>Biển Đông</b>.', 'Phần đất liền hẹp ngang, chạy dài theo chiều bắc – nam, có hình chữ S.', 'Quốc kì: nền đỏ, giữa có ngôi sao vàng năm cánh. Quốc ca: bài “Tiến quân ca” của nhạc sĩ Văn Cao. Thủ đô: Hà Nội.'],
  vd: { de: 'Nước ta giáp những nước nào trên đất liền?', buoc: ['Phía bắc: Trung Quốc.', 'Phía tây: Lào và Cam-pu-chia.', 'Vậy nước ta giáp <b>3 nước</b>: Trung Quốc, Lào, Cam-pu-chia.'] },
  cau: [
    mc('Việt Nam thuộc khu vực nào?', ['Đông Nam Á', 'Tây Á', 'Bắc Mỹ', 'Châu Âu']),
    mc('Phía đông và phía nam nước ta giáp với:', ['Biển Đông', 'Lào', 'Trung Quốc', 'Cam-pu-chia']),
    { t: 'match', q: 'Nối hướng với nơi giáp ranh:', p: [['Phía bắc', 'Trung Quốc'], ['Phía tây', 'Lào, Cam-pu-chia'], ['Phía đông, phía nam', 'Biển Đông']], l: 'Bắc: Trung Quốc; tây: Lào, Cam-pu-chia; đông, nam: Biển Đông.' },
    mc('Quốc kì Việt Nam có đặc điểm:', ['Nền đỏ, ngôi sao vàng năm cánh ở giữa', 'Nền vàng, sao đỏ', 'Nền xanh, sao trắng', 'Nền đỏ, hai ngôi sao vàng']),
    mc('Bài hát được chọn làm Quốc ca Việt Nam là:', ['Tiến quân ca', 'Quê hương', 'Em yêu trường em', 'Bài ca hi vọng']),
    mc('Phần đất liền nước ta có hình dạng giống chữ:', ['S', 'O', 'L', 'T']),
    mc('Thủ đô của nước Cộng hoà xã hội chủ nghĩa Việt Nam là:', ['Hà Nội', 'Huế', 'Đà Nẵng', 'Thành phố Hồ Chí Minh']),
  ] },
{ id: 's2', so: 'Đất nước và con người', ten: 'Thiên nhiên. Biển, đảo Việt Nam', chude: 'Đất nước và con người Việt Nam',
  nho: ['Khoảng <b>3/4</b> diện tích phần đất liền là đồi núi, 1/4 là đồng bằng.', 'Đỉnh núi cao nhất: <b>Phan-xi-păng</b> (dãy Hoàng Liên Sơn).', 'Hai đồng bằng lớn: đồng bằng Bắc Bộ (sông Hồng, sông Thái Bình bồi đắp) và đồng bằng sông Cửu Long.', 'Khí hậu nhiệt đới gió mùa: nóng, mưa nhiều.', 'Vùng biển có nhiều đảo, quần đảo, trong đó có <b>Hoàng Sa</b> và <b>Trường Sa</b>. Đảo lớn nhất là <b>Phú Quốc</b>.'],
  vd: { de: 'Vì sao nói nước ta có nhiều đồi núi?', buoc: ['Chia phần đất liền thành 4 phần bằng nhau.', 'Đồi núi chiếm 3 phần, đồng bằng chỉ 1 phần.', 'Vậy đồi núi chiếm <b>3/4 diện tích</b>.'] },
  cau: [
    mc('Đồi núi chiếm khoảng bao nhiêu phần diện tích đất liền nước ta?', ['3/4', '1/4', '1/2', '1/3']),
    mc('Đỉnh núi cao nhất Việt Nam là:', ['Phan-xi-păng', 'Bà Đen', 'Tây Côn Lĩnh', 'Ngọc Linh']),
    mc('Hai quần đảo xa bờ của nước ta trên Biển Đông là:', ['Hoàng Sa và Trường Sa', 'Côn Đảo và Phú Quốc', 'Cát Bà và Bạch Long Vĩ', 'Lý Sơn và Cô Tô']),
    mc('Đảo lớn nhất nước ta là:', ['Phú Quốc', 'Cát Bà', 'Côn Sơn', 'Lý Sơn']),
    mc('Khí hậu nước ta là:', ['Nhiệt đới gió mùa', 'Hàn đới', 'Ôn đới lạnh', 'Hoang mạc khô hạn']),
    { t: 'match', q: 'Nối đồng bằng với dòng sông bồi đắp:', p: [['Đồng bằng Bắc Bộ', 'Sông Hồng, sông Thái Bình'], ['Đồng bằng sông Cửu Long', 'Sông Mê Công']], l: 'Đồng bằng Bắc Bộ do sông Hồng, sông Thái Bình bồi đắp; đồng bằng sông Cửu Long do sông Mê Công bồi đắp.' },
    mc('Việc làm nào góp phần bảo vệ biển, đảo?', ['Không xả rác xuống biển', 'Đánh bắt cá bằng mìn', 'Phá rừng ngập mặn', 'Đổ dầu thải xuống biển']),
  ] },
{ id: 's3', so: 'Những quốc gia đầu tiên', ten: 'Văn Lang, Âu Lạc, Phù Nam, Chăm-pa', chude: 'Những quốc gia đầu tiên trên lãnh thổ Việt Nam',
  nho: ['<b>Văn Lang</b>: nhà nước đầu tiên, do các vua Hùng đứng đầu, kinh đô Phong Châu (Phú Thọ).', '<b>Âu Lạc</b>: An Dương Vương đứng đầu, xây thành <b>Cổ Loa</b> hình xoắn ốc.', '<b>Phù Nam</b>: ở vùng Nam Bộ, có thương cảng <b>Óc Eo</b> buôn bán sầm uất.', '<b>Chăm-pa</b>: ở miền Trung, nổi tiếng với tháp Chăm, khu đền tháp <b>Mỹ Sơn</b>.', 'Trống đồng Đông Sơn là cổ vật tiêu biểu của người Việt cổ.'],
  vd: { de: 'Thành Cổ Loa gắn với nhà nước nào?', buoc: ['Thành Cổ Loa có hình xoắn ốc, nhiều vòng thành.', 'Thành do An Dương Vương cho xây dựng.', 'An Dương Vương đứng đầu nhà nước <b>Âu Lạc</b>.'] },
  cau: [
    { t: 'match', q: 'Nối quốc gia cổ với điều tiêu biểu:', p: [['Văn Lang', 'Các vua Hùng'], ['Âu Lạc', 'Thành Cổ Loa'], ['Phù Nam', 'Thương cảng Óc Eo'], ['Chăm-pa', 'Khu đền tháp Mỹ Sơn']], l: 'Văn Lang – vua Hùng; Âu Lạc – Cổ Loa; Phù Nam – Óc Eo; Chăm-pa – Mỹ Sơn.' },
    mc('Nhà nước đầu tiên của người Việt là:', ['Văn Lang', 'Âu Lạc', 'Đại Việt', 'Vạn Xuân']),
    mc('Người đứng đầu nhà nước Âu Lạc là:', ['An Dương Vương', 'Hùng Vương', 'Lý Thái Tổ', 'Ngô Quyền']),
    mc('Vương quốc Phù Nam hình thành ở vùng nào nước ta ngày nay?', ['Nam Bộ', 'Bắc Bộ', 'Tây Bắc', 'Tây Nguyên']),
    mc('Cổ vật tiêu biểu của cư dân Văn Lang – Âu Lạc là:', ['Trống đồng Đông Sơn', 'Tháp Chăm', 'Kinh thành Huế', 'Chùa Một Cột']),
  ] },
{ id: 's4', so: 'Xây dựng và bảo vệ đất nước', ten: 'Từ Hai Bà Trưng đến nhà Trần', chude: 'Xây dựng và bảo vệ đất nước',
  nho: ['Năm 40, <b>Hai Bà Trưng</b> khởi nghĩa chống quân Hán.', 'Năm <b>938</b>, <b>Ngô Quyền</b> đánh tan quân Nam Hán trên sông Bạch Đằng.', 'Năm <b>1010</b>, vua <b>Lý Thái Tổ</b> dời đô từ Hoa Lư ra Đại La, đổi tên là <b>Thăng Long</b>.', 'Nhà Trần ba lần đánh thắng quân Mông – Nguyên (1258, 1285, 1288), tiêu biểu là <b>Trần Hưng Đạo</b>.'],
  vd: { de: 'Năm 1010 thuộc thế kỉ thứ mấy?', buoc: ['Thế kỉ XI tính từ năm 1001 đến năm 1100.', 'Năm 1010 nằm trong khoảng đó.', 'Vậy năm 1010 thuộc <b>thế kỉ XI</b>.'] },
  cau: [
    { t: 'order', q: 'Sắp xếp các sự kiện theo thứ tự thời gian:', o: ['Khởi nghĩa Hai Bà Trưng (năm 40)', 'Chiến thắng Bạch Đằng của Ngô Quyền (năm 938)', 'Lý Thái Tổ dời đô ra Thăng Long (năm 1010)', 'Nhà Trần thắng quân Mông – Nguyên lần thứ ba (năm 1288)'], l: 'Năm 40 → 938 → 1010 → 1288.' },
    mc('Ai lãnh đạo chiến thắng Bạch Đằng năm 938?', ['Ngô Quyền', 'Lý Bí', 'Trần Hưng Đạo', 'Lê Lợi']),
    mc('Năm 1010, Lý Thái Tổ dời đô từ Hoa Lư ra:', ['Đại La (Thăng Long)', 'Phú Xuân', 'Cổ Loa', 'Phong Châu']),
    mc('Nhà Trần đã mấy lần đánh thắng quân Mông – Nguyên?', ['3 lần', '1 lần', '2 lần', '4 lần']),
    { t: 'match', q: 'Nối nhân vật với sự kiện:', p: [['Hai Bà Trưng', 'Khởi nghĩa năm 40'], ['Ngô Quyền', 'Chiến thắng Bạch Đằng 938'], ['Lý Thái Tổ', 'Dời đô ra Thăng Long'], ['Trần Hưng Đạo', 'Chỉ huy chống Mông – Nguyên']], l: 'Mỗi nhân vật gắn với một sự kiện lớn.' },
    mc('Thăng Long nay là thành phố nào?', ['Hà Nội', 'Huế', 'Hải Phòng', 'Nam Định']),
  ] },
{ id: 's5', so: 'Xây dựng và bảo vệ đất nước', ten: 'Từ khởi nghĩa Lam Sơn đến Đổi mới', chude: 'Xây dựng và bảo vệ đất nước',
  nho: ['Khởi nghĩa Lam Sơn (1418 – 1427) do <b>Lê Lợi</b> lãnh đạo, <b>Nguyễn Trãi</b> là quân sư; nhà Hậu Lê ra đời.', 'Năm 1802, <b>nhà Nguyễn</b> thành lập, kinh đô ở Phú Xuân (<b>Huế</b>).', 'Ngày <b>2/9/1945</b>, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.', 'Ngày <b>7/5/1954</b>: chiến thắng Điện Biên Phủ.', 'Ngày <b>30/4/1975</b>: Chiến dịch Hồ Chí Minh toàn thắng, đất nước thống nhất.', 'Năm <b>1986</b>: bắt đầu công cuộc Đổi mới.'],
  vd: { de: 'Ngày Quốc khánh nước ta là ngày nào?', buoc: ['Ngày 2/9/1945, Bác Hồ đọc Tuyên ngôn Độc lập.', 'Bản Tuyên ngôn khai sinh nước Việt Nam Dân chủ Cộng hoà.', 'Vì vậy <b>ngày 2/9</b> hằng năm là ngày Quốc khánh.'] },
  cau: [
    { t: 'order', q: 'Sắp xếp các sự kiện theo thứ tự thời gian:', o: ['Khởi nghĩa Lam Sơn thắng lợi (1427)', 'Nhà Nguyễn thành lập (1802)', 'Bác Hồ đọc Tuyên ngôn Độc lập (1945)', 'Chiến thắng Điện Biên Phủ (1954)', 'Thống nhất đất nước (1975)'], l: '1427 → 1802 → 1945 → 1954 → 1975.' },
    mc('Ai là người lãnh đạo khởi nghĩa Lam Sơn?', ['Lê Lợi', 'Quang Trung', 'Trần Quốc Tuấn', 'Lý Thường Kiệt']),
    mc('Kinh đô của nhà Nguyễn ở:', ['Phú Xuân (Huế)', 'Thăng Long', 'Hoa Lư', 'Cổ Loa']),
    mc('Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập vào ngày:', ['2/9/1945', '19/8/1945', '7/5/1954', '30/4/1975']),
    mc('Chiến thắng Điện Biên Phủ diễn ra vào ngày:', ['7/5/1954', '2/9/1945', '30/4/1975', '10/10/1954']),
    mc('Sự kiện ngày 30/4/1975 là:', ['Chiến dịch Hồ Chí Minh toàn thắng, đất nước thống nhất', 'Nhà Nguyễn thành lập', 'Khởi nghĩa Lam Sơn bắt đầu', 'Bắt đầu công cuộc Đổi mới']),
    mc('Công cuộc Đổi mới của nước ta bắt đầu từ năm:', ['1986', '1975', '1954', '2000']),
  ] },
{ id: 's6', so: 'Các nước láng giềng', ten: 'Trung Quốc, Lào, Cam-pu-chia và ASEAN', chude: 'Các nước láng giềng',
  nho: ['<b>Trung Quốc</b>: thủ đô Bắc Kinh, có Vạn Lý Trường Thành.', '<b>Lào</b>: thủ đô Viêng Chăn, không giáp biển, có Thạt Luổng.', '<b>Cam-pu-chia</b>: thủ đô Phnôm Pênh, có quần thể Ăng-co.', '<b>ASEAN</b> (Hiệp hội các quốc gia Đông Nam Á) thành lập ngày 8/8/1967. Việt Nam gia nhập năm <b>1995</b>.'],
  vd: { de: 'Nước láng giềng nào của Việt Nam không giáp biển?', buoc: ['Trung Quốc và Cam-pu-chia đều có bờ biển.', 'Lào nằm sâu trong đất liền.', 'Đáp án là <b>Lào</b>.'] },
  cau: [
    { t: 'match', q: 'Nối nước với thủ đô:', p: [['Lào', 'Viêng Chăn'], ['Cam-pu-chia', 'Phnôm Pênh'], ['Trung Quốc', 'Bắc Kinh']], l: 'Lào – Viêng Chăn; Cam-pu-chia – Phnôm Pênh; Trung Quốc – Bắc Kinh.' },
    { t: 'match', q: 'Nối nước với công trình nổi tiếng:', p: [['Trung Quốc', 'Vạn Lý Trường Thành'], ['Cam-pu-chia', 'Quần thể Ăng-co'], ['Lào', 'Thạt Luổng']], l: 'Mỗi nước có một công trình nổi tiếng.' },
    mc('Nước nào không giáp biển?', ['Lào', 'Cam-pu-chia', 'Trung Quốc', 'Việt Nam']),
    mc('ASEAN là tên viết tắt của:', ['Hiệp hội các quốc gia Đông Nam Á', 'Liên hợp quốc', 'Tổ chức Y tế thế giới', 'Liên minh châu Âu']),
    mc('Việt Nam gia nhập ASEAN năm:', ['1995', '1967', '1975', '2007']),
  ] },
{ id: 's7', so: 'Tìm hiểu thế giới', ten: 'Châu lục, đại dương. Văn minh Ai Cập, Hy Lạp', chude: 'Tìm hiểu thế giới',
  nho: ['Thế giới có 6 châu lục: châu Á, châu Âu, châu Phi, châu Mỹ, châu Đại Dương, châu Nam Cực. Châu Á rộng nhất.', 'Có 4 đại dương: Thái Bình Dương (lớn nhất), Đại Tây Dương, Ấn Độ Dương, Bắc Băng Dương.', '<b>Ai Cập</b> cổ đại bên sông Nin: kim tự tháp, chữ tượng hình.', '<b>Hy Lạp</b> cổ đại: nơi ra đời Thế vận hội Ô-lim-pích, đền Pác-tê-nông.'],
  vd: { de: 'Việt Nam nằm ở châu lục nào?', buoc: ['Việt Nam thuộc khu vực Đông Nam Á.', 'Đông Nam Á là một phần của châu Á.', 'Vậy Việt Nam nằm ở <b>châu Á</b>.'] },
  cau: [
    mc('Đại dương lớn nhất thế giới là:', ['Thái Bình Dương', 'Đại Tây Dương', 'Ấn Độ Dương', 'Bắc Băng Dương']),
    mc('Châu lục rộng nhất thế giới là:', ['Châu Á', 'Châu Phi', 'Châu Âu', 'Châu Mỹ']),
    mc('Theo sách giáo khoa, thế giới có bao nhiêu châu lục?', ['4', '5', '6', '8'], '6 châu lục: châu Á, châu Âu, châu Phi, châu Mỹ, châu Đại Dương, châu Nam Cực.', '', true, 2),
    { t: 'group', q: 'Xếp vào đúng nền văn minh:', b: ['Ai Cập cổ đại', 'Hy Lạp cổ đại'], i: [['Kim tự tháp', 0], ['Sông Nin', 0], ['Chữ tượng hình', 0], ['Thế vận hội Ô-lim-pích', 1], ['Đền Pác-tê-nông', 1]], l: 'Ai Cập: kim tự tháp, sông Nin, chữ tượng hình. Hy Lạp: Thế vận hội, đền Pác-tê-nông.' },
    mc('Việt Nam nằm ở châu lục nào?', ['Châu Á', 'Châu Âu', 'Châu Phi', 'Châu Đại Dương']),
    mc('Việc làm nào góp phần xây dựng thế giới hoà bình?', ['Đoàn kết, giúp đỡ bạn bè các nước', 'Chế giễu người nước ngoài', 'Gây gổ đánh nhau', 'Phân biệt màu da']),
  ] },
];

/* ---------- ĐẠO ĐỨC 5 ---------- */
const DD = [
{ id: 'd1', so: 'Bài 1', ten: 'Biết ơn những người có công với quê hương, đất nước', chude: 'Đạo đức',
  nho: ['Người có công: anh hùng, liệt sĩ, thương binh, bộ đội, thầy thuốc, nhà khoa học…', 'Thể hiện biết ơn: thăm hỏi, giúp đỡ gia đình thương binh, liệt sĩ; chăm sóc nghĩa trang liệt sĩ; chăm ngoan, học tốt.'],
  vd: { de: 'Ngày 27/7 là ngày gì?', buoc: ['Ngày 27/7 là ngày Thương binh – Liệt sĩ.', 'Đây là dịp tưởng nhớ, tri ân những người đã hi sinh vì Tổ quốc.', 'Em có thể cùng lớp <b>thăm gia đình thương binh, chăm sóc nghĩa trang liệt sĩ</b>.'] },
  cau: [
    mc('Việc làm nào thể hiện lòng biết ơn người có công với đất nước?', ['Thăm hỏi, giúp đỡ gia đình thương binh, liệt sĩ', 'Đùa nghịch ở nghĩa trang liệt sĩ', 'Không chào hỏi các cựu chiến binh', 'Chê bai người khuyết tật']),
    mc('Ngày Thương binh – Liệt sĩ là ngày:', ['27/7', '20/11', '1/6', '26/3']),
    mc('Lớp em tổ chức dọn vệ sinh nghĩa trang liệt sĩ, em sẽ:', ['Tích cực tham gia', 'Xin nghỉ để đi chơi', 'Làm qua loa rồi về sớm', 'Rủ bạn trốn']),
    mc('Câu tục ngữ nào nói về lòng biết ơn?', ['Uống nước nhớ nguồn', 'Có công mài sắt, có ngày nên kim', 'Đi một ngày đàng, học một sàng khôn', 'Tốt gỗ hơn tốt nước sơn']),
  ] },
{ id: 'd2', so: 'Bài 2', ten: 'Tôn trọng sự khác biệt của người khác', chude: 'Đạo đức',
  nho: ['Mỗi người khác nhau về ngoại hình, giọng nói, sở thích, hoàn cảnh, dân tộc…', 'Tôn trọng sự khác biệt: không chê bai, trêu chọc; lắng nghe, giúp đỡ và chơi cùng mọi người.'],
  vd: { de: 'Bạn mới chuyển đến lớp, nói giọng khác vùng. Em làm gì?', buoc: ['Giọng nói khác là điều bình thường, không có gì đáng chê.', 'Em chủ động làm quen, giới thiệu bạn với các bạn khác.', 'Như vậy bạn sẽ <b>vui và hoà nhập</b> với lớp.'] },
  cau: [
    mc('Bạn mới chuyển đến lớp nói giọng khác vùng. Em nên:', ['Làm quen, giúp bạn hoà nhập', 'Bắt chước giọng bạn để trêu', 'Không chơi với bạn', 'Kể xấu bạn với cả lớp']),
    mc('Bạn có sở thích khác em. Em nên:', ['Tôn trọng sở thích của bạn', 'Bắt bạn phải thích giống mình', 'Chê bai bạn', 'Không nói chuyện với bạn']),
    mc('Tôn trọng sự khác biệt giúp:', ['Mọi người đoàn kết, gần gũi nhau hơn', 'Mọi người xa cách nhau', 'Lớp học thêm mâu thuẫn', 'Không có tác dụng gì']),
  ] },
{ id: 'd3', so: 'Bài 3', ten: 'Vượt qua khó khăn', chude: 'Đạo đức',
  nho: ['Khó khăn có thể là bài khó, bệnh tật, hoàn cảnh gia đình…', 'Cách vượt qua: bình tĩnh, kiên trì, tìm cách giải quyết; nhờ thầy cô, bạn bè, gia đình giúp đỡ.'],
  vd: { de: 'Gặp bài toán khó, em làm gì?', buoc: ['Bình tĩnh đọc lại đề, viết ra cái đã cho và cái phải tìm.', 'Thử nhiều cách, xem lại phần Ghi nhớ.', 'Nếu vẫn chưa làm được thì <b>hỏi thầy cô hoặc bố mẹ</b>.'] },
  cau: [
    mc('Gặp bài toán khó, em nên:', ['Đọc kĩ đề, thử nhiều cách, hỏi thầy cô nếu cần', 'Bỏ qua không làm', 'Chép bài của bạn', 'Khóc và bỏ học']),
    mc('Bạn Hùng bị đau tay phải nhưng vẫn cố tập viết bằng tay trái để theo kịp bài. Hùng là người:', ['Có ý chí vượt khó', 'Lười biếng', 'Ham chơi', 'Kém cỏi']),
    mc('Câu tục ngữ nào khuyên ta kiên trì vượt khó?', ['Có công mài sắt, có ngày nên kim', 'Ăn quả nhớ kẻ trồng cây', 'Uống nước nhớ nguồn', 'Lá lành đùm lá rách']),
  ] },
{ id: 'd4', so: 'Bài 4', ten: 'Lập kế hoạch cá nhân', chude: 'Đạo đức',
  nho: ['Kế hoạch cá nhân giúp em biết việc cần làm, làm lúc nào, đã làm xong chưa.', 'Các bước: xác định mục tiêu → liệt kê việc cần làm → sắp xếp thời gian → thực hiện và tự kiểm tra.'],
  vd: { de: 'Lập kế hoạch cho buổi tối.', buoc: ['Mục tiêu: làm xong bài tập và ngủ đúng giờ.', 'Liệt kê việc: làm bài, soạn cặp sách, đọc sách, đánh răng.', 'Sắp xếp giờ cho từng việc rồi <b>đánh dấu khi làm xong</b>.'] },
  cau: [
    { t: 'order', q: 'Sắp xếp các bước lập kế hoạch cá nhân:', o: ['Xác định mục tiêu', 'Liệt kê những việc cần làm', 'Sắp xếp thời gian cho từng việc', 'Thực hiện và tự kiểm tra'], l: 'Mục tiêu → liệt kê việc → sắp xếp thời gian → thực hiện, kiểm tra.' },
    mc('Lập kế hoạch giúp em:', ['Làm việc có trật tự, không quên việc', 'Không cần làm bài tập', 'Làm việc lộn xộn hơn', 'Mất thời gian vô ích']),
    mc('Kế hoạch buổi tối nào hợp lí?', ['Làm bài tập → soạn cặp → đọc sách → đi ngủ đúng giờ', 'Xem ti vi đến khuya rồi làm bài', 'Chơi điện tử rồi ngủ, sáng dậy làm bài', 'Không làm gì cả']),
  ] },
{ id: 'd5', so: 'Bài 5', ten: 'Sử dụng tiền hợp lí', chude: 'Đạo đức',
  nho: ['Tiền do bố mẹ vất vả làm ra. Dùng tiền hợp lí là mua thứ thật cần, so sánh giá, tiết kiệm.', 'Trước khi mua, hãy hỏi: “Mình có thật sự cần không?”. Để dành tiền vào ống heo.'],
  vd: { de: 'Em có 50 000 đồng, nên dùng thế nào?', buoc: ['Nghĩ xem em đang thật sự cần gì: ví dụ còn thiếu 2 quyển vở.', 'Mua vở trước, so sánh giá ở nơi bán.', 'Phần còn lại <b>bỏ ống heo để dành</b>.'] },
  cau: [
    mc('Em có 50 000 đồng. Cách dùng nào hợp lí?', ['Mua vở còn thiếu, phần còn lại để dành', 'Mua hết đồ chơi đắt tiền', 'Mua thật nhiều quà vặt', 'Tiêu hết ngay trong ngày']),
    mc('Trước khi mua đồ, em nên:', ['Xem có thật sự cần không và so sánh giá', 'Mua ngay khi thích', 'Mua thật nhiều để dành', 'Chọn chỗ bán đắt nhất']),
    mc('Tiết kiệm tiền giúp em:', ['Có tiền khi cần dùng việc quan trọng', 'Không mua được gì', 'Bị bạn bè chê cười', 'Lãng phí hơn']),
  ] },
];

window.MON = [
  { id: 'toan', ten: 'Toán', sach: 'Vở bài tập Toán 5 – Tập hai', mau: '#ff7a00', nen: '#fff1e2', kihieu: '+−×÷', bai: TOAN },
  { id: 'tv', ten: 'Tiếng Việt', sach: 'Luyện từ và câu – Tiếng Việt 5', mau: '#e8336d', nen: '#ffe8ef', kihieu: 'Aa', bai: TV },
  { id: 'kh', ten: 'Khoa học', sach: 'Vở bài tập Khoa học 5', mau: '#11995a', nen: '#e3f7ec', kihieu: 'KH', bai: KH },
  { id: 'ls', ten: 'Lịch sử và Địa lí', sach: 'Vở bài tập Lịch sử và Địa lí 5', mau: '#2d6cdf', nen: '#e6efff', kihieu: 'LS', bai: LS },
  { id: 'dd', ten: 'Đạo đức', sach: 'Vở bài tập Đạo đức 5', mau: '#8a4fdc', nen: '#f1e9ff', kihieu: 'ĐĐ', bai: DD },
];
window.HV = { fmt: N, sh, fr };
})();
