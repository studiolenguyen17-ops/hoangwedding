{
const D = window.NOI_DUNG, $ = id => document.getElementById(id);
const e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const so = s => String(s || '').replace(/\D/g, '');

// ---------- Tranh minh hoạ tạm, tự biến mất khi album có ảnh thật ----------
const cap = (x, y, w, id = 'doi', t = 560) => `<use href="#${id}" x="${x}" y="${y}" width="${w}" height="${w * 480 / t}"/>`;
const lap = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const bong = (x, y, r, m) => `<g transform="translate(${x} ${y})">${lap(5, i => `<circle cx="${(Math.cos(i * 1.257) * r * .62).toFixed(1)}" cy="${(Math.sin(i * 1.257) * r * .62).toFixed(1)}" r="${r * .55}" fill="${m}"/>`)}<circle r="${r * .36}" fill="#ffd36b"/></g>`;
const thong = (x, y, h, m) => `<path d="M${x} ${y - h}l${h * .13} ${h * .32}h-${h * .05}l${h * .12} ${h * .27}h-${h * .06}l${h * .13} ${h * .29}h-${h * .24}v${h * .12}h-${h * .06}v-${h * .12}h-${h * .24}l${h * .13}-${h * .29}h-${h * .06}l${h * .12}-${h * .27}h-${h * .05}Z" fill="${m}"/>`;
const long = (x, y, r, m) => `<path d="M${x} 0V${y - r}" stroke="#6b1f2b" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="${r * 1.2}" ry="${r}" fill="${m}"/><ellipse cx="${x}" cy="${y}" rx="${r * .5}" ry="${r}" fill="#fff" opacity=".28"/><path d="M${x - r * .5} ${y - r}h${r}v5h-${r}ZM${x - r * .5} ${y + r - 5}h${r}v5h-${r}Z" fill="#6b1f2b"/><path d="M${x} ${y + r}v${r * .9}" stroke="#d42a3c" stroke-width="4"/>`;
const CANH = {
  bien: `<rect width="400" height="300" fill="url(#g-chieu)"/><circle cx="150" cy="250" r="86" fill="#fff0b5"/><rect y="292" width="400" height="120" fill="#3f8f9e"/><path d="M60 306h190v5H60ZM90 326h130v5H90ZM20 350h260v5H20ZM250 372h150v4H250Z" fill="#ffdf9a"/><path d="M0 396q100-26 200-4t200-10V500H0Z" fill="#fff"/><path d="M0 408q100-26 200-4t200-10V500H0Z" fill="#f3c08a"/>${cap(66, 188, 300)}`,
  studio: `<rect width="400" height="500" fill="#f6dfe0"/><path d="M0 392h400v108H0Z" fill="#e9c3c6"/><path d="M70 400V190a130 130 0 0 1 260 0v210Z" fill="#fff"/><path d="M96 400V192a104 104 0 0 1 208 0v208Z" fill="#f9ecec"/><path d="M0 0h74q-4 200-34 400H0ZM400 0h-54q0 200 24 400h30Z" fill="#fff" opacity=".8"/><path d="M24 0q0 200-10 396M50 0q-2 200-22 396M376 0q2 200 10 396" stroke="#edcfd2" stroke-width="3" fill="none"/>${lap(13, i => { const a = Math.PI * (1 + i / 12); return bong(200 + 128 * Math.cos(a), 190 + 130 * Math.sin(a), i % 3 ? 15 : 21, i % 2 ? '#fff' : '#f4a0a8') })}${lap(5, i => bong(72 + (i % 2) * 12, 240 + i * 36, 15, i % 2 ? '#f4a0a8' : '#fff'))}${cap(92, 176, 290)}`,
  thong: `<rect width="400" height="500" fill="#cfe0df"/><circle cx="286" cy="110" r="46" fill="#fff8e2"/>${lap(9, i => thong(20 + i * 46, 340, 190 + (i * 37 % 60), '#a9c6c4'))}<rect y="250" width="400" height="80" fill="#e6efed" opacity=".7"/>${lap(6, i => thong([14, 82, 150, 268, 330, 392][i], 420, 270 + (i * 53 % 90), '#5b8b86'))}<path d="M0 392q200-40 400 0V500H0Z" fill="#8fb09a"/>${thong(6, 500, 430, '#22504f')}${thong(396, 510, 400, '#22504f')}<path d="M0 446q200-30 400 0v54H0Z" fill="#3d6b5c"/>${cap(84, 214, 280)}`,
  aodai: `<rect width="400" height="500" fill="#c4203f"/><circle cx="200" cy="190" r="142" fill="#ffd36b"/><circle cx="200" cy="190" r="126" fill="#d9304a"/><g fill="none" stroke="#ffd36b" stroke-width="9" stroke-linejoin="round"><path d="M104 96h84M146 72v46M116 118h60M120 136h52v26h-52ZM104 180h84M212 96h84M254 72v46M224 118h60M228 136h52v26h-52ZM212 180h84M118 202h56v30h-56ZM226 202h56v30h-56Z"/></g><path d="M0 418h400v82H0Z" fill="#7d1230"/><path d="M0 418h400v8H0Z" fill="#ffd36b"/>${cap(74, 128, 226, 'doi-ao-dai', 300)}${[34, 366].map(x => `<path d="M${x - 5} 372h10v60h-10Z" fill="#fff4e6"/><path d="M${x} 340q12 20 0 32q-12-12 0-32Z" fill="#ffd36b"/><path d="M${x - 18} 430h36v12h-36Z" fill="#ffd36b"/>`).join('')}`,
  pho: `<rect width="400" height="500" fill="#3f4a86"/><path d="M0 96h400v330H0Z" fill="#f2b340"/><path d="M0 74h400l-14 34H14Z" fill="#8f3b2a"/>${lap(14, i => `<path d="M${i * 30} 76l-6 32" stroke="#6b2a22" stroke-width="3"/>`)}<path d="M36 190h84v236H36ZM282 190h84v236h-84Z" fill="#6d4a2c"/><path d="M44 198h32v228H44ZM80 198h32v228H80ZM290 198h32v228h-32ZM326 198h32v228h-32Z" fill="#8d6239"/><path d="M152 176h98v250h-98Z" fill="#5b2a2a"/><path d="M160 184h82v242h-82Z" fill="#ffdf96"/><path d="M0 422h400v78H0Z" fill="#8c7a86"/><path d="M0 452h400M60 422l-20 30M190 422v30M320 422l20 30M110 452l-16 48M290 452l16 48" stroke="#74636f" stroke-width="3"/>${long(66, 128, 24, '#e8433f')}${long(142, 92, 19, '#ffd36b')}${long(262, 100, 20, '#ee6a78')}${long(340, 138, 26, '#e8433f')}${cap(80, 216, 280)}`,
  vuon: `<rect width="400" height="500" fill="#bfe4ee"/><ellipse cx="90" cy="80" rx="70" ry="20" fill="#fff"/><ellipse cx="310" cy="130" rx="80" ry="22" fill="#fff"/><path d="M0 270q90-70 200-20t200-30V500H0Z" fill="#a7cf8a"/><path d="M0 340q200-60 400 0V500H0Z" fill="#79b06b"/>${lap(34, i => bong((i * 71) % 400, 312 + (i * 29) % 84, 7 + i % 4, ['#ee6a78', '#fff', '#f7a8c4', '#c4203f'][i % 4]))}${cap(84, 204, 280)}${lap(24, i => bong((i * 53 + 10) % 410, 446 + (i * 17) % 50, 15 + i % 6, ['#ee6a78', '#fff', '#f7a8c4', '#c4203f'][i % 4]))}`
};
const la = (x, y, g, m = '#8fa58a') => `<g transform="translate(${x} ${y}) rotate(${g})"><path d="M0 0H120" stroke="${m}" stroke-width="3"/>${lap(6, i => `<ellipse cx="${18 + i * 19}" cy="${i % 2 ? 11 : -11}" rx="13" ry="7" fill="${m}" transform="rotate(${i % 2 ? 28 : -28} ${18 + i * 19} ${i % 2 ? 11 : -11})"/>`)}</g>`;
// Tranh ngang: chi tiết ngày cưới
const NGANG = {
  nhan: `<rect width="400" height="300" fill="#ead9c4"/><path d="M0 210q200-50 400 10v80H0Z" fill="#dcc4a6"/><path d="M40 40h170v130H40Z" fill="#fffaf2" transform="rotate(-8 120 100)"/><path d="M70 82h110M84 102h80M96 122h56" stroke="#c9963f" stroke-width="3" transform="rotate(-8 120 100)"/>${la(400, 60, 150)}${la(20, 280, -24)}<ellipse cx="214" cy="236" rx="112" ry="10" fill="#b8966c" opacity=".5"/><g fill="none"><circle cx="180" cy="186" r="46" stroke="#c98a2b" stroke-width="13"/><circle cx="180" cy="186" r="48" stroke="#ffe2a0" stroke-width="3"/><circle cx="248" cy="192" r="40" stroke="#d99c3a" stroke-width="10"/><circle cx="248" cy="192" r="42" stroke="#fff0c6" stroke-width="2.5"/><path d="M212 153a46 46 0 0 1 14 32" stroke="#c98a2b" stroke-width="13"/></g><path d="M234 128h28l10 12-24 22-24-22Z" fill="#fff"/><path d="M224 140h48l-24 22Z" fill="#cfe3ea"/><path d="M248 162l-10-22 10-12 10 12Z" fill="#eef8fb"/>`,
  hoa: `<rect width="400" height="300" fill="#efe3d6"/><path d="M0 0h130q-10 160-60 300H0Z" fill="#f8f1e8"/><path d="M50 0q-4 160-34 300M92 0q-6 160-46 300" stroke="#e6d5c3" stroke-width="3" fill="none"/>${lap(7, i => `<path d="M206 170L${176 + i * 11} 300" stroke="#5e7f5c" stroke-width="7"/>`)}${la(150, 150, 200)}${la(262, 150, -22)}${la(176, 70, 236)}${la(236, 66, -58)}${lap(16, i => bong(206 + Math.cos(i * 2.4) * (12 + i * 4.6), 128 + Math.sin(i * 2.4) * (8 + i * 3.8), 30 - i * .5, ['#fff', '#f3c3b4', '#fbe9d9', '#e39a8c'][i % 4]))}<path d="M172 214h70l-5 34h-60Z" fill="#fffaf2"/><path d="M180 246q-26 26-20 54h16q0-30 18-50ZM232 246q30 20 30 54h-16q-4-30-28-50Z" fill="#fff"/>`,
  xe: `<rect width="400" height="300" fill="#dfe6da"/><path d="M0 150q60-60 130-34t120-26 150 40v110H0Z" fill="#9fb58f"/>${lap(5, i => `<circle cx="${20 + i * 92}" cy="${104 + (i * 31) % 26}" r="46" fill="#87a37c"/>`)}<path d="M0 224h400v76H0Z" fill="#cdbfae"/><ellipse cx="206" cy="256" rx="172" ry="11" fill="#8f8172" opacity=".6"/><path d="M118 150q18-58 66-58h50q42 0 58 58Z" fill="#fbf4ea"/><path d="M134 148q14-42 48-42h20v42ZM212 106h20q30 0 42 42h-62Z" fill="#7f9aa3"/><path d="M36 214q-4-46 40-54l60-14h152q66 6 74 48v24q0 12-14 12H52q-14 0-16-16Z" fill="#fffaf2"/><path d="M36 200h326v18q0 12-14 12H52q-14 0-16-16Z" fill="#e8d9c6"/><path d="M40 196h320" stroke="#c98a2b" stroke-width="4"/><path d="M206 150v76M150 176h20M222 176h20" stroke="#cdb89d" stroke-width="3"/>${[104, 296].map(x => `<circle cx="${x}" cy="228" r="33" fill="#2b2725"/><circle cx="${x}" cy="228" r="20" fill="#fffaf2"/><circle cx="${x}" cy="228" r="8" fill="#c98a2b"/>`).join('')}<circle cx="46" cy="184" r="11" fill="#ffe9ad"/><path d="M22 220h38v9H22ZM344 220h36v9h-36Z" fill="#b9b1a8"/>${lap(9, i => bong(62 + i * 13, 160 - (i % 3) * 9, 15, ['#fff', '#e39a8c', '#fbe0d2'][i % 3]))}`,
  banh: `<rect width="400" height="300" fill="#e9dccb"/><path d="M0 0h400v210H0Z" fill="#f4ebdf"/>${lap(9, i => `<path d="M${i * 50} 0v210" stroke="#eadbc8" stroke-width="12"/>`)}<path d="M0 222h400v78H0Z" fill="#fffaf2"/>${lap(10, i => `<path d="M${10 + i * 42} 236q8 30-4 64" stroke="#e9dccb" stroke-width="4" fill="none"/>`)}<path d="M160 222h80v-10h-80ZM126 212h148v-10H126Z" fill="#c98a2b"/><path d="M136 142h128v60H136Z" fill="#fff"/><path d="M156 90h88v52h-88Z" fill="#fff"/><path d="M174 46h52v44h-52Z" fill="#fff"/><path d="M226 142h38v60h-38ZM218 90h26v52h-26ZM210 46h16v44h-16Z" fill="#f0dcd0"/><path d="M136 196h128M156 137h88M174 85h52" stroke="#c98a2b" stroke-width="4"/>${[[182, 44], [200, 36], [218, 44], [166, 92], [180, 100], [232, 146], [248, 150], [220, 152]].map(([x, y], i) => bong(x, y, 15, ['#e39a8c', '#fff', '#fbe0d2'][i % 3])).join('')}${[[56, 128], [92, 156], [310, 150], [348, 122]].map(([x, y]) => `<path d="M${x - 6} ${y}h12V222h-12Z" fill="#fffaf2"/><path d="M${x} ${y - 26}q10 14 0 24q-10-10 0-24Z" fill="#e1a146"/><path d="M${x - 14} 216h28v7h-28Z" fill="#c98a2b"/>`).join('')}`
};
const tranh = c => `<svg viewBox="${NGANG[c] ? '0 0 400 300' : '0 0 400 500'}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Tranh minh hoạ">${NGANG[c] || CANH[c] || CANH.bien}</svg>`;
// "anh/ten.webp#40": số sau dấu # là chỗ canh khung theo chiều dọc. Bản nhỏ lấy ở anh/nho, thiếu thì tự dùng bản lớn.
const ve = (u, t, co = '(max-width:860px) 50vw, 33vw') => {
  const [f, y] = String(u).split('#'), nguon = encodeURI(f), nho = /^anh\/[^/]+$/.test(f) ? nguon.replace('anh/', 'anh/nho/') : '';
  return `<img src="${e(nguon)}"${nho ? ` srcset="${e(nho)} 600w, ${e(nguon)} 1200w" sizes="${co}"` : ''} alt="${e(t)}" loading="lazy"${/^\d+$/.test(y || '') ? ` style="object-position:50% ${y}%"` : ''}>`;
};
document.addEventListener('error', v => { if (v.target.srcset) v.target.removeAttribute('srcset'); }, true);
const hinh = (x, t, co) => { const u = Array.isArray(x.anh) ? x.anh[0] : x.anh; return u ? ve(u, t, co) : tranh(x.canh); };
document.querySelectorAll('[data-canh],[data-anh]').forEach(k => {
  const x = { anh: D.trangTri?.[k.dataset.anh], canh: k.dataset.canh };
  k.hidden = !x.anh && !x.canh; if (!k.hidden) k.innerHTML = hinh(x, '', '(max-width:860px) 100vw, 45vw');
});

// Váy trên ma-nơ-canh
const THAN = `<ellipse cx="150" cy="392" rx="96" ry="7" fill="#3b0f2f" opacity=".18"/><path d="M147 330h6v48h-6Z" fill="#3b0f2f"/><path d="M143 34h14v26q22 6 32 16l-8 40h-62l-8-40q10-10 32-16Z" fill="#e0a07e"/><circle cx="150" cy="30" r="7" fill="#3b0f2f"/>`;
const DAY = d => `<path d="${d}" fill="none" stroke="#e3a9ab" stroke-width="2"/>`;
const VAY = {
  a: `${THAN}<path d="M116 84q34 22 68 0l-10 84q18 110 64 218q-88 14-176 0q46-108 64-218Z" fill="#fff"/><path d="M168 92l16-8l-10 84q18 110 64 218q-26 4-50 6q-8-130-24-224Z" fill="#ffe3de"/>${DAY('M126 168h48M140 172q-10 120-36 216M154 172q4 120 6 220')}`,
  cong: `${THAN}<path d="M116 84q17-10 34 8q17-18 34 8l-10-16l-8 80q90 40 116 200q-132 34-264 0q26-160 116-200Z" fill="#fff"/><path d="M116 82q17-8 34 10q17-18 34-10l-10 84h-48Z" fill="#fff"/><path d="M166 164q90 40 116 200q-40 12-84 14q8-130-44-214Z" fill="#ffe3de"/>${DAY('M30 326q120 34 240 0M50 266q100 34 200 0M126 164q-60 60-76 206M150 166v212M126 164h48')}`,
  ca: `${THAN}<path d="M116 84q34 24 68 0l-10 80q20 40 6 128q18 56 70 92q-100 18-200 0q52-36 70-92q-14-88 6-128Z" fill="#fff"/><path d="M168 92l16-8l-10 80q20 40 6 128q18 56 70 92q-30 6-62 8q-20-60-20-100q8-80-8-136Z" fill="#ffe3de"/>${DAY('M120 292q30 12 60 0M136 298q-8 50-40 88M160 298q4 50 20 92M126 164q24 8 48 0')}`,
  dai: `<ellipse cx="150" cy="392" rx="70" ry="7" fill="#3b0f2f" opacity=".18"/><path d="M118 250h64l14 138h-92Z" fill="#fff4e6"/><path d="M143 34h14v26h-14Z" fill="#e0a07e"/><circle cx="150" cy="30" r="7" fill="#3b0f2f"/><path d="M140 48h20v14q26 6 32 18l22 118l-16 5l-24-86l-2 48q2 110 16 222q-38 10-76 0q14-112 16-222l-2-48l-24 86l-16-5l22-118q6-12 32-18Z" fill="#d42a3c"/><path d="M160 62q26 6 32 18l22 118l-16 5l-24-86l-2 48q2 110 16 222q-16 4-32 5q8-170-6-330Z" fill="#a91a30"/><g fill="none" stroke="#ffd36b" stroke-width="3"><path d="M140 52h20M116 352q34 10 68 0M114 366q36 10 72 0"/><circle cx="150" cy="134" r="15"/><circle cx="150" cy="134" r="6"/><circle cx="150" cy="248" r="12"/><circle cx="150" cy="248" r="5"/></g>`
};

// ---------- Banner ----------
const NEN = {
  vai: `<svg class="phong" viewBox="0 0 700 400" preserveAspectRatio="xMaxYMin slice" aria-hidden="true"><path d="M200 0Q330 190 700 176V0Z" fill="#fffdf9"/><path d="M262 0Q390 142 700 130M330 0Q450 98 700 86M410 0Q520 58 700 46" fill="none" stroke="#e8d8c3" stroke-width="5"/><path d="M700 60q-46 160-10 340h10Z" fill="#fffdf9"/></svg><i></i><svg class="nguoi" viewBox="0 0 560 480" overflow="visible"><use href="#doi"/></svg><svg class="bui" viewBox="0 0 420 200" aria-hidden="true">${la(180, 150, 200, '#a9b79b')}${la(300, 90, 250, '#a9b79b')}${lap(26, i => bong(110 + (i * 67) % 320, 190 - (i * 41) % 110 * ((i * 67) % 320) / 320, 20 + i % 9, ['#fff', '#fff8ec', '#f6dfc4', '#fff'][i % 4]))}</svg>`,
  aodai: `<svg class="phong hy" viewBox="0 0 500 500" aria-hidden="true"><circle cx="250" cy="250" r="236" fill="#e1a146"/><circle cx="250" cy="250" r="214" fill="#a51f2f"/><g fill="none" stroke="#e1a146" stroke-width="13" stroke-linejoin="round"><path d="M92 112h140M162 74v74M112 150h100M118 180h88v44h-88ZM92 252h140M268 112h140M338 74v74M288 150h100M294 180h88v44h-88ZM268 252h140M116 290h92v50h-92ZM292 290h92v50h-92Z"/></g></svg><svg class="nguoi" viewBox="0 0 300 480" overflow="visible"><use href="#doi-ao-dai"/></svg>`,
  bien: `<i></i><svg class="phong nuoc" viewBox="0 0 1300 260" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h1300v160H0Z" fill="#7fa3a0"/><path d="M700 22h420v6H700ZM760 52h300v6H760ZM660 86h520v7H660ZM90 60h260v5H90Z" fill="#ffe9bd"/><path d="M0 128q320-40 650 0t650-14v146H0Z" fill="#fffaf0"/><path d="M0 146q320-40 650 0t650-14v128H0Z" fill="#e8c795"/></svg><svg class="nguoi" viewBox="0 0 560 480" overflow="visible"><ellipse cx="260" cy="464" rx="230" ry="9" fill="#a97f4a" opacity=".5"/><use href="#doi"/></svg>`
};
$('banner').innerHTML = D.banner.map(b => { const ds = [b.anh].flat().filter(Boolean); return `<div class="slide ${ds.length ? 'that' : e(b.canh)}">${ds.length ? `<div class="doi">${ds.slice(0, 2).map((u, i) => ve(u, `${b.viet}, ảnh ${i + 1}`, '(max-width:560px) 100vw, 45vw')).join('')}</div>` : NEN[b.canh] || NEN.vai}<div class="loi"><div class="viet">${e(b.viet)}</div><strong>${e(b.dong)}</strong><p>${e(b.phu)}</p></div></div>`; }).join('');
$('tong').textContent = D.banner.length;
let vt = 0;
const toi = i => { vt = (i + D.banner.length) % D.banner.length; $('banner').scrollTo({ left: vt * $('banner').clientWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
document.querySelectorAll('[data-b]').forEach(n => n.addEventListener('click', () => toi(vt + +n.dataset.b)));
$('banner').addEventListener('scroll', () => { const i = Math.round($('banner').scrollLeft / $('banner').clientWidth); $('so').textContent = i + 1; clearTimeout(toi.t); toi.t = setTimeout(() => vt = i, 120); });

// ---------- Khung xem lớn, dùng chung ----------
const xem = (x, ten, mo, nut, khi, bat = 0) => {
  const ds = [x.anh].flat().filter(Boolean), k = $('xem-anh'), nn = $('xem-nut');
  k.innerHTML = ds.length ? ds.map((s, i) => ve(s, `${ten}, ảnh ${i + 1}`, '(max-width:860px) 94vw, 480px')).join('') : tranh(x.canh);
  $('xem-ten').textContent = ten; $('xem-mo').innerHTML = mo; $('xem-dat').textContent = nut; nn.hidden = ds.length < 2;
  $('xem-dat').onclick = () => { $('xem').close(); khi?.(); };
  const dem = () => nn.children[1].textContent = `${Math.round(k.scrollLeft / k.clientWidth) + 1} / ${ds.length}`;
  const di = i => k.scrollTo({ left: (i + ds.length) % ds.length * k.clientWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  [[0, -1], [2, 1]].forEach(([n, d]) => nn.children[n].onclick = () => di(Math.round(k.scrollLeft / k.clientWidth) + d));
  k.onscroll = dem; $('xem').showModal(); k.scrollLeft = bat * k.clientWidth; dem();
};
$('dong').addEventListener('click', () => $('xem').close());
$('xem').addEventListener('click', v => { if (v.target === $('xem')) $('xem').close(); });
const bam = (id, f) => $(id).addEventListener('click', v => { const b = v.target.closest('[data-i]'); if (b) f(+b.dataset.i); });
const ghi = t => { if (!$('f-ghi').value) $('f-ghi').value = `Thích concept: ${t}`; };

// ---------- Concept trượt ngang ----------
$('ds-concept').innerHTML = D.concept.map((c, i) => `<button data-i="${i}"><div class="khung">${hinh(c, c.ten)}</div><small>${e(c.loai)}</small><h3>${e(c.ten)}</h3></button>`).join('');
bam('ds-concept', i => { const c = D.concept[i]; xem(c, c.ten, `<p>${e(c.moTa)}</p>`, 'Đặt lịch chụp concept này', () => ghi(c.ten)); });
document.querySelectorAll('.thanh').forEach(t => {
  const d = $(t.dataset.cho);
  t.innerHTML = '<button aria-label="Lùi">←</button><button aria-label="Tiến">→</button><i><b></b></i>';
  const ve = () => t.querySelector('b').style.width = Math.min(100, (d.scrollLeft + d.clientWidth) / d.scrollWidth * 100) + '%';
  [...t.querySelectorAll('button')].forEach((n, i) => n.addEventListener('click', () => d.scrollBy({ left: (i ? 1 : -1) * d.clientWidth * .6, behavior: 'smooth' })));
  d.addEventListener('scroll', ve); const doRong = new ResizeObserver(ve); doRong.observe(d);
});

// ---------- Album khách hàng: tường ảnh. Cứ 5 ảnh là một khối: 1 ảnh lớn, 4 ảnh nhỏ ----------
let chon = -1; // -1: tất cả
const veAlbum = () => {
  const A = D.album, nhan = ['Tất cả', ...A.map(a => a.ten)], moi = (a, i) => a.anh.length ? a.anh.map((u, k) => [i, k]) : [[i, 0]];
  // "Tất cả": lấy xen kẽ mỗi album một ảnh, tối đa 10 ảnh
  const ds = chon >= 0 ? moi(A[chon], chon) : A.flatMap(moi).sort((x, y) => x[1] - y[1] || x[0] - y[0]).slice(0, 10);
  $('loc').innerHTML = nhan.map((l, i) => `<button aria-pressed="${i - 1 === chon}" data-l="${i - 1}">${e(l)}</button>`).join('');
  $('album-mo').textContent = chon >= 0 ? `${A[chon].moTa}${A[chon].anh.length ? ` ${A[chon].anh.length} ảnh.` : ''}` : 'Bấm vào ảnh để xem lớn, hoặc chọn từng album.';
  $('ds-album').innerHTML = ds.map(([i, k], n) => {
    const a = A[i], to = n % 5 === 0 && n + 4 < ds.length;
    return `<button data-a="${i}" data-k="${k}"${to ? ` class="to${n % 10 ? ' phai' : ''}"` : ''}><div class="khung">${a.anh.length ? ve(a.anh[k], `${a.ten}, ảnh ${k + 1}`, to ? '(max-width:860px) 94vw, 50vw' : '(max-width:860px) 47vw, 25vw') : tranh(a.canh)}</div></button>`;
  }).join('');
};
veAlbum();
$('loc').addEventListener('click', v => { const b = v.target.closest('button'); if (!b) return; chon = +b.dataset.l; veAlbum(); $('loc').children[chon + 1].focus({ preventScroll: true }); });
$('ds-album').addEventListener('click', v => { const b = v.target.closest('button'); if (!b) return; const a = D.album[b.dataset.a]; xem(a, a.ten, `<p>${e(a.moTa)}</p>`, 'Đặt lịch chụp như album này', () => ghi(a.ten), +b.dataset.k); });

// ---------- Váy ----------
$('ds-vay').innerHTML = D.vay.map(v => `<article><div class="khung">${v.anh ? ve(v.anh, v.ten, '(max-width:860px) 47vw, 25vw') : `<svg viewBox="0 0 300 400" role="img" aria-label="Hình vẽ ${e(v.ten)}">${VAY[v.kieu] || VAY.a}</svg>`}</div><h3>${e(v.ten)}</h3><p>${e(v.moTa)}</p></article>`).join('');

// ---------- Bảng giá ----------
const tien = n => typeof n === 'number' ? n.toLocaleString('vi-VN') + ' đ' : n;
const MUC = [['Tất cả', 0, Infinity], ['Dưới 9 triệu', 0, 9e6], ['Từ 9 đến 16 triệu', 9e6, 16e6], ['Trên 16 triệu', 16e6, Infinity]];
let muc = 0;
const veGia = () => {
  $('loc-gia').innerHTML = MUC.map((m, i) => `<button aria-pressed="${i === muc}" data-m="${i}">${m[0]}</button>`).join('');
  $('ds-goi').innerHTML = D.goi.map((g, i) => !muc || (g.gia >= MUC[muc][1] && g.gia < MUC[muc][2]) ? `<button data-i="${i}"><div class="khung">${hinh(g, g.ten)}</div><h3>${e(g.ten)}</h3><b>${e(tien(g.gia))}</b><ul>${g.gom.map(x => `<li>${e(x)}</li>`).join('')}</ul><span class="xem-them">Chọn gói này</span></button>` : '').join('');
};
veGia();
$('loc-gia').addEventListener('click', v => { const b = v.target.closest('button'); if (!b) return; muc = +b.dataset.m; veGia(); $('loc-gia').children[muc].focus({ preventScroll: true }); });
$('f-goi').insertAdjacentHTML('beforeend', D.goi.map(g => `<option>${e(g.ten)}</option>`).join(''));
bam('ds-goi', i => { $('f-goi').value = D.goi[i].ten; $('dat-lich').scrollIntoView(); });

// ---------- Khách hàng, đội ngũ: bản thô hiện chỗ chờ, bản chính thức để trống thì ẩn ----------
const loiK = D.camNhan.length ? D.camNhan : D.banNhap ? [{ loi: 'Chỗ này đặt lời nhắn thật của khách sau khi nhận ảnh.', ten: 'Tên khách hàng' }, { loi: 'Có thể chép từ tin nhắn Zalo hoặc đánh giá Facebook, khi khách đồng ý.', ten: 'Tên khách hàng' }] : [];
$('cam-nhan').hidden = !loiK.length;
$('ds-cam-nhan').innerHTML = loiK.map(c => `<blockquote><p>${e(c.loi)}</p><cite>${e(c.ten)}</cite></blockquote>`).join('');
const nguoi = D.doiNgu.length ? D.doiNgu : D.banNhap ? ['Trang điểm', 'Nhiếp ảnh', 'Chỉnh ảnh', 'Tư vấn'].map(vai => ({ ten: 'Tên chuyên viên', vai })) : [];
$('doi-ngu').hidden = !nguoi.length;
$('ds-nguoi').innerHTML = nguoi.map(x => `<article>${x.anh ? `<img src="${e(x.anh)}" alt="${e(x.ten)}" loading="lazy">` : `<svg viewBox="0 0 100 100" role="img" aria-label="Chờ ảnh"><path d="M0 0h100v100H0Z" fill="#e4d3bd"/><circle cx="50" cy="40" r="17" fill="#fffaf2"/><path d="M16 100q0-36 34-36t34 36Z" fill="#fffaf2"/></svg>`}<h3>${e(x.ten)}</h3><p>${e(x.vai)}</p></article>`).join('');

// ---------- Cẩm nang ----------
$('ds-bai').innerHTML = D.baiViet.map((b, i) => `<article><div class="khung">${hinh(b, b.hoi)}</div><div><small>${e(b.muc)}</small><h3>${e(b.hoi)}</h3><p>${e(b.dap)}</p></div></article>`).join('');

// ---------- Liên hệ ----------
const L = D.lienHe, cho = 'Chờ bổ sung', web = u => /^https?:\/\//i.test(u) ? u : '';
const zalo = so(L.zalo) ? `https://zalo.me/${so(L.zalo)}` : '', goi = so(L.dienThoai) ? `tel:${so(L.dienThoai)}` : '';
const banDo = web(L.banDo || '') || (L.diaChi ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(L.diaChi)}` : '');
const dong = ([t, v, u]) => v || D.banNhap ? `<dt>${t}</dt><dd>${v ? (u ? `<a href="${e(u)}">${e(v)}</a>` : e(v)) : cho}</dd>` : '';
$('chan').innerHTML = [
  ['Liên hệ', [['Địa chỉ', L.diaChi, banDo], ['Giờ mở cửa', L.gioMoCua]]],
  ['Hỗ trợ khách hàng', [['Điện thoại', L.dienThoai, goi], ['Zalo', L.zalo, zalo], ['Email', L.email, L.email && `mailto:${L.email}`]]],
  ['Fanpage và bản đồ', [['Facebook', web(L.facebook) && 'Hoàng Wedding', web(L.facebook)], ['Bản đồ', banDo && 'Mở Google Maps', banDo]]]
].map(([t, d]) => [t, d.map(dong).join('')]).filter(x => x[1]).map(([t, h]) => `<div><h3>${t}</h3><dl>${h}</dl></div>`).join('');
$('noi').innerHTML = [
  ['Facebook', web(L.facebook), '<path d="M12 3C6.900 3 3 6.700 3 11.300c0 2.600 1.200 4.900 3.200 6.400V21l3-1.600c.9.200 1.800.400 2.800.400 5.100 0 9-3.700 9-8.500S17.100 3 12 3Z"/><path d="m7.500 13.500 3-3.200 2.600 2 3.400-2"/>'],
  ['Zalo', zalo, '<text x="12" y="15.500" text-anchor="middle" font-size="9.500" font-weight="700" fill="currentColor" stroke="none">Zalo</text>'],
  ['Gọi điện', goi, '<path d="M6.500 3.500 9 4l1.200 4-2 1.600a13 13 0 0 0 6.200 6.200l1.600-2 4 1.200.5 2.500c0 1.700-1.300 3-3 3C10.500 20.500 3.500 13.500 3.500 6.500c0-1.700 1.300-3 3-3Z"/>']
].filter(r => r[1] || D.banNhap).map(([t, u, i]) => `<a href="${e(u || '#dat-lich')}" aria-label="${t}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg><span>${t}</span></a>`).join('');
if (zalo) { $('mo-zalo').href = zalo; $('mo-zalo').hidden = false; }

// ---------- Phiếu đặt lịch: soạn tin nhắn, không tự gửi ----------
$('phieu').addEventListener('submit', v => {
  v.preventDefault();
  const ten = $('f-ten').value.trim(), sdt = so($('f-sdt').value), saiTen = !ten, saiSo = !/^(0\d{9}|84\d{9})$/.test(sdt);
  $('f-ten').setAttribute('aria-invalid', saiTen); $('f-sdt').setAttribute('aria-invalid', saiSo);
  $('loi-phieu').hidden = !(saiTen || saiSo);
  if (saiTen || saiSo) { $('loi-phieu').textContent = saiTen ? 'Hai bạn cho xin tên để tiện xưng hô.' : 'Số điện thoại cần đủ 10 số, bắt đầu bằng 0.'; $(saiTen ? 'f-ten' : 'f-sdt').focus(); $('ket-qua').hidden = true; return; }
  const ngay = $('f-ngay').value.split('-').reverse().join('/');
  $('tin').textContent = [`Chào Hoàng Wedding, mình là ${ten}.`, `Số điện thoại: ${sdt}`, ngay && `Ngày cưới dự kiến: ${ngay}`, `Gói quan tâm: ${$('f-goi').value}`, $('f-ghi').value.trim() && `Ghi chú: ${$('f-ghi').value.trim()}`].filter(Boolean).join('\n');
  $('ket-qua').hidden = false;
});
$('chep').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('tin').textContent); $('chep').textContent = 'Đã chép'; }
  catch { getSelection().selectAllChildren($('tin')); $('chep').textContent = 'Hãy giữ và chép đoạn trên'; }
  setTimeout(() => $('chep').textContent = 'Chép tin nhắn', 2500);
});

// ---------- Menu, chế độ bản thô ----------
const mo = x => { $('menu').classList.toggle('mo', x); $('nut-menu').setAttribute('aria-expanded', x); };
$('nut-menu').addEventListener('click', () => mo(!$('menu').classList.contains('mo')));
$('menu').addEventListener('click', v => v.target.closest('a') && mo(false));
$('ban-nhap').hidden = !D.banNhap;
if (D.banNhap) document.head.insertAdjacentHTML('beforeend', '<meta name="robots" content="noindex">');
}
