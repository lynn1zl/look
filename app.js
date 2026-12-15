/* 외관표 니니닝! */
(() => {
'use strict';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- 아이콘 ---------- */
const BUNNY = '<ellipse cx="8.4" cy="7.2" rx="2.4" ry="5.6" transform="rotate(-12 8.4 7.2)"/><ellipse cx="15.6" cy="7.2" rx="2.4" ry="5.6" transform="rotate(12 15.6 7.2)"/><ellipse cx="12" cy="15.4" rx="7" ry="6.3"/>';
const BRAND = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${BUNNY}<circle cx="9.4" cy="14.8" r="1" fill="#3182f6"/><circle cx="14.6" cy="14.8" r="1" fill="#3182f6"/></svg>`;
const st = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  copy: st('<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 5.5V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h.5"/>'),
  download: st('<path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14"/>'),
  swap: st('<path d="M7 7h12m0 0-3.5-3.5M19 7l-3.5 3.5M17 17H5m0 0 3.5 3.5M5 17l3.5-3.5"/>'),
  palette: st('<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.9 1.8-1.8 0-1.2-1-1.6-1-2.7 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.4 17 3 12 3Z"/><circle cx="7.5" cy="11" r="1.1" fill="currentColor"/><circle cx="10" cy="7" r="1.1" fill="currentColor"/><circle cx="15" cy="7.2" r="1.1" fill="currentColor"/>'),
  sliders: st('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>'),
  more: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="18.5" cy="12" r="1.8"/></svg>',
  person: st('<circle cx="12" cy="5.5" r="2.5"/><path d="M8.5 21v-6.5L7 13.5V10a2.5 2.5 0 0 1 2.5-2.5h5A2.5 2.5 0 0 1 17 10v3.5l-1.5 1V21M12 15v6"/>'),
  face: st('<circle cx="12" cy="12" r="8.5"/><path d="M9 10v.5M15 10v.5M9 15c1.6 1.4 4.4 1.4 6 0"/>'),
  replace: st('<path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5"/>'),
  fit: st('<path d="M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3"/><rect x="8.5" y="8.5" width="7" height="7" rx="1.5"/>'),
  plus: st('<path d="M12 5v14M5 12h14"/>'),
  minus: st('<path d="M5 12h14"/>'),
  trash: st('<path d="M4.5 7h15M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4.5h6V7"/>'),
  dropper: st('<path d="m14.5 6.5 3 3M4 20l1-4 9-9 3 3-9 9-4 1Z"/><path d="m13 5 2-2a2.1 2.1 0 0 1 3 0l3 3a2.1 2.1 0 0 1 0 3l-2 2"/>'),
  heart: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.9 4 7.4 4c2 0 3.5 1.1 4.6 2.6C13.1 5.1 14.6 4 16.6 4c3.5 0 5.8 3.6 4.6 7.1-1.7 4.8-9.2 9.4-9.2 9.4Z"/></svg>',
};

/* ---------- 상태 ---------- */
const ACCENTS = ['#3182f6', '#03b26c', '#ff8a3d', '#f04452', '#a234c7', '#191f28'];
const PAIR_RATIOS = ['auto', '1/1', '4/5', '3/4', '2/3', '4/3', '16/9'];
const PAIR_TITLES = ['out', 'top', 'bottom'];
const blankImg = () => ({ src: '', x: 50, y: 50, z: 1, fit: 'cover' });
// 말풍선 위치(이미지 안 %, 말풍선 가운데 기준)
// tail: 꼬리 방향 (bl 왼쪽 아래 · br 오른쪽 아래 · tl 왼쪽 위 · tr 오른쪽 위) — 위치를 옮겨도 그대로
const TAILS = ['bl', 'br', 'tl', 'tr'];
const blankBubbles = () => ({ ab: { x: 30, y: 26, tail: 'bl' }, ba: { x: 70, y: 74, tail: 'br' } });
// 색: 단색(solid) · 직선(linear) · 원형(radial) · 투톤(split)
const col = (a, b = a, type = 'solid', angle = 135) => ({ type, a, b, angle });
const toCol = (v, fb) => {
  if (typeof v === 'string') return col(v);
  if (v && typeof v === 'object' && v.a) return { ...col(v.a), ...v };
  return fb;
};
const META_DEFAULT = ['성별', '나이', '키', '직업'];
const META_OLD = { gender: '성별', age: '나이', height: '키', job: '직업' }; // 예전 저장본의 칸
const META_MAX = 12;
const blankChar = (i) => ({
  tag: i ? 'B' : 'A',
  name: '',
  // 인적 사항: 항목 이름(k)과 값(v) 목록 — 고치고 지우고 더할 수 있음
  meta: META_DEFAULT.map(k => ({ k, v: '' })),
  hairLabel: '머리색', eyeLabel: '눈색', eye2Label: '오른쪽 눈',
  hair: col(i ? '#6E4B36' : '#D9AE3F'),
  eye: col(i ? '#4F9A62' : '#F2E15C'),
  eye2On: false, eye2: col(i ? '#7FB0E0' : '#C9A0DC'),
  features: '', outfit: '',
  sketches: [], // 특징 그리기 칸: { kind, label, doodle }
  ok: '', ng: '',
  body: blankImg(), face: blankImg(), face2: blankImg(),
});
const blankState = () => ({
  v: 3, mode: 2, theme: 'white', accent: '#3182f6', scale: 2, showRel: true, showPairImg: false, pairAr: 'auto', pairTitle: 'out', relStyle: 'arrow', bubbleShape: 'say', hl: 'yellow', font: 'Pretendard Variable',
  pair: { name: '', rel: '', ab: '', ba: '', source: '', img: blankImg(), bubbles: blankBubbles() },
  chars: [blankChar(0), blankChar(1)],
});
let S = blankState();
const ppop = document.getElementById('ppop'); // 페어 이미지 설정 팝업
let ppAnchor = null;

/* ---------- 글꼴: 고를 때 불러오고, 저장할 때는 고른 글꼴만 이미지에 넣음 ---------- */
const GF = (q) => `https://fonts.googleapis.com/css2?family=${q}&display=swap`;
const FONTS = [
  ['고딕', [
    ['Pretendard Variable', '프리텐다드', ''],
    ['Paperlogy', '페이퍼로지', 'https://cdn.jsdelivr.net/gh/fonts-archive/Paperlogy@d73efc3cd471a7faf198f39b1783b14da13dd7c4/subsets/Paperlogy-dynamic-subset.css'],
    ['SUIT Variable', 'SUIT', 'https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2.0.5/fonts/variable/woff2/SUIT-Variable.css'],
    ['Gowun Dodum', '고운돋움', GF('Gowun+Dodum')],
    ['Noto Sans KR', '본고딕', GF('Noto+Sans+KR:wght@400;500;600;700;800')],
    ['IBM Plex Sans KR', 'IBM Plex Sans KR', GF('IBM+Plex+Sans+KR:wght@400;500;600;700')],
    ['Nanum Gothic', '나눔고딕', GF('Nanum+Gothic:wght@400;700;800')],
  ]],
  ['명조', [
    ['Maru Buri', '마루부리', 'https://cdn.jsdelivr.net/gh/fonts-archive/MaruBuri@977eeff68d1d40bcef341f09c1f56cce1903bb8a/subsets/MaruBuri-dynamic-subset.css'],
    ['Gowun Batang', '고운바탕', GF('Gowun+Batang:wght@400;700')],
    ['Nanum Myeongjo', '나눔명조', GF('Nanum+Myeongjo:wght@400;700;800')],
    ['Noto Serif KR', '본명조', GF('Noto+Serif+KR:wght@400;500;600;700;800')],
    ['Hahmlet', '함렛', GF('Hahmlet:wght@400;500;600;700;800')],
  ]],
  ['개성', [
    ['Orbit', '오르빗', GF('Orbit')],
    ['Jua', '주아', GF('Jua')],
    ['Do Hyeon', '도현', GF('Do+Hyeon')],
    ['Dongle', '동글', GF('Dongle:wght@400;700')],
    ['Gaegu', '개구', GF('Gaegu:wght@400;700')],
    ['Hi Melody', '하이멜로디', GF('Hi+Melody')],
    ['Nanum Pen Script', '나눔손글씨 펜', GF('Nanum+Pen+Script')],
  ]],
];
const FONT_URL = {};
FONTS.forEach(([, l]) => l.forEach(([f, , u]) => { FONT_URL[f] = u; }));
const loadedFonts = new Set(['Pretendard Variable']);
function ensureFont(f) {
  if (!f || loadedFonts.has(f) || !FONT_URL[f]) return;
  loadedFonts.add(f);
  const l = document.createElement('link');
  l.rel = 'stylesheet'; l.crossOrigin = 'anonymous'; l.href = FONT_URL[f];
  l.onload = () => { fontCSS = null; document.fonts && document.fonts.ready.then(() => requestAnimationFrame(fitStage)); };
  document.head.appendChild(l);
}
const fontStack = (f) => `'${f}', 'Pretendard Variable', 'Pretendard', -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', sans-serif`;

/* ---------- 저장 (IndexedDB) ---------- */
const DB_NAME = 'oegwan-ninining', STORE = 'kv';
function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB_NAME, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function dbGet(k) {
  const db = await idb();
  return new Promise((res, rej) => {
    const q = db.transaction(STORE).objectStore(STORE).get(k);
    q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error);
  });
}
async function dbSet(k, v) {
  const db = await idb();
  return new Promise((res, rej) => {
    const t = db.transaction(STORE, 'readwrite');
    t.objectStore(STORE).put(v, k);
    t.oncomplete = () => res(); t.onerror = () => rej(t.error);
  });
}
let saveTimer = 0;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { dbSet('state', S).catch(() => {}); }, 350);
}
function normalize(d) {
  const b = blankState();
  if (!d || typeof d !== 'object') return b;
  const out = { ...b, ...d, pair: { ...b.pair, ...(d.pair || {}) } };
  out.pair.img = { ...blankImg(), ...((d.pair && d.pair.img) || {}) };
  const bb = blankBubbles(), sb = (d.pair && d.pair.bubbles) || {};
  out.pair.bubbles = Object.fromEntries(['ab', 'ba'].map(k => [k, {
    x: Number.isFinite(sb[k]?.x) ? Math.min(100, Math.max(0, sb[k].x)) : bb[k].x,
    y: Number.isFinite(sb[k]?.y) ? Math.min(100, Math.max(0, sb[k].y)) : bb[k].y,
    tail: TAILS.includes(sb[k]?.tail) ? sb[k].tail : bb[k].tail,
  }]));
  if (out.relStyle !== 'bubble') out.relStyle = 'arrow';
  if (out.bubbleShape !== 'think') out.bubbleShape = 'say';
  out.showPairImg = !!out.showPairImg;
  if (!PAIR_RATIOS.includes(out.pairAr)) out.pairAr = 'auto'; // 예전 pairRatio 는 무시하고 자동으로
  delete out.pairRatio;
  if (!PAIR_TITLES.includes(out.pairTitle)) out.pairTitle = 'out';
  const old = !(d.v >= 3); // 예전 저장본은 글자만 있으므로 HTML 로 바꿔 둠
  out.chars = [0, 1].map(i => {
    const c = (d.chars && d.chars[i]) || {};
    const o = { ...b.chars[i], ...c, body: { ...blankImg(), ...(c.body || {}) }, face: { ...blankImg(), ...(c.face || {}) }, face2: { ...blankImg(), ...(c.face2 || {}) } };
    ['hair', 'eye', 'eye2'].forEach(k => { o[k] = toCol(c[k], b.chars[i][k]); });
    o.sketches = Array.isArray(c.sketches) ? c.sketches.filter(s => s && SK[s.kind]).slice(0, SK_MAX).map(s => ({ kind: s.kind, label: String(s.label ?? SK[s.kind].label), doodle: String(s.doodle || ''), note: String(s.note || '') })) : [];
    delete o.doodle; delete o.avBg;
    o.meta = Array.isArray(c.meta)
      ? c.meta.filter(m => m && typeof m === 'object').slice(0, META_MAX).map(m => ({ k: String(m.k ?? ''), v: String(m.v ?? '') }))
      : Object.entries(META_OLD).map(([f, k]) => ({ k, v: String(c[f] ?? '') }));
    Object.keys(META_OLD).forEach(f => delete o[f]);
    RICH_C.forEach(k => { o[k] = String(o[k] ?? ''); if (old) o[k] = textToRich(o[k]); });
    return o;
  });
  RICH_P.forEach(k => { out.pair[k] = String(out.pair[k] ?? ''); if (old) out.pair[k] = textToRich(out.pair[k]); });
  out.v = 3;
  return out;
}

/* ---------- 외관표 만들기 ---------- */
const sheet = $('#sheet');

const SLOT_LABEL = { body: '전신 이미지', face: '두상', face2: '두상 2', img: '페어 이미지' };
const imgOf = (slot) => slot.dataset.c === 'p' ? S.pair.img : S.chars[+slot.dataset.c][slot.dataset.img];
function slotHTML(c, kind) {
  const isBody = kind === 'body', isPair = c === 'p';
  return `<div class="slot slot-${isPair ? 'pair' : isBody ? 'body' : 'face'}" data-c="${c}" data-img="${kind}" tabindex="0" role="button" aria-label="${SLOT_LABEL[kind]}">
    <img alt="" hidden>
    <div class="slot-empty">${isPair ? ICON.heart : isBody ? ICON.person : ICON.face}<span>${SLOT_LABEL[kind]}</span><small>끌어다 놓기 · 클릭<br>붙여넣기</small></div>
    ${isPair ? `<button type="button" class="pimg-set" data-tool="set" title="비율 · 페어명 위치 설정" aria-label="페어 이미지 설정">${ICON.sliders}</button>` : ''}
    <div class="slot-tools">
      <button type="button" data-tool="replace" title="이미지 바꾸기" aria-label="이미지 바꾸기">${ICON.replace}</button>
      <button type="button" data-tool="out" title="축소" aria-label="축소">${ICON.minus}</button>
      <button type="button" data-tool="in" title="확대" aria-label="확대">${ICON.plus}</button>
      <button type="button" data-tool="fit" title="맞춤 (전체 보기)" aria-label="맞춤">${ICON.fit}</button>
      <button type="button" data-tool="del" title="이미지 지우기" aria-label="이미지 지우기">${ICON.trash}</button>
    </div>
  </div>`;
}
const ce = (attrs, ph, cls = '', multi = false) =>
  `<div class="ce ${cls}" ${attrs} data-ph="${ph}" contenteditable="${attrs.includes('data-rich') ? 'true' : 'plaintext-only'}" spellcheck="false" ${multi ? 'data-multi' : ''}></div>`;

/* ---------- 글씨 꾸미기 (굵게 · 기울임 · 형광펜) ---------- */
// 꾸밀 수 있는 칸은 <b> <i> <mark> <br> 만 담은 HTML 로 저장
const RICH_C = ['features', 'outfit', 'ok', 'ng'], RICH_P = ['rel', 'ab', 'ba'];
const escHTML = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const textToRich = s => escHTML(s || '').replace(/\n/g, '<br>');
const FMT_TAGS = { B: 'b', STRONG: 'b', I: 'i', EM: 'i', MARK: 'mark' };
// 형광펜 색 (첫 번째가 기본)
const HL = ['yellow', 'pink', 'green', 'blue', 'purple', 'orange'];
const HL_NAME = { yellow: '노랑', pink: '분홍', green: '초록', blue: '하늘', purple: '보라', orange: '주황' };
const hlOf = m => (HL.includes(m.dataset?.hl) ? m.dataset.hl : 'yellow');
const BLOCK_END = /(<br>|<\/?[uo]l>|<\/?li>)$/;
function richOf(root, multi = true) {
  let out = '';
  const walk = (n, open) => {
    for (const k of n.childNodes) {
      if (k.nodeType === 3) {
        if (/^(UL|OL)$/.test(n.nodeName) && !k.data.trim()) continue;
        out += escHTML(k.data.replace(/\u00a0/g, ' ')).replace(/\n/g, multi ? '<br>' : ' ');
        continue;
      }
      if (k.nodeType !== 1) continue;
      const tag = k.tagName;
      if (tag === 'BR') { if (!multi) out += ' '; else if (!/<\/[uo]l>$/.test(out)) out += '<br>'; continue; }
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEMPLATE') continue;
      if (multi && (tag === 'UL' || tag === 'OL')) { // 목록
        const lt = tag.toLowerCase();
        out = out.replace(/<br>$/, '') + `<${lt}>`;
        walk(k, open);
        out += `</${lt}>`;
        continue;
      }
      if (multi && tag === 'LI' && /^(UL|OL)$/.test(n.nodeName)) {
        out += '<li>'; walk(k, open); out = out.replace(/(<br>)+$/, '') + '</li>';
        continue;
      }
      const block = /^(DIV|P|UL|OL|LI)$/.test(tag);
      if (block && out && !BLOCK_END.test(out)) out += multi ? '<br>' : ' ';
      let t = FMT_TAGS[tag];
      if (!t && tag === 'SPAN' && k.style) {
        if (/bold|[6-9]00/.test(k.style.fontWeight)) t = 'b';
        else if (k.style.fontStyle === 'italic') t = 'i';
      }
      if (t && !open.includes(t)) {
        const hl = t === 'mark' && hlOf(k) !== 'yellow' ? ` data-hl="${hlOf(k)}"` : '';
        out += `<${t}${hl}>`; walk(k, [...open, t]); out += `</${t}>`;
      } else walk(k, open);
    }
  };
  walk(root, []);
  for (let prev; prev !== out;) {
    prev = out;
    out = out.replace(/(<br>)+$/, '').replace(/<(b|i|mark)( data-hl="\w+")?><\/\1>/g, '')
      .replace(/<li>(<br>)*<\/li>/g, '').replace(/<(ul|ol)><\/\1>/g, '').replace(/<br>(<[uo]l>)/g, '$1');
  }
  return root.textContent.trim() ? out : '';
}
function cleanRich(html, multi = true) {
  const t = document.createElement('template');
  t.innerHTML = String(html || '');
  return richOf(t.content, multi);
}


const COLOR_PH = { hair: '머리색', eye: '눈색', eye2: '오른쪽 눈' };
// 눈색 두 칸: 켜면 왼쪽 눈 / 오른쪽 눈, 끄면 다시 눈색 (직접 고친 이름은 그대로)
function setEye2(c, on) {
  const ch = S.chars[c];
  ch.eye2On = on;
  if (on) {
    if (!ch.eyeLabel || ch.eyeLabel === '눈색') ch.eyeLabel = '왼쪽 눈';
    if (!ch.eye2Label || ch.eye2Label === '눈색 2') ch.eye2Label = '오른쪽 눈';
  } else if (ch.eyeLabel === '왼쪽 눈') ch.eyeLabel = '눈색';
  $$(`.ce[data-c="${c}"][data-f$="Label"]`, sheet).forEach(el => setText(el, fieldValue(el)));
  paintColors(); save();
}
function colorHTML(c, key) {
  return `<div class="color-row" data-c="${c}" data-color="${key}"${key === 'eye2' ? ' hidden' : ''}>
    <button type="button" class="swatch" data-swatch title="색 · 그라데이션 고르기" aria-label="${COLOR_PH[key]} 고르기"></button>
    <div class="color-txt">
      ${ce(`data-c="${c}" data-f="${key}Label"`, COLOR_PH[key], 'k')}
      <span class="hex" data-hex="${key}"></span>
    </div>
  </div>`;
}

function charHTML(c) {
  return `<section class="char${c ? ' mirror' : ''}" data-c="${c}">
    <header class="id">
      ${ce(`data-c="${c}" data-f="tag"`, c ? 'B' : 'A', 'avatar')}
      <div class="id-txt">
        ${ce(`data-c="${c}" data-f="name"`, '이름', 'name')}
        <div class="meta" data-meta="${c}"></div>
      </div>
    </header>
    <div class="pics">
      ${slotHTML(c, 'body')}
      <div class="faces">${slotHTML(c, 'face')}${slotHTML(c, 'face2')}</div>
    </div>
    <div class="block">
      <div class="block-title">컬러<button type="button" class="add-eye" data-add-eye title="눈색을 한 칸 더 넣어요 (오드아이)">+ 눈색 추가</button></div>
      <div class="colors">${colorHTML(c, 'hair')}${colorHTML(c, 'eye')}${colorHTML(c, 'eye2')}</div>
    </div>
    <div class="block okng">
      <div class="okng-row ok"><span class="okng-k">OK</span>${ce(`data-c="${c}" data-f="ok" data-rich`, '캐릭터로 가능한 것 한 줄', 'okng-v')}</div>
      <div class="okng-row ng"><span class="okng-k">NG</span>${ce(`data-c="${c}" data-f="ng" data-rich`, '캐릭터로 안 되는 것 한 줄', 'okng-v')}</div>
    </div>
    <div class="block feat">
      <div class="block-title">주요 특징<button type="button" class="add-eye" data-add-sketch title="손 · 귀 · 원 그림판을 넣고 직접 그려요">+ 특징 그리기</button></div>
      ${ce(`data-c="${c}" data-f="features" data-rich`, '예) 입술점 · 투톤 머리 · 피어싱 · 약지에 은반지', 'feat-text', true)}
      <div class="sketches" data-sketches="${c}"></div>
    </div>
    <div class="block outfit">
      <div class="block-title">의상</div>
      ${ce(`data-c="${c}" data-f="outfit" data-rich`, '예) 검은 후드 집업 · 은색 체인 목걸이 · 낡은 운동화', 'outfit-text', true)}
    </div>
  </section>`;
}

const ARROW = '<svg class="arrow" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path d="M2 7h186" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M184 1 198 7l-14 6z" fill="currentColor"/></svg>';
function buildSheet() {
  sheet.innerHTML = `
    ${charHTML(0)}
    <section class="center">
      <div class="pair-media">
      <div class="pair-top">
        <div class="eyebrow">PAIR</div>
        ${ce('data-p="name"', '페어명', 'pair-name', true)}
        ${ce('data-p="rel" data-rich', '#페어 특징 #마음껏', 'pair-tags', true)}
      </div>
      <div class="pair-frame">
        ${slotHTML('p', 'img')}
        <div class="bubbles">
          <div class="bubble" data-bubble="ab" title="테두리를 끌어서 옮겨요">${ce('data-p="ab" data-rich', '하고 싶은 말', 'bubble-text', true)}</div>
          <div class="bubble" data-bubble="ba" title="테두리를 끌어서 옮겨요">${ce('data-p="ba" data-rich', '하고 싶은 말', 'bubble-text', true)}</div>
        </div>
      </div>
      </div>
      <button type="button" class="add-pimg" data-add-pimg title="가운데에 두 사람 이미지를 넣어요">${ICON.plus}페어 이미지</button>
      <div class="rels">
        <div class="rel-line">
          <div class="rel-who" data-who="ab"></div>
          ${ce('data-p="ab" data-rich', '서로를 어떻게 생각하는지', 'rel-text', true)}
          ${ARROW}
        </div>
        <div class="rel-line back">
          <div class="rel-who" data-who="ba"></div>
          ${ce('data-p="ba" data-rich', '서로를 어떻게 생각하는지', 'rel-text', true)}
          ${ARROW}
        </div>
      </div>
    </section>
    ${charHTML(1)}
    <footer class="sheet-foot">${ce('data-p="source"', '@커미션 출처 (없으면 비워 두세요)', 'source')}</footer>`;
  // plaintext-only 를 지원하지 않는 브라우저
  const probe = document.createElement('div');
  probe.contentEditable = 'plaintext-only';
  if (probe.contentEditable !== 'plaintext-only') $$('.ce', sheet).forEach(el => el.contentEditable = 'true');
}
function paintWho() {
  const a = S.chars[0].name || 'A', b = S.chars[1].name || 'B';
  $('[data-who="ab"]', sheet).textContent = `${a} → ${b}`;
  $('[data-who="ba"]', sheet).textContent = `${b} → ${a}`;
}

/* ---------- 상태 → 화면 ---------- */
function setText(el, v) {
  if (document.activeElement === el) return;
  if (el.hasAttribute('data-rich')) el.innerHTML = cleanRich(v, el.hasAttribute('data-multi'));
  else el.textContent = v || '';
}
function fieldValue(el) {
  if (el.dataset.p) return S.pair[el.dataset.p];
  const c = S.chars[+el.dataset.c];
  if (el.dataset.sk !== undefined) return c.sketches[+el.dataset.sk]?.label;
  if (el.dataset.skNote !== undefined) return c.sketches[+el.dataset.skNote]?.note;
  if (el.dataset.hex) return c[el.dataset.hex];
  if (el.dataset.mk !== undefined) return c.meta[+el.dataset.mk]?.k;
  if (el.dataset.mv !== undefined) return c.meta[+el.dataset.mv]?.v;
  return c[el.dataset.f];
}
function paintImg(slot) {
  const im = imgOf(slot);
  const img = $('img', slot);
  slot.classList.toggle('has', !!im.src);
  slot.classList.toggle('fit-contain', im.fit === 'contain');
  $('[data-tool="fit"]', slot).setAttribute('aria-pressed', im.fit === 'contain');
  if (!im.src) { img.hidden = true; img.removeAttribute('src'); return; }
  if (img.getAttribute('src') !== im.src) img.src = im.src;
  img.hidden = false;
  img.style.objectPosition = `${im.x}% ${im.y}%`;
  img.style.transformOrigin = `${im.x}% ${im.y}%`;
  img.style.transform = im.z !== 1 ? `scale(${im.z})` : '';
}
function colorCSS(v) {
  if (!v) return '#ddd';
  if (v.type === 'linear') return `linear-gradient(${v.angle}deg, ${v.a}, ${v.b})`;
  if (v.type === 'radial') return `radial-gradient(circle at 35% 30%, ${v.a}, ${v.b})`;
  if (v.type === 'split') return `linear-gradient(${v.angle}deg, ${v.a} 50%, ${v.b} 50%)`;
  return v.a;
}
const colorText = v => v.type === 'solid' ? v.a : `${v.a} → ${v.b}`;
function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [n >> 16 & 255, n >> 8 & 255, n & 255].map(x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; });
  return .2126 * ch[0] + .7152 * ch[1] + .0722 * ch[2];
}
function paintColors() {
  $$('.color-row', sheet).forEach(row => {
    const c = S.chars[+row.dataset.c], key = row.dataset.color;
    $('.swatch', row).style.background = colorCSS(c[key]);
    $('.hex', row).textContent = colorText(c[key]);
    if (key === 'eye2') row.hidden = !c.eye2On;
  });
  $$('.char', sheet).forEach(el => {
    const ch = S.chars[+el.dataset.c];
    el.style.setProperty('--key', colorCSS(ch.hair));
    $('[data-add-eye]', el).hidden = ch.eye2On;
    $('.colors', el).classList.toggle('three', ch.eye2On);
  });
}
function paintMeta(c) {
  const box = $(`[data-meta="${c}"]`, sheet);
  const list = S.chars[c].meta;
  box.innerHTML = list.map((m, i) => `<div class="meta-item" data-i="${i}">`
    + ce(`data-c="${c}" data-mk="${i}"`, '항목', 'k')
    + ce(`data-c="${c}" data-mv="${i}"`, '—', 'v')
    + `<button type="button" class="meta-del" data-meta-del="${i}" title="이 항목 지우기" aria-label="이 항목 지우기">${ICON.minus}</button></div>`).join('')
    + (list.length < META_MAX ? `<button type="button" class="meta-add" data-meta-add title="항목 더하기" aria-label="항목 더하기">${ICON.plus}</button>` : '');
  if (probeCE !== 'plaintext-only') $$('.ce', box).forEach(el => { el.contentEditable = 'true'; });
  $$('.ce', box).forEach(el => setText(el, fieldValue(el)));
}
sheet.addEventListener('click', e => {
  const del = e.target.closest('[data-meta-del]'), add = e.target.closest('[data-meta-add]');
  if (!del && !add) return;
  const c = +(del || add).closest('[data-meta]').dataset.meta, list = S.chars[c].meta;
  if (del) { list.splice(+del.dataset.metaDel, 1); paintMeta(c); save(); return; }
  if (list.length >= META_MAX) return;
  list.push({ k: '', v: '' }); paintMeta(c); save();
  $(`[data-meta="${c}"] [data-mk="${list.length - 1}"]`, sheet).focus();
});
function paintAll() {
  [0, 1].forEach(paintMeta);
  $$('.ce', sheet).forEach(el => setText(el, fieldValue(el)));
  $$('.slot', sheet).forEach(paintImg);
  paintColors();
  paintSketches();
  paintWho();
  paintLook();
}
function paintLook() {
  sheet.className = `sheet theme-${S.theme} mode-${S.mode}${S.showRel ? '' : ' no-rel'}${S.showPairImg ? ` pair-img pt-${S.pairTitle}${S.pairAr === 'auto' ? ' ar-auto' : ''}${S.relStyle === 'bubble' && S.showRel ? ` rel-bubble bub-${S.bubbleShape}` : ''}` : ''}${compact ? ' compact' : ''}`;
  $('#btn-rel').setAttribute('aria-pressed', String(S.showRel));
  $('#btn-pimg').setAttribute('aria-pressed', String(S.showPairImg));
  sheet.style.setProperty('--pair-ar', S.pairAr);
  paintBubbles();
  if (!(S.mode === 2 && S.showPairImg)) closePpop();
  setSeg($('#ratio-seg'), 'ratio', S.pairAr);
  setSeg($('#ptitle-seg'), 'ptitle', S.pairTitle);
  sheet.style.setProperty('--s-accent', S.accent);
  if (!FONT_URL.hasOwnProperty(S.font)) S.font = 'Pretendard Variable';
  ensureFont(S.font);
  sheet.style.setProperty('--s-font', fontStack(S.font));
  $$('#font-list [data-font]').forEach(b => b.setAttribute('aria-pressed', b.dataset.font === S.font));
  setSeg($('#mode-seg'), 'mode', S.mode);
  setSeg($('#scale-seg'), 'scale', S.scale);
  $$('#theme-list button').forEach(b => b.setAttribute('aria-pressed', b.dataset.theme === S.theme));
  $$('#accent-list .accent-dot').forEach(b => b.setAttribute('aria-pressed', b.dataset.accent ? b.dataset.accent === S.accent : !ACCENTS.includes(S.accent)));
  const custom = $('#accent-list .custom');
  if (custom) custom.style.setProperty('--c', ACCENTS.includes(S.accent) ? 'transparent' : S.accent);
  $('#btn-swap').hidden = S.mode !== 2;
  $('#btn-rel').hidden = S.mode !== 2;
  $('#btn-pimg').hidden = S.mode !== 2;
  $('#menu-pimg').disabled = S.mode !== 2;
  $('#menu-pimg').textContent = S.showPairImg ? '페어 이미지 칸 빼기' : '페어 이미지 칸 넣기';
  $('#menu-swap').disabled = S.mode !== 2;
  requestAnimationFrame(fitStage);
}
function paintBubbles() {
  $$('.bubble', sheet).forEach(el => {
    const p = S.pair.bubbles[el.dataset.bubble];
    // 위치는 % 로, 말풍선 크기는 변수로 넘겨서 CSS clamp 로 이미지 안에 붙잡아 둠 (크기가 바뀌어도 그대로)
    el.style.setProperty('--x', p.x + '%'); el.style.setProperty('--y', p.y + '%');
    el.style.setProperty('--bw', el.offsetWidth + 'px'); el.style.setProperty('--bh', el.offsetHeight + 'px');
    el.classList.toggle('tail-r', p.tail[1] === 'r');
    el.classList.toggle('tail-up', p.tail[0] === 't');
  });
}
function setSeg(seg, key, val) {
  const btns = $$('button', seg);
  btns.forEach(b => b.setAttribute('aria-checked', String(b.dataset[key]) === String(val)));
  const on = btns.find(b => String(b.dataset[key]) === String(val));
  const thumb = $('.seg-thumb', seg);
  if (on && on.offsetWidth) {
    thumb.style.width = on.offsetWidth + 'px';
    thumb.style.transform = `translateX(${on.offsetLeft - 3}px)`;
  }
}

/* ---------- 글자 입력 ---------- */
sheet.addEventListener('input', e => {
  const el = e.target.closest('.ce');
  if (!el) return;
  if (el.hasAttribute('data-rich')) { if (e.inputType === 'insertText' && e.data === ' ') autoList(el); commitRich(el); return; }
  let v = el.innerText.replace(/ /g, ' ');
  if (!el.hasAttribute('data-multi')) v = v.replace(/\n/g, ' ');
  if (!v.trim()) { v = ''; if (el.innerHTML) el.innerHTML = ''; }
  else v = v.replace(/\n$/, '');
  if (el.dataset.p) S.pair[el.dataset.p] = v;
  else if (el.dataset.hex) return; // 컬러코드는 입력을 마칠 때 반영
  else if (el.dataset.sk !== undefined) { const s = S.chars[+el.dataset.c].sketches[+el.dataset.sk]; if (s) s.label = v; }
  else if (el.dataset.mk !== undefined) { const m = S.chars[+el.dataset.c].meta[+el.dataset.mk]; if (m) m.k = v; }
  else if (el.dataset.mv !== undefined) { const m = S.chars[+el.dataset.c].meta[+el.dataset.mv]; if (m) m.v = v; }
  else S.chars[+el.dataset.c][el.dataset.f] = v;
  if (el.dataset.f === 'name') paintWho();
  if (el.closest('.bubble')) paintBubbles();
  save();
});
sheet.addEventListener('keydown', e => {
  const el = e.target.closest('.ce');
  if (!el) return;
  if (e.key === 'Enter' && !e.isComposing && (!el.hasAttribute('data-multi') || e.metaKey || e.ctrlKey)) {
    e.preventDefault(); el.blur();
  }
  if (e.key === 'Escape') el.blur();
  if (el.hasAttribute('data-rich') && !e.isComposing) {
    if (e.key === 'Enter') { // 줄바꿈은 <br> 로 통일 (목록 안에서는 다음 항목)
      const at = getSelection().anchorNode;
      if (el.hasAttribute('data-multi') && at && (at.nodeType === 1 ? at : at.parentElement).closest('li')) return;
      e.preventDefault();
      if (!document.execCommand('insertLineBreak')) document.execCommand('insertHTML', false, '<br>');
      return;
    }
    const k = e.key.toLowerCase(), mod = e.metaKey || e.ctrlKey;
    if (e.key === 'Tab' && el.hasAttribute('data-multi')) { // 목록 들여쓰기
      const at = getSelection().anchorNode;
      if (at && (at.nodeType === 1 ? at : at.parentElement).closest('li')) {
        e.preventDefault(); document.execCommand(e.shiftKey ? 'outdent' : 'indent'); return;
      }
    }
    const f = mod && !e.altKey ? (!e.shiftKey && k === 'b' ? 'b' : !e.shiftKey && k === 'i' ? 'i' : e.shiftKey && k === 'h' ? 'mark' : e.shiftKey && (k === '8' || k === '*') ? 'ul' : e.shiftKey && (k === '7' || k === '&') ? 'ol' : !e.shiftKey && k === 'u' ? 'u' : null) : null;
    if (f) { e.preventDefault(); if (f !== 'u') applyFmt(f); } // 밑줄은 지원하지 않음
  }
});
sheet.addEventListener('paste', e => {
  const el = e.target.closest('.ce');
  if (!el) return;
  const hasImg = [...(e.clipboardData?.items || [])].some(i => i.type.startsWith('image/'));
  if (hasImg) return; // 이미지 붙여넣기는 아래에서 처리
  if (el.contentEditable === 'true') {
    e.preventDefault();
    document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
  }
});
sheet.addEventListener('focusout', e => {
  const el = e.target.closest('.ce');
  if (!el) return;
  if (el.dataset.hex) {
    const c = +el.dataset.c, key = el.dataset.hex;
    const hex = parseColor(el.innerText);
    if (hex) { S.chars[c][key] = hex; paintColors(); save(); }
    else if (el.innerText.trim()) toast('컬러코드는 #RRGGBB 형식으로 입력해 주세요');
    el.textContent = S.chars[c][key];
    return;
  }
  if (!el.textContent.trim()) el.innerHTML = '';
  if (el.hasAttribute('data-rich')) el.innerHTML = fieldValue(el) || '';
});

function commitRich(el) {
  if (el.closest('.bubble')) requestAnimationFrame(paintBubbles);
  const v = richOf(el, el.hasAttribute('data-multi'));
  if (!el.textContent.trim() && el.innerHTML && !el.querySelector('li')) el.innerHTML = '';
  if (el.dataset.p) S.pair[el.dataset.p] = v;
  else if (el.dataset.skNote !== undefined) { const s = S.chars[+el.dataset.c].sketches[+el.dataset.skNote]; if (s) s.note = v; }
  else S.chars[+el.dataset.c][el.dataset.f] = v;
  save();
}

// 선택한 글자 범위
function richSel() {
  const s = getSelection();
  if (!s.rangeCount || s.isCollapsed) return null;
  const r = s.getRangeAt(0);
  const n = r.commonAncestorContainer;
  const el = (n.nodeType === 1 ? n : n.parentElement)?.closest('.ce[data-rich]');
  if (!el || !sheet.contains(el)) return null;
  return { el, r };
}
function selTexts(el, r) {
  const out = [];
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let t; (t = w.nextNode());) {
    if (!t.data.length || !r.intersectsNode(t)) continue;
    if (t === r.endContainer && r.endOffset === 0) continue;
    if (t === r.startContainer && r.startOffset >= t.data.length) continue;
    out.push(t);
  }
  return out;
}
const inTag = (t, tag, el) => { for (let n = t.parentNode; n && n !== el; n = n.parentNode) if (n.nodeType === 1 && FMT_TAGS[n.tagName] === tag) return n; return null; };
function textOffset(el, node, off) { // el 안에서 몇 번째 글자인지
  const r = document.createRange(); r.selectNodeContents(el); r.setEnd(node, off);
  return r.toString().length;
}
function pointAt(el, pos) {
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let last = null;
  for (let t; (t = w.nextNode());) { if (pos <= t.data.length) return [t, pos]; pos -= t.data.length; last = t; }
  return last ? [last, last.data.length] : [el, el.childNodes.length];
}
function fmtState() {
  const x = richSel();
  if (!x) return null;
  const ts = selTexts(x.el, x.r).filter(t => t.data.trim());
  const st = {};
  ['b', 'i', 'mark'].forEach(f => { st[f] = ts.length > 0 && ts.every(t => inTag(t, f, x.el)); });
  const n = x.r.commonAncestorContainer, li = (n.nodeType === 1 ? n : n.parentElement).closest('li');
  const list = li && x.el.contains(li) ? li.parentElement.tagName.toLowerCase() : '';
  st.ul = list === 'ul'; st.ol = list === 'ol';
  st.multi = x.el.hasAttribute('data-multi');
  return st;
}
function liftOut(t, anc) { // t 를 조상 태그 anc 밖으로 꺼냄 (앞뒤는 그대로 anc 로 감쌈)
  const doc = t.ownerDocument;
  const before = doc.createRange(); before.setStart(anc, 0); before.setEndBefore(t);
  const fb = before.extractContents();
  if (fb.textContent) { const c = anc.cloneNode(false); c.appendChild(fb); anc.before(c); }
  const after = doc.createRange(); after.setStartAfter(t); after.setEnd(anc, anc.childNodes.length);
  const fa = after.extractContents();
  if (fa.textContent) { const c = anc.cloneNode(false); c.appendChild(fa); anc.after(c); }
  anc.replaceWith(...anc.childNodes);
}
function tidy(el) {
  let changed = true;
  while (changed) {
    changed = false;
    for (const n of [...el.querySelectorAll('*')]) {
      if (n.tagName === 'BR') continue;
      if (!n.textContent && !n.querySelector('br')) { n.remove(); changed = true; continue; }
      const nx = n.nextSibling;
      if (nx && nx.nodeType === 1 && nx.tagName === n.tagName && FMT_TAGS[n.tagName] && (n.tagName !== 'MARK' || hlOf(n) === hlOf(nx))) { n.append(...nx.childNodes); nx.remove(); changed = true; }
      if (FMT_TAGS[n.tagName] && n.parentNode && inTag(n, FMT_TAGS[n.tagName], el)) { n.replaceWith(...n.childNodes); changed = true; }
    }
  }
  el.normalize();
}
function applyFmt(f, color) {
  if (f === 'ul' || f === 'ol') return toggleList(f);
  const x = richSel();
  if (!x) return;
  const { el, r } = x;
  const hl = color || (HL.includes(S.hl) ? S.hl : 'yellow');
  const isTag = (t, tag) => { const m = inTag(t, tag, el); return m && (tag !== 'mark' || hlOf(m) === hl) ? m : null; };
  const a = textOffset(el, r.startContainer, r.startOffset), z = textOffset(el, r.endContainer, r.endOffset);
  // 선택 경계에서 글자 노드를 나눔
  if (r.endContainer.nodeType === 3 && r.endOffset > 0 && r.endOffset < r.endContainer.data.length) r.endContainer.splitText(r.endOffset);
  if (r.startContainer.nodeType === 3 && r.startOffset > 0 && r.startOffset < r.startContainer.data.length) {
    const tail = r.startContainer.splitText(r.startOffset);
    if (r.endContainer === r.startContainer) r.setEnd(tail, tail.data.length);
    r.setStart(tail, 0);
  }
  const ts = selTexts(el, r);
  const tags = f === 'clear' ? ['b', 'i', 'mark'] : [f];
  const on = f !== 'clear' && !ts.filter(t => t.data.trim()).every(t => isTag(t, f));
  for (const tag of tags) for (const t of ts) {
    if (on) {
      if (isTag(t, tag)) continue;
      for (let anc; (anc = inTag(t, tag, el));) liftOut(t, anc); // 다른 색 형광펜은 바꿔 칠함
      const w = document.createElement(tag);
      if (tag === 'mark' && hl !== 'yellow') w.dataset.hl = hl;
      t.before(w); w.appendChild(t);
    } else for (let anc; (anc = inTag(t, tag, el));) liftOut(t, anc);
  }
  tidy(el);
  const [sn, so] = pointAt(el, a), [en, eo] = pointAt(el, z);
  const s = getSelection(), nr = document.createRange();
  nr.setStart(sn, so); nr.setEnd(en, eo);
  s.removeAllRanges(); s.addRange(nr);
  commitRich(el);
  paintFmtbar();
}

// 목록 (• / 1.)
function toggleList(kind) {
  const s = getSelection();
  if (!s.rangeCount) return;
  const n = s.getRangeAt(0).commonAncestorContainer;
  const el = (n.nodeType === 1 ? n : n.parentElement)?.closest('.ce[data-rich][data-multi]');
  if (!el) return;
  document.execCommand(kind === 'ul' ? 'insertUnorderedList' : 'insertOrderedList');
  $$('ul ul, ol ol, ul ol, ol ul', el).forEach(x => { if (x.parentElement.tagName !== 'LI') x.parentElement.closest('li')?.append(x); }); // 들여쓴 목록은 항목 안으로
  commitRich(el);
  paintFmtbar();
}
// 줄 맨 앞에 "- " · "* " · "• " 를 치면 글머리 목록, "1. " 은 번호 목록
function autoList(el) {
  if (!el.hasAttribute('data-multi')) return;
  const s = getSelection();
  if (!s.isCollapsed) return;
  const t = s.anchorNode, o = s.anchorOffset;
  if (!t || t.nodeType !== 3) return;
  const m = t.data.slice(0, o).match(/^([-*•]|1[.)])[ \u00a0]$/);
  if (!m) return;
  const p = t.parentElement;
  if (p !== el && p.tagName !== 'DIV') return; // 굵게 등 안쪽이거나 이미 목록이면 그대로
  if (t.previousSibling && t.previousSibling.nodeName !== 'BR') return;
  const pre = m[0].length;
  // 먼저 목록으로 만들고 앞의 기호를 지움 (빈 칸에서도 되도록)
  document.execCommand(m[1].startsWith('1') ? 'insertOrderedList' : 'insertUnorderedList');
  const s2 = getSelection(), n2 = s2.anchorNode;
  const li = n2 && (n2.nodeType === 1 ? n2 : n2.parentElement).closest('li');
  if (!li) return;
  const w = document.createTreeWalker(li, NodeFilter.SHOW_TEXT);
  const tt = w.nextNode();
  if (!tt || !/^([-*•]|1[.)])[ \u00a0]/.test(tt.data)) return;
  const r = document.createRange(); r.setStart(tt, 0); r.setEnd(tt, pre);
  s2.removeAllRanges(); s2.addRange(r);
  document.execCommand('delete');
}

// 글자를 고르면 뜨는 꾸미기 바
const fmtbar = $('#fmtbar');
const fmtPal = $('#fmt-pal');
fmtPal.innerHTML = HL.map(k => `<button type="button" class="fmt-dot" data-hl="${k}" title="${HL_NAME[k]}" aria-label="형광펜 ${HL_NAME[k]}" aria-pressed="false"></button>`).join('');
function paintHl() {
  const cur = HL.includes(S.hl) ? S.hl : 'yellow';
  fmtbar.dataset.hl = cur;
  $$('.fmt-dot', fmtPal).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.hl === cur)));
}
const coarse = matchMedia('(pointer: coarse)');
function paintFmtbar() {
  const st = fmtState();
  if (!st || rendering) { fmtbar.hidden = true; return; }
  $$('[data-fmt]', fmtbar).forEach(b => { if (b.dataset.fmt in st) b.setAttribute('aria-pressed', String(st[b.dataset.fmt])); });
  fmtbar.classList.toggle('single', !st.multi);
  paintHl();
  const wasHidden = fmtbar.hidden;
  fmtbar.hidden = false;
  if (wasHidden) setPal(false);
  const rects = [...getSelection().getRangeAt(0).getClientRects()].filter(q => q.width || q.height);
  if (!rects.length) { fmtbar.hidden = true; return; }
  const top = Math.min(...rects.map(q => q.top)), bottom = Math.max(...rects.map(q => q.bottom));
  const left = Math.min(...rects.map(q => q.left)), right = Math.max(...rects.map(q => q.right));
  const bw = fmtbar.offsetWidth, bh = fmtbar.offsetHeight, vw = innerWidth, gap = 10;
  const appbar = $('.appbar')?.getBoundingClientRect().bottom || 0;
  // 터치에서는 시스템 메뉴가 위에 뜨므로 아래쪽에 둠
  let y = coarse.matches ? bottom + gap + 14 : top - bh - gap;
  if (!coarse.matches && y < appbar + 6) y = bottom + gap;
  if (y + bh > innerHeight - 6) y = top - bh - gap;
  const x = Math.max(8, Math.min(vw - bw - 8, (left + right) / 2 - bw / 2));
  fmtbar.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
}
let fmtRaf = 0;
document.addEventListener('selectionchange', () => { cancelAnimationFrame(fmtRaf); fmtRaf = requestAnimationFrame(paintFmtbar); });
fmtbar.addEventListener('pointerdown', e => e.preventDefault()); // 선택을 유지
fmtbar.addEventListener('mousedown', e => e.preventDefault());
function setPal(open) {
  fmtPal.hidden = !open;
  $('[data-fmt-pal]', fmtbar).setAttribute('aria-expanded', String(open));
}
fmtbar.addEventListener('click', e => {
  const dot = e.target.closest('.fmt-dot');
  if (dot) { S.hl = dot.dataset.hl; save(); applyFmt('mark', S.hl); setPal(false); return; }
  if (e.target.closest('[data-fmt-pal]')) { setPal(fmtPal.hidden); paintFmtbar(); return; }
  const b = e.target.closest('[data-fmt]'); if (b) applyFmt(b.dataset.fmt);
});
addEventListener('scroll', () => { if (!fmtbar.hidden) paintFmtbar(); }, true);
addEventListener('resize', () => { if (!fmtbar.hidden) paintFmtbar(); });
// 처음 한 번만 알려 줌
sheet.addEventListener('focusin', e => {
  if (!e.target.closest?.('.ce[data-rich]')) return;
  try { if (localStorage.getItem('fmt-hint2')) return; localStorage.setItem('fmt-hint2', '1'); } catch { return; }
  toast('글자를 고르면 꾸미기 바가 떠요 · 줄 앞에 - 를 치면 목록');
});

function parseColor(str) {
  let s = String(str || '').trim();
  if (!s) return null;
  if (/^#?[0-9a-f]{3}$/i.test(s)) { s = s.replace('#', ''); return ('#' + s.split('').map(ch => ch + ch).join('')).toUpperCase(); }
  if (/^#?[0-9a-f]{6}$/i.test(s)) return ('#' + s.replace('#', '')).toUpperCase();
  // rgb(…), 색 이름 등
  const probe = document.createElement('span');
  probe.style.color = s;
  if (!probe.style.color) return null;
  document.body.appendChild(probe);
  const m = getComputedStyle(probe).color.match(/\d+(\.\d+)?/g);
  probe.remove();
  if (!m) return null;
  return '#' + m.slice(0, 3).map(n => Math.round(+n).toString(16).padStart(2, '0')).join('').toUpperCase();
}

/* ---------- 색 고르기 (단색 · 그라데이션) ---------- */
const colorInput = $('#color-input'); // 포인트 색 직접 고르기용
let colorTarget = null;
colorInput.addEventListener('input', () => {
  if (colorTarget?.accent) { S.accent = colorInput.value.toUpperCase(); paintLook(); save(); }
});

const cpop = $('#cpop');
let cp = null; // { c, key, anchor }
const cpVal = () => S.chars[cp.c][cp.key];
function mixHex(hex, to, k) {
  const a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16);
  const m = (sh) => Math.round(((a >> sh) & 255) * (1 - k) + ((b >> sh) & 255) * k);
  return '#' + [16, 8, 0].map(sh => m(sh).toString(16).padStart(2, '0')).join('').toUpperCase();
}
function renderCpop() {
  const v = cpVal(), ch = S.chars[cp.c];
  $('#cp-preview').style.background = colorCSS(v);
  $('#cp-title').textContent = ch[cp.key + 'Label'] || COLOR_PH[cp.key];
  setSeg($('#cp-type'), 'type', v.type);
  ['a', 'b'].forEach(s => {
    const row = $(`.cp-stop[data-stop="${s}"]`, cpop);
    $('input[type=color]', row).value = v[s].toLowerCase();
    $('.cp-chip', row).style.background = v[s];
    const hx = $('.cp-hex', row);
    if (document.activeElement !== hx) hx.value = v[s];
  });
  const grad = v.type !== 'solid';
  $('.cp-stop[data-stop="b"]', cpop).hidden = !grad;
  $('#cp-flip').hidden = !grad;
  $('#cp-angle-row').hidden = !(v.type === 'linear' || v.type === 'split');
  $('#cp-angle').value = v.angle;
  $('#cp-angle-val').textContent = v.angle + '°';
  $('.cp-stop[data-stop="a"] .cp-lab', cpop).textContent = grad ? '첫 번째 색' : '색';
  $('#cp-eye2-row').hidden = cp.key !== 'eye';
  $('#cp-eye2').checked = ch.eye2On;
  $('#cp-del-eye2').hidden = cp.key !== 'eye2';
}
function placeCpop() {
  const r = cp.anchor.getBoundingClientRect();
  const w = cpop.offsetWidth, h = cpop.offsetHeight;
  let left = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), innerWidth - w - 12);
  let top = r.bottom + 10;
  if (top + h > innerHeight - 12) top = Math.max(12, r.top - h - 10);
  cpop.style.left = left + 'px'; cpop.style.top = top + 'px';
}
function openCpop(c, key, anchor) {
  cp = { c, key, anchor };
  cpop.hidden = false;
  renderCpop();
  placeCpop();
}
function closeCpop() { cpop.hidden = true; cp = null; }
function applyCp() { paintColors(); renderCpop(); placeCpop(); save(); }

sheet.addEventListener('click', e => {
  const sw = e.target.closest('[data-swatch]');
  if (sw) {
    const row = sw.closest('.color-row');
    if (cp && cp.anchor === sw) { closeCpop(); return; }
    openCpop(+row.dataset.c, row.dataset.color, sw);
    return;
  }
  const add = e.target.closest('[data-add-eye]');
  if (add) {
    const c = +add.closest('.char').dataset.c;
    setEye2(c, true);
    openCpop(c, 'eye2', $(`.color-row[data-c="${c}"][data-color="eye2"] .swatch`, sheet));
  }
});
$('#cp-type').addEventListener('click', e => {
  const btn = e.target.closest('[data-type]'); if (!btn || !cp) return;
  const v = cpVal();
  if (v.type === 'solid' && btn.dataset.type !== 'solid' && v.b === v.a) v.b = mixHex(v.a, luminance(v.a) > .5 ? '#000000' : '#FFFFFF', .45);
  v.type = btn.dataset.type;
  applyCp();
});
$$('.cp-stop', cpop).forEach(row => {
  const s = row.dataset.stop;
  $('input[type=color]', row).addEventListener('input', e => { if (!cp) return; cpVal()[s] = e.target.value.toUpperCase(); applyCp(); });
  const hx = $('.cp-hex', row);
  const commit = () => {
    if (!cp) return;
    const hex = parseColor(hx.value);
    if (hex) { cpVal()[s] = hex; applyCp(); } else { toast('컬러코드는 #RRGGBB 형식으로 입력해 주세요'); hx.value = cpVal()[s]; }
  };
  hx.addEventListener('change', commit);
  hx.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); commit(); hx.blur(); } });
  const dp = $('.cp-drop', row);
  if ('EyeDropper' in window) {
    dp.hidden = false;
    dp.addEventListener('click', async () => {
      try {
        const { sRGBHex } = await new window.EyeDropper().open();
        const hex = parseColor(sRGBHex);
        if (hex && cp) { cpVal()[s] = hex; applyCp(); }
      } catch { /* 취소 */ }
    });
  }
});
$('#cp-angle').addEventListener('input', e => { if (!cp) return; cpVal().angle = +e.target.value; applyCp(); });
$('#cp-flip').addEventListener('click', () => { if (!cp) return; const v = cpVal(); [v.a, v.b] = [v.b, v.a]; applyCp(); });
$('#cp-eye2').addEventListener('change', e => {
  if (!cp) return;
  setEye2(cp.c, e.target.checked); renderCpop(); placeCpop();
});
$('#cp-del-eye2').addEventListener('click', () => {
  if (!cp) return;
  setEye2(cp.c, false); closeCpop();
});
document.addEventListener('pointerdown', e => {
  if (cp && !cpop.contains(e.target) && !e.target.closest('[data-swatch]')) closeCpop();
});
window.addEventListener('resize', () => { if (cp) placeCpop(); });
$('#stage').addEventListener('scroll', () => { if (cp) placeCpop(); }, { passive: true });

/* ---------- 특징 직접 그리기 ---------- */
// 그림판 밑그림 (viewBox 0 0 100 100). 손은 손등 쪽, 왼손은 엄지가 오른쪽.
const HAND = '<rect x="28.5" y="28" width="9" height="30" rx="4.5"/><rect x="38.5" y="18" width="9.5" height="38" rx="4.75"/><rect x="49" y="14" width="9.5" height="42" rx="4.75"/><rect x="59.5" y="20" width="9" height="36" rx="4.5"/><rect x="-1" y="-5" width="27" height="10" rx="5" transform="translate(63 77) rotate(-52)"/><rect x="34" y="78" width="28" height="24" rx="4"/><rect x="27" y="46" width="42" height="40" rx="13"/>';
// 귀: 귀를 크게, 옆머리 · 턱선 · 목만 살짝 보이게 해서 방향을 알 수 있게.
// 왼쪽 귀는 캐릭터의 왼쪽 옆모습이라 얼굴(턱)이 화면 왼쪽으로 이어짐.
// 귀 안쪽 구조(귓바퀴 테 · 대이륜 · 이주 · 대이주)는 연하고 가는 선(.dt)으로 넣어서
// 직접 그린 피어싱 · 점과 헷갈리지 않게 함.
const EAR = '<path d="M-5-5H88c7 30 6 58-5 76-4 8-6 17-6 34H44c0-8-4-14-14-15-12-1-24 2-35 5Z"/>'
  + '<path d="M50 26C55 13 72 9 81 17c8 7 7 22 2 33-4 8-7 13-10 21-3 8-11 13-17 8-3-3-2-8-3-12-1-6-5-10-4-17 1-8 0-16 1-24Z"/>'
  + '<path class="dt" d="M54 27c4-9 16-12 23-6 6 5 5 15 1 24-3 6-6 11-8 16"/>' // 귓바퀴 테(헬릭스) 안쪽 접힌 선
  + '<path class="dt" d="M68 63c4-7 6-16 3-26"/>' // 대이륜
  + '<path class="dt" d="M71 37c-3-5-8-8-13-8"/>' // 대이륜 위쪽 가지
  + '<path class="dt" d="M70 41c-4-1-9 0-12 3"/>' // 대이륜 아래쪽 가지
  + '<path class="dt" d="M54 38c3-2 7 0 8 4"/>' // 귓바퀴 뿌리
  + '<path class="dt" d="M52 51c3-1 6 2 5 6-1 2-3 3-4 2"/>' // 이주
  + '<path class="dt" d="M63 64c3-2 5 0 5 3"/>'; // 대이주
const mirror = (inner) => `<g transform="translate(100 0) scale(-1 1)">${inner}</g>`;
const SK = {
  circle: { label: '원', svg: '<circle cx="50" cy="50" r="38"/>' },
  lhand: { label: '왼손', svg: HAND },
  rhand: { label: '오른손', svg: mirror(HAND) },
  lear: { label: '왼쪽 귀', svg: EAR },
  rear: { label: '오른쪽 귀', svg: mirror(EAR) },
  blank: { label: '빈 칸', svg: '' },
};
const SK_MAX = 4;
const tplSVG = (kind) => `<svg class="tpl" viewBox="0 0 100 100" aria-hidden="true">${SK[kind].svg}</svg>`;

function paintSketches() {
  $$('[data-sketches]', sheet).forEach(box => {
    const c = +box.dataset.sketches, list = S.chars[c].sketches;
    box.innerHTML = list.map((s, i) => `<div class="sk">
      <button type="button" class="sk-pad" data-sk-open="${i}" aria-label="${s.label || SK[s.kind].label} 그리기">${tplSVG(s.kind)}${s.doodle ? `<img alt="" src="${s.doodle}">` : ''}</button>
      ${ce(`data-c="${c}" data-sk="${i}"`, SK[s.kind].label, 'sk-cap')}
      ${ce(`data-c="${c}" data-sk-note="${i}" data-rich`, '설명 (선택)', 'sk-note', true)}
      <button type="button" class="sk-del" data-sk-del="${i}" title="이 그림 칸 지우기" aria-label="그림 칸 지우기">${ICON.minus}</button>
    </div>`).join('');
    $$('.sk-cap', box).forEach(el => { el.textContent = list[+el.dataset.sk].label; });
    $$('.sk-note', box).forEach(el => { el.innerHTML = cleanRich(list[+el.dataset.skNote].note); });
    if (probeCE !== 'plaintext-only') $$('.ce', box).forEach(el => { el.contentEditable = 'true'; });
    const add = $('[data-add-sketch]', box.closest('.char'));
    add.hidden = list.length >= SK_MAX;
  });
}
const probeCE = (() => { const d = document.createElement('div'); d.contentEditable = 'plaintext-only'; return d.contentEditable === 'plaintext-only' ? 'plaintext-only' : 'true'; })();

// 그림판 고르기 메뉴
const skMenu = $('#skmenu');
let skFor = null;
$('#skmenu-grid').innerHTML = Object.entries(SK).map(([k, v]) => `<button type="button" data-sk-kind="${k}">${tplSVG(k)}<span>${v.label}</span></button>`).join('');
function openSkMenu(c, anchor) {
  skFor = c;
  skMenu.hidden = false;
  const r = anchor.getBoundingClientRect(), w = skMenu.offsetWidth, h = skMenu.offsetHeight;
  skMenu.style.left = Math.min(Math.max(12, r.right - w), innerWidth - w - 12) + 'px';
  let top = r.bottom + 8;
  if (top + h > innerHeight - 12) top = Math.max(12, r.top - h - 8);
  skMenu.style.top = top + 'px';
}
function closeSkMenu() { skMenu.hidden = true; skFor = null; }
skMenu.addEventListener('click', e => {
  const b = e.target.closest('[data-sk-kind]'); if (!b || skFor === null) return;
  const c = skFor, kind = b.dataset.skKind;
  const list = S.chars[c].sketches;
  if (list.length >= SK_MAX) return;
  list.push({ kind, label: SK[kind].label, doodle: '' });
  closeSkMenu(); paintSketches(); save();
  openDraw(c, list.length - 1);
});
document.addEventListener('pointerdown', e => {
  if (!skMenu.hidden && !skMenu.contains(e.target) && !e.target.closest('[data-add-sketch]')) closeSkMenu();
});

sheet.addEventListener('click', e => {
  const add = e.target.closest('[data-add-sketch]');
  if (add) { const c = +add.closest('.char').dataset.c; if (skFor === c) closeSkMenu(); else openSkMenu(c, add); return; }
  const op = e.target.closest('[data-sk-open]');
  if (op) { openDraw(+op.closest('[data-sketches]').dataset.sketches, +op.dataset.skOpen); return; }
  const del = e.target.closest('[data-sk-del]');
  if (del) {
    const c = +del.closest('[data-sketches]').dataset.sketches;
    S.chars[c].sketches.splice(+del.dataset.skDel, 1);
    paintSketches(); save(); toast('그림 칸을 지웠어요');
  }
});

// 그리기 창
const drawModal = $('#modal-draw');
const cv = $('#draw-cv');
const g = cv.getContext('2d');
let dr = null; // { c, i, color, size, eraser, undo }
function snapshot() {
  dr.undo.push(g.getImageData(0, 0, cv.width, cv.height));
  if (dr.undo.length > 20) dr.undo.shift();
}
function paintDrawUI() {
  $$('#pen-colors button').forEach(b => b.setAttribute('aria-pressed', !dr.eraser && b.dataset.pen === dr.color));
  $$('#pen-sizes button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.size === dr.size));
  $('[data-draw="eraser"]').setAttribute('aria-pressed', dr.eraser);
  $('[data-draw="undo"]').disabled = !dr.undo.length;
}
async function openDraw(c, i) {
  const ch = S.chars[c], sk = ch.sketches[i];
  if (!sk) return;
  dr = { c, i, color: '#191F28', size: 10, eraser: false, undo: [] };
  $('#draw-title').textContent = `${ch.name || ch.tag || (c ? 'B' : 'A')} · ${sk.label || SK[sk.kind].label}`;
  $('#draw-tpl').innerHTML = tplSVG(sk.kind);
  $('#pen-colors').innerHTML = ['#191F28', '#8B95A1', '#F04452', '#FF8A3D', '#3182F6', ch.hair.a, ch.eye.a]
    .filter((v, k, arr) => arr.indexOf(v) === k)
    .map(v => `<button type="button" class="pen-dot" data-pen="${v}" style="--c:${v}" aria-label="펜 색 ${v}"></button>`).join('');
  $('[data-draw="face"]').hidden = sk.kind !== 'circle';
  g.clearRect(0, 0, cv.width, cv.height);
  if (sk.doodle) {
    try { const im = await loadImage(sk.doodle); g.drawImage(im, 0, 0, cv.width, cv.height); } catch { /* 무시 */ }
  }
  drawModal.hidden = false;
  paintDrawUI();
}
function cvPoint(e) {
  const r = cv.getBoundingClientRect();
  return [(e.clientX - r.left) / r.width * cv.width, (e.clientY - r.top) / r.height * cv.height];
}
cv.addEventListener('pointerdown', e => {
  if (!dr || e.button > 0) return;
  e.preventDefault();
  cv.setPointerCapture(e.pointerId);
  snapshot();
  const [x, y] = cvPoint(e);
  g.globalCompositeOperation = dr.eraser ? 'destination-out' : 'source-over';
  g.strokeStyle = g.fillStyle = dr.color;
  g.lineWidth = dr.eraser ? dr.size * 2.4 : dr.size;
  g.lineCap = g.lineJoin = 'round';
  g.beginPath(); g.arc(x, y, g.lineWidth / 2, 0, Math.PI * 2); g.fill();
  let last = [x, y], mid = [x, y];
  const move = ev => {
    const evs = ev.getCoalescedEvents ? ev.getCoalescedEvents() : [ev];
    for (const pe of (evs.length ? evs : [ev])) {
      const p = cvPoint(pe);
      const m = [(last[0] + p[0]) / 2, (last[1] + p[1]) / 2];
      g.beginPath(); g.moveTo(mid[0], mid[1]); g.quadraticCurveTo(last[0], last[1], m[0], m[1]); g.stroke();
      last = p; mid = m;
    }
  };
  const up = () => {
    cv.removeEventListener('pointermove', move);
    cv.removeEventListener('pointerup', up);
    cv.removeEventListener('pointercancel', up);
    g.globalCompositeOperation = 'source-over';
    paintDrawUI();
  };
  cv.addEventListener('pointermove', move);
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', up);
});
function drawBaseFace() {
  snapshot();
  g.save();
  g.strokeStyle = g.fillStyle = dr.color;
  g.lineWidth = 12; g.lineCap = 'round';
  [[228, 282], [372, 282]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 17, 26, 0, 0, Math.PI * 2); g.fill(); });
  g.beginPath(); g.arc(300, 350, 58, Math.PI * .18, Math.PI * .82); g.stroke();
  g.globalAlpha = .28; g.fillStyle = '#F04452';
  [[176, 358], [424, 358]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 34, 20, 0, 0, Math.PI * 2); g.fill(); });
  g.restore();
  paintDrawUI();
}
function canvasBlank() {
  const d = g.getImageData(0, 0, cv.width, cv.height).data;
  for (let i = 3; i < d.length; i += 16) if (d[i]) return false;
  return true;
}
drawModal.addEventListener('click', e => {
  if (!dr) return;
  const pen = e.target.closest('[data-pen]');
  if (pen) { dr.color = pen.dataset.pen; dr.eraser = false; paintDrawUI(); return; }
  const sz = e.target.closest('[data-size]');
  if (sz) { dr.size = +sz.dataset.size; paintDrawUI(); return; }
  const act = e.target.closest('[data-draw]')?.dataset.draw;
  if (act === 'eraser') { dr.eraser = !dr.eraser; paintDrawUI(); }
  if (act === 'undo' && dr.undo.length) { g.putImageData(dr.undo.pop(), 0, 0); paintDrawUI(); }
  if (act === 'clear') { snapshot(); g.clearRect(0, 0, cv.width, cv.height); paintDrawUI(); }
  if (act === 'face') drawBaseFace();
});
$('#draw-done').addEventListener('click', () => {
  if (!dr) return;
  const sk = S.chars[dr.c].sketches[dr.i];
  if (sk) sk.doodle = canvasBlank() ? '' : cv.toDataURL('image/png');
  drawModal.hidden = true; dr = null;
  paintSketches(); save();
});

/* ---------- 이미지 ---------- */
const fileImg = $('#file-img');
let pickTarget = null;
let hoverSlot = null;
let activeSlot = null;
const MAX_SIDE = 2400;

function readFile(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result); r.onerror = () => rej(r.error);
    r.readAsDataURL(file);
  });
}
function loadImage(src) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im); im.onerror = rej;
    im.src = src;
  });
}
async function fileToSrc(file) {
  const url = await readFile(file);
  if (file.type === 'image/gif' || file.type === 'image/svg+xml') return url;
  const im = await loadImage(url);
  const long = Math.max(im.naturalWidth, im.naturalHeight);
  if (long <= MAX_SIDE && file.size < 3.5e6) return url;
  const k = Math.min(1, MAX_SIDE / long);
  const cv = document.createElement('canvas');
  cv.width = Math.round(im.naturalWidth * k); cv.height = Math.round(im.naturalHeight * k);
  cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
  const png = file.type === 'image/png' || file.type === 'image/webp';
  return cv.toDataURL(png ? 'image/png' : 'image/jpeg', .92);
}
async function putImage(slot, file) {
  if (!file || !file.type.startsWith('image/')) { toast('이미지 파일만 넣을 수 있어요'); return; }
  try {
    const src = await fileToSrc(file);
    const im = imgOf(slot);
    Object.assign(im, blankImg(), { src });
    paintImg(slot); save();
  } catch { toast('이미지를 읽지 못했어요'); }
}
async function putImageFromUrl(slot, url) {
  try {
    const r = await fetch(url, { mode: 'cors' });
    if (!r.ok) throw 0;
    const b = await r.blob();
    await putImage(slot, new File([b], 'image', { type: b.type || 'image/png' }));
  } catch {
    toast('이 이미지는 바로 가져올 수 없어요. 저장한 뒤 파일로 넣어 주세요');
  }
}
function firstEmptySlot() {
  const visible = $$('.slot', sheet).filter(s => s.dataset.c === 'p' ? S.mode === 2 && S.showPairImg : S.mode === 2 || s.dataset.c === '0');
  return visible.find(s => !imgOf(s).src) || null;
}
function setActive(slot) {
  if (activeSlot && activeSlot !== slot) activeSlot.classList.remove('active');
  activeSlot = slot;
  if (slot) slot.classList.add('active');
}

sheet.addEventListener('click', e => {
  const tool = e.target.closest('[data-tool]');
  const slot = e.target.closest('.slot');
  if (!slot) return;
  const im = imgOf(slot);
  if (tool) {
    e.stopPropagation();
    const t = tool.dataset.tool;
    if (t === 'set') { if (ppAnchor === tool) closePpop(); else openPpop(tool); return; }
    if (t === 'replace') { pickTarget = slot; fileImg.click(); }
    if (t === 'del') { Object.assign(im, blankImg()); paintImg(slot); save(); }
    if (t === 'fit') { im.fit = im.fit === 'contain' ? 'cover' : 'contain'; paintImg(slot); save(); }
    if (t === 'in' || t === 'out') { im.z = clamp(+(im.z * (t === 'in' ? 1.15 : 1 / 1.15)).toFixed(3), 1, 5); paintImg(slot); save(); }
    return;
  }
  if (slot.dataset.moved) { delete slot.dataset.moved; return; }
  if (!im.src) { pickTarget = slot; fileImg.click(); }
  else setActive(slot);
});
sheet.addEventListener('keydown', e => {
  const slot = e.target.classList?.contains('slot') ? e.target : null;
  if (!slot) return;
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickTarget = slot; fileImg.click(); }
  if ((e.key === 'Delete' || e.key === 'Backspace')) {
    Object.assign(imgOf(slot), blankImg()); paintImg(slot); save();
  }
});
fileImg.addEventListener('change', () => {
  const f = fileImg.files[0];
  if (f && pickTarget) putImage(pickTarget, f);
  fileImg.value = '';
});
document.addEventListener('pointerdown', e => {
  if (!e.target.closest('.slot')) setActive(null);
});

// 끌어서 위치 옮기기
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
sheet.addEventListener('pointerdown', e => {
  const slot = e.target.closest('.slot.has');
  if (!slot || e.target.closest('.slot-tools, .pimg-set') || e.button !== 0) return;
  const im = imgOf(slot);
  if (im.fit === 'contain') return;
  const img = $('img', slot);
  const rect = slot.getBoundingClientRect();
  const scale = rect.width / slot.offsetWidth; // 화면 확대율
  // 칸 밖으로 넘치는 크기(px) 계산
  const nw = img.naturalWidth, nh = img.naturalHeight;
  const sw = slot.offsetWidth, sh = slot.offsetHeight;
  const cover = Math.max(sw / nw, sh / nh);
  const ox = Math.max(1, nw * cover * im.z - sw), oy = Math.max(1, nh * cover * im.z - sh);
  const sx = e.clientX, sy = e.clientY, x0 = im.x, y0 = im.y;
  let moved = false;
  slot.setPointerCapture(e.pointerId);
  const move = ev => {
    const dx = (ev.clientX - sx) / scale, dy = (ev.clientY - sy) / scale;
    if (!moved && Math.hypot(dx, dy) < 4) return;
    moved = true;
    slot.classList.add('panning');
    im.x = clamp(x0 - dx / ox * 100, 0, 100);
    im.y = clamp(y0 - dy / oy * 100, 0, 100);
    paintImg(slot);
  };
  const up = () => {
    slot.removeEventListener('pointermove', move);
    slot.removeEventListener('pointerup', up);
    slot.removeEventListener('pointercancel', up);
    slot.classList.remove('panning');
    if (moved) { slot.dataset.moved = '1'; save(); setActive(slot); }
  };
  slot.addEventListener('pointermove', move);
  slot.addEventListener('pointerup', up);
  slot.addEventListener('pointercancel', up);
});
sheet.addEventListener('wheel', e => {
  const slot = e.target.closest('.slot.has');
  if (!slot || !(slot === activeSlot || e.ctrlKey || e.altKey)) return;
  const im = imgOf(slot);
  if (im.fit === 'contain') return;
  e.preventDefault();
  im.z = clamp(+(im.z * Math.exp(-e.deltaY * 0.0015)).toFixed(3), 1, 5);
  paintImg(slot); save();
}, { passive: false });

// 끌어다 놓기
sheet.addEventListener('pointerover', e => { hoverSlot = e.target.closest('.slot') || null; });
sheet.addEventListener('pointerleave', () => { hoverSlot = null; });
document.addEventListener('dragover', e => {
  if (![...e.dataTransfer.types].some(t => t === 'Files' || t === 'text/uri-list')) return;
  e.preventDefault();
  const slot = e.target.closest?.('.slot');
  $$('.slot.drag-over', sheet).forEach(s => s !== slot && s.classList.remove('drag-over'));
  if (slot) slot.classList.add('drag-over');
  e.dataTransfer.dropEffect = 'copy';
});
document.addEventListener('dragleave', e => {
  if (!e.relatedTarget || !e.relatedTarget.closest?.('.slot')) $$('.slot.drag-over', sheet).forEach(s => s.classList.remove('drag-over'));
});
document.addEventListener('drop', e => {
  e.preventDefault();
  $$('.slot.drag-over', sheet).forEach(s => s.classList.remove('drag-over'));
  let slot = e.target.closest?.('.slot') || firstEmptySlot();
  const files = [...e.dataTransfer.files].filter(f => f.type.startsWith('image/'));
  if (files.length) {
    if (!slot) { toast('이미지를 넣을 칸 위에 놓아 주세요'); return; }
    putImage(slot, files[0]);
    // 여러 장이면 나머지는 빈 칸에 차례로
    (async () => {
      for (const f of files.slice(1)) {
        await new Promise(r => setTimeout(r, 30));
        const next = firstEmptySlot();
        if (!next) break;
        await putImage(next, f);
      }
    })();
    return;
  }
  const url = e.dataTransfer.getData('text/uri-list') || e.dataTransfer.getData('text/plain');
  if (url && /^https?:|^data:image/.test(url.trim()) && slot) putImageFromUrl(slot, url.trim().split('\n')[0]);
});

// 붙여넣기
document.addEventListener('paste', e => {
  const items = [...(e.clipboardData?.items || [])];
  const it = items.find(i => i.type.startsWith('image/'));
  if (!it) return;
  e.preventDefault();
  const slot = hoverSlot || activeSlot || firstEmptySlot();
  if (!slot) { toast('붙여넣을 칸 위에 마우스를 올려 주세요'); return; }
  putImage(slot, it.getAsFile());
});

/* ---------- 상단 컨트롤 ---------- */
$('.brand-mark').innerHTML = BRAND;
$('#btn-swap').innerHTML = ICON.swap;
$('#btn-design').innerHTML = ICON.palette;
$('#btn-more').innerHTML = ICON.more;
$$('[data-icon]').forEach(el => el.innerHTML = ICON[el.dataset.icon] || '');
$('[data-zoom="in"]').innerHTML = ICON.plus;
$('[data-zoom="out"]').innerHTML = ICON.minus;

$('#accent-list').innerHTML = ACCENTS.map(c => `<button type="button" class="accent-dot" data-accent="${c}" style="--c:${c}" aria-label="포인트 색 ${c}"></button>`).join('')
  + '<button type="button" class="accent-dot custom" data-accent-custom aria-label="직접 고르기"></button>';

$('#mode-seg').addEventListener('click', e => {
  const b = e.target.closest('[data-mode]'); if (!b) return;
  S.mode = +b.dataset.mode; paintLook(); save();
});
$('#font-list').innerHTML = FONTS.map(([g, l]) => `<div class="font-group">${g}</div>` + l.map(([f, n]) => `<button type="button" data-font="${f}" style="font-family:${fontStack(f).replace(/'/g, '&#39;')}"><span>${n}</span><small>가나다 Aa</small></button>`).join('')).join('');
$('#font-list').addEventListener('click', e => {
  const b = e.target.closest('[data-font]'); if (!b) return;
  S.font = b.dataset.font; fontCSS = null; paintLook(); save();
});
$('#scale-seg').addEventListener('click', e => {
  const b = e.target.closest('[data-scale]'); if (!b) return;
  S.scale = +b.dataset.scale; paintLook(); save();
});
// 페어 이미지 설정 (이미지 칸의 설정 버튼에서 열림)
function placePpop() {
  if (!ppAnchor) return;
  const r = ppAnchor.getBoundingClientRect(), w = ppop.offsetWidth, h = ppop.offsetHeight;
  const left = Math.min(Math.max(12, r.right - w), innerWidth - w - 12);
  let top = r.bottom + 8;
  if (top + h > innerHeight - 12) top = Math.max(12, r.top - h - 8);
  ppop.style.left = left + 'px'; ppop.style.top = top + 'px';
}
function openPpop(anchor) {
  ppAnchor = anchor; ppop.hidden = false;
  setSeg($('#ratio-seg'), 'ratio', S.pairAr); setSeg($('#ptitle-seg'), 'ptitle', S.pairTitle); setSeg($('#relstyle-seg'), 'relstyle', S.relStyle);
  paintPpShape();
  $('#pp-relnote').hidden = S.showRel;
  placePpop();
}
function closePpop() { if (ppop) ppop.hidden = true; ppAnchor = null; }
document.addEventListener('pointerdown', e => { if (ppAnchor && !ppop.contains(e.target) && !e.target.closest('.pimg-set')) closePpop(); });
addEventListener('resize', () => { if (ppAnchor) placePpop(); });
$('#stage').addEventListener('scroll', () => { if (ppAnchor) placePpop(); }, { passive: true });
$('#pp-off').addEventListener('click', () => { closePpop(); if (S.showPairImg) $('#btn-pimg').click(); });
$('#ratio-seg').addEventListener('click', e => {
  const b = e.target.closest('[data-ratio]'); if (!b) return;
  S.pairAr = b.dataset.ratio; paintLook(); save();
  requestAnimationFrame(placePpop);
});
function paintPpShape() {
  $('#pp-shape').hidden = S.relStyle !== 'bubble';
  if (S.relStyle === 'bubble') setSeg($('#bshape-seg'), 'bshape', S.bubbleShape);
  $$('#pp-tails [data-tail]').forEach(b => b.setAttribute('aria-pressed', S.pair.bubbles[b.dataset.b].tail === b.dataset.tail));
}
$('#pp-tails').addEventListener('click', e => {
  const b = e.target.closest('[data-tail]'); if (!b) return;
  S.pair.bubbles[b.dataset.b].tail = b.dataset.tail; paintPpShape(); paintBubbles(); save();
});
$('#bshape-seg').addEventListener('click', e => {
  const b = e.target.closest('[data-bshape]'); if (!b) return;
  S.bubbleShape = b.dataset.bshape; setSeg($('#bshape-seg'), 'bshape', S.bubbleShape); paintLook(); save();
});
$('#relstyle-seg').addEventListener('click', e => {
  const b = e.target.closest('[data-relstyle]'); if (!b) return;
  S.relStyle = b.dataset.relstyle; setSeg($('#relstyle-seg'), 'relstyle', S.relStyle); paintPpShape(); paintLook(); save();
  $$('.ce[data-p="ab"], .ce[data-p="ba"]', sheet).forEach(el => setText(el, fieldValue(el))); // 두 자리 글을 맞춰 둠
  requestAnimationFrame(placePpop);
});
// 말풍선 끌어서 옮기기 (글자 칸 밖 테두리를 잡고)
sheet.addEventListener('pointerdown', e => {
  const bub = e.target.closest('.bubble');
  if (!bub || e.button !== 0 || e.target.closest('.ce')) return;
  e.preventDefault();
  const layer = bub.parentElement.getBoundingClientRect();
  const p = S.pair.bubbles[bub.dataset.bubble];
  // 화면에 보이는 자리(가장자리에 맞춰진 자리)에서부터 움직이게
  const L = bub.parentElement;
  if (L.offsetWidth) { const lr = L.getBoundingClientRect(), br = bub.getBoundingClientRect(); p.x = (br.left + br.width / 2 - lr.left) / lr.width * 100; p.y = (br.top + br.height / 2 - lr.top) / lr.height * 100; }
  const sx = e.clientX, sy = e.clientY, x0 = p.x, y0 = p.y;
  bub.setPointerCapture(e.pointerId); bub.classList.add('dragging');
  const move = ev => {
    p.x = Math.min(100, Math.max(0, x0 + (ev.clientX - sx) / layer.width * 100));
    p.y = Math.min(100, Math.max(0, y0 + (ev.clientY - sy) / layer.height * 100));
    paintBubbles();
  };
  const up = () => {
    bub.removeEventListener('pointermove', move); bub.removeEventListener('pointerup', up); bub.removeEventListener('pointercancel', up);
    bub.classList.remove('dragging'); save();
  };
  bub.addEventListener('pointermove', move); bub.addEventListener('pointerup', up); bub.addEventListener('pointercancel', up);
});
$('#ptitle-seg').addEventListener('click', e => {
  const b = e.target.closest('[data-ptitle]'); if (!b) return;
  S.pairTitle = b.dataset.ptitle; paintLook(); save();
  requestAnimationFrame(placePpop);
});
$('#theme-list').addEventListener('click', e => {
  const b = e.target.closest('[data-theme]'); if (!b) return;
  S.theme = b.dataset.theme; paintLook(); save();
});
$('#accent-list').addEventListener('click', e => {
  const b = e.target.closest('.accent-dot'); if (!b) return;
  if (b.dataset.accent) { S.accent = b.dataset.accent; paintLook(); save(); return; }
  colorTarget = { accent: true };
  colorInput.value = S.accent.toLowerCase();
  const r = b.getBoundingClientRect();
  colorInput.style.left = r.left + 'px'; colorInput.style.top = r.bottom + 'px';
  colorInput.click();
});
$('#btn-rel').addEventListener('click', () => {
  S.showRel = !S.showRel; paintLook(); save();
  toast(S.showRel ? '관계성 칸을 켰어요' : '관계성 칸을 껐어요');
});
sheet.addEventListener('click', e => {
  if (!e.target.closest('[data-add-pimg]')) return;
  $('#btn-pimg').click();
});
$('#btn-pimg').addEventListener('click', () => {
  S.showPairImg = !S.showPairImg; paintLook(); save();
  toast(S.showPairImg ? '페어 이미지 칸을 넣었어요 · 이미지 오른쪽 위 버튼에서 비율을 바꿔요' : '페어 이미지 칸을 껐어요');
});
$('#btn-swap').addEventListener('click', () => {
  const tags = S.chars.map(c => c.tag);
  S.chars.reverse();
  S.chars.forEach((c, i) => { c.tag = tags[i]; });
  paintAll(); save(); toast('좌우 캐릭터를 바꿨어요');
});

// 팝오버
function closePops(except) {
  $$('.pop').forEach(p => { if (p !== except) { p.hidden = true; } });
  $$('[aria-haspopup]').forEach(b => { if (!except || b.nextElementSibling !== except) b.setAttribute('aria-expanded', 'false'); });
}
$$('[aria-haspopup]').forEach(btn => btn.addEventListener('click', e => {
  e.stopPropagation();
  const pop = btn.nextElementSibling;
  const open = pop.hidden;
  closePops(pop);
  pop.hidden = !open;
  btn.setAttribute('aria-expanded', String(open));
  if (open) setSeg($('#scale-seg'), 'scale', S.scale);
  if (open && pop.id === 'pop-design') Object.keys(FONT_URL).forEach(ensureFont);
}));
document.addEventListener('click', e => { if (!e.target.closest('.pop')) closePops(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closePops(); closeCpop(); closePpop(); closeSkMenu(); $$('.modal').forEach(m => m.hidden = true); dr = null; }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') { e.preventDefault(); saveImage(); }
});

$('#pop-more').addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  closePops();
  const act = b.dataset.act;
  if (act === 'reset') $('#modal-reset').hidden = false;
  if (act === 'export') exportJSON();
  if (act === 'swap') $('#btn-swap').click();
  if (act === 'pimg') $('#btn-pimg').click();
});
$$('.modal').forEach(m => m.addEventListener('click', e => {
  if (e.target === m || e.target.closest('[data-close]')) m.hidden = true;
}));
$('#modal-reset').addEventListener('click', e => {
  const b = e.target.closest('[data-reset]'); if (!b) return;
  const r = b.dataset.reset;
  if (r === 'all') {
    const keep = { mode: S.mode, theme: S.theme, accent: S.accent, scale: S.scale, showRel: S.showRel, showPairImg: S.showPairImg, pairAr: S.pairAr, pairTitle: S.pairTitle, relStyle: S.relStyle, bubbleShape: S.bubbleShape };
    S = { ...blankState(), ...keep };
  } else S.chars[+r] = blankChar(+r);
  paintAll(); save();
  $('#modal-reset').hidden = true;
  toast('초기화했어요');
});

// 작업 파일
function exportJSON() {
  const blob = new Blob([JSON.stringify({ app: 'oegwan-ninining', ...S })], { type: 'application/json' });
  download(blob, `${fileBase()}.oegwan.json`);
}
$('#file-import').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = '';
  closePops();
  if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (!d || !Array.isArray(d.chars)) throw 0;
    S = normalize(d); paintAll(); save(); toast('작업을 불러왔어요');
  } catch { toast('외관표 니니닝! 작업 파일이 아니에요'); }
});

/* ---------- 화면 맞춤 · 확대 ---------- */
const stage = $('#stage'), stageInner = $('#stage-inner'), scaler = $('#scaler');
let zoom = 'fit';
let compact = false;
const COMPACT_MAX = 760;
function setCompact(on) {
  compact = on;
  sheet.classList.toggle('compact', on);
  $('.char[data-c="1"]', sheet).classList.toggle('mirror', !on);
  document.body.classList.toggle('is-compact', on);
}
function fitStage() {
  const avail = stage.clientWidth - parseFloat(getComputedStyle(stage).paddingLeft) * 2;
  const wantCompact = !rendering && window.innerWidth <= COMPACT_MAX;
  if (wantCompact !== compact) setCompact(wantCompact);
  if (compact) {
    sheet.style.width = avail + 'px';
    scaler.style.transform = '';
    stageInner.style.width = avail + 'px';
    stageInner.style.height = sheet.offsetHeight + 'px';
    stage.style.alignItems = 'center';
    return;
  }
  sheet.style.width = '';
  const w = sheet.offsetWidth, h = sheet.offsetHeight;
  const fit = Math.min(1, avail / w);
  const k = zoom === 'fit' ? fit : zoom;
  scaler.style.transform = `scale(${k})`;
  stageInner.style.width = w * k + 'px';
  stageInner.style.height = h * k + 'px';
  $('#zoom-val').textContent = Math.round(k * 100) + '%';
  $('#zoom-val').title = zoom === 'fit' ? '화면에 맞춤' : '화면에 맞추기';
  stage.style.alignItems = w * k > avail ? 'flex-start' : 'center';
}
$('#zoom').addEventListener('click', e => {
  const b = e.target.closest('[data-zoom]'); if (!b) return;
  const cur = parseFloat($('#zoom-val').textContent) / 100;
  const steps = [.25, .33, .5, .67, .75, .9, 1, 1.25, 1.5];
  if (b.dataset.zoom === 'fit') zoom = 'fit';
  if (b.dataset.zoom === 'in') zoom = steps.find(s => s > cur + .005) || 1.5;
  if (b.dataset.zoom === 'out') zoom = [...steps].reverse().find(s => s < cur - .005) || .25;
  fitStage();
});
new ResizeObserver(() => fitStage()).observe(stage);
new ResizeObserver(() => { fitStage(); paintBubbles(); }).observe(sheet);

/* ---------- 이미지로 저장 · 복사 ---------- */
let fontCSS = null;
let rendering = false;
const fontData = new Map();
function rangeHit(ur, codes) {
  if (!ur) return true;
  return ur.split(',').some(part => {
    const m = part.trim().replace(/^U\+/i, '');
    let a, b;
    if (m.includes('?')) { a = parseInt(m.replace(/\?/g, '0'), 16); b = parseInt(m.replace(/\?/g, 'F'), 16); }
    else if (m.includes('-')) [a, b] = m.split('-').map(x => parseInt(x, 16));
    else a = b = parseInt(m, 16);
    for (const c of codes) if (c >= a && c <= b) return true;
    return false;
  });
}
const toDataURL = blob => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(blob); });
async function getFontCSS() {
  if (fontCSS !== null) return fontCSS;
  const used = new Set([S.font, 'Pretendard Variable']);
  const codes = new Set();
  for (const ch of sheet.textContent) codes.add(ch.codePointAt(0));
  const out = [], jobs = [];
  for (const sh of document.styleSheets) {
    if (!sh.href || !/fonts\.googleapis|jsdelivr/.test(sh.href)) continue;
    let rules; try { rules = sh.cssRules; } catch { continue; }
    for (const r of rules) {
      if (!(r instanceof CSSFontFaceRule)) continue;
      const fam = r.style.getPropertyValue('font-family').replace(/['"]/g, '').trim();
      if (!used.has(fam)) continue;
      if (!rangeHit(r.style.getPropertyValue('unicode-range'), codes)) continue;
      const m = r.style.getPropertyValue('src').match(/url\(["']?([^"')]+)["']?\)/);
      if (!m) continue;
      const url = new URL(m[1], sh.href).href;
      jobs.push((async () => {
        try {
          if (!fontData.has(url)) fontData.set(url, await fetch(url).then(x => x.blob()).then(toDataURL));
          out.push(r.cssText.replace(m[0], `url(${fontData.get(url)})`));
        } catch { /* 못 받은 글꼴은 건너뜀 */ }
      })());
    }
  }
  await Promise.all(jobs);
  // 글자 내용이 바뀌면 필요한 조각도 달라지므로 캐시하지 않음
  return out.join('\n');
}
const isSafari = /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent);
async function renderBlob() {
  if (document.activeElement && sheet.contains(document.activeElement)) document.activeElement.blur();
  setActive(null);
  closeCpop();
  closePpop();
  closeSkMenu();
  rendering = true;
  stageInner.classList.add('rendering');
  if (compact) { setCompact(false); sheet.style.width = ''; }
  sheet.classList.add('exporting');
  // 빈 정보는 빠지므로, 처음 보이는 항목 앞의 구분선을 없앰
  $$('.meta', sheet).forEach(m => {
    const first = $$('.meta-item', m).find(it => $('.v', it).textContent.trim());
    if (first) first.classList.add('lead');
  });
  try {
    await document.fonts.ready;
    const bg = getComputedStyle(sheet).backgroundColor;
    const opts = {
      pixelRatio: S.scale,
      width: sheet.offsetWidth, height: sheet.offsetHeight,
      backgroundColor: bg,
      fontEmbedCSS: await getFontCSS(),
      filter: n => !(n.classList && (n.classList.contains('slot-tools') || n.classList.contains('dropper'))) && !(n.tagName === 'IMG' && !n.getAttribute('src')),
    };
    if (isSafari) await htmlToImage.toBlob(sheet, opts); // Safari 첫 렌더에서 이미지가 빠지는 문제 방지
    return await htmlToImage.toBlob(sheet, opts);
  } finally {
    sheet.classList.remove('exporting');
    $$('.meta-item.lead', sheet).forEach(it => it.classList.remove('lead'));
    rendering = false;
    fitStage();
    stageInner.classList.remove('rendering');
  }
}
function fileBase() {
  const d = new Date();
  const date = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const title = (S.mode === 2 ? (S.pair.name || [S.chars[0].name, S.chars[1].name].filter(Boolean).join('x')) : S.chars[0].name) || '외관표';
  return `[외관닝]${title.replace(/[\\/:*?"<>|\n]+/g, ' ').trim().slice(0, 40)}_${date}`;
}
function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
async function busy(btn, fn) {
  btn.disabled = true;
  try { await fn(); } finally { btn.disabled = false; }
}
async function saveImage() {
  await busy($('#btn-save'), async () => {
    try {
      const blob = await renderBlob();
      const name = `${fileBase()}.png`;
      const file = new File([blob], name, { type: 'image/png' });
      const mobile = matchMedia('(hover: none) and (pointer: coarse)').matches;
      if (mobile && navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file] }); return; } catch (err) { if (err.name === 'AbortError') return; }
      }
      download(blob, name);
      toast('이미지를 저장했어요');
    } catch (err) {
      console.error(err);
      toast('저장하지 못했어요. 다시 시도해 주세요');
    }
  });
}
async function copyImage() {
  await busy($('#btn-copy'), async () => {
    try {
      if (!navigator.clipboard || !window.ClipboardItem) throw new Error('unsupported');
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': renderBlob() })]);
      toast('클립보드에 복사했어요');
    } catch (err) {
      console.error(err);
      toast(err.message === 'unsupported' ? '이 브라우저는 이미지 복사를 지원하지 않아요. 저장을 이용해 주세요' : '복사하지 못했어요. 다시 시도해 주세요');
    }
  });
}
$('#btn-save').addEventListener('click', saveImage);
$('#btn-copy').addEventListener('click', copyImage);

/* ---------- 토스트 ---------- */
let toastTimer = 0;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ---------- 시작 ---------- */
buildSheet();
paintAll();
dbGet('state').then(d => { if (d) { S = normalize(d); paintAll(); } }).catch(() => {});
document.fonts.ready.then(() => { setSeg($('#mode-seg'), 'mode', S.mode); fitStage(); });
})();
