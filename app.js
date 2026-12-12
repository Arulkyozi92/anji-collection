import { BRAND, WHATSAPP, WHATSAPP_TAMPIL, TELEGRAM, ALAMAT, WEBSITE } from './config.js';
import { t, productName, onLanguage, setupLanguage } from './i18n.js';

// Produk dari foto di folder foto/ (dari WhatsApp, 12 Des 2026). Nama motif = perkiraan dari coraknya.
// Foto web dibuat dengan scripts/potong-latar.swift (buang latar) lalu scripts/susun-foto.py (latar batik).
// harga: angka rupiah, atau 0 = "Tanya harga". jenis: atasan | kulot | rok.
const KATUN = 'Katun street ciaji · ikut badan · L, XL';
const MIKRO = 'Bahan mikro · L, XL';
const PRODUCTS = [
  ['atasan', 'Ikat Etnik Hitam', KATUN],
  ['atasan', 'Ikat Etnik Cokelat Susu', KATUN],
  ['atasan', 'Ikat Etnik Dusty Pink', KATUN],
  ['atasan', 'Sekar Kawung Hijau Sage', KATUN],
  ['atasan', 'Ikat Tumpal Krem', KATUN],
  ['atasan', 'Mega Mendung Sogan', KATUN],
  ['atasan', 'Mega Mendung Biru Muda', KATUN],
  ['atasan', 'Parang Kontemporer Biru', MIKRO],
  ['atasan', 'Ikat Pucuk Rebung Teal', MIKRO],
  ['atasan', 'Merak Sekar Merah', MIKRO],
  ['atasan', 'Truntum Cokelat Tua', MIKRO],
  ['atasan', 'Parang Kontemporer Olive', MIKRO],
  ['atasan', 'Burung Hong Krem', MIKRO],
  ['atasan', 'Geometris Etnik Marun', MIKRO],
  ['atasan', 'Burung dan Daun Hijau', MIKRO],
  ['atasan', 'Ombak Kontemporer Biru', MIKRO],
  ['atasan', 'Sekar Daun Marun', MIKRO],
  ['atasan', 'Parang Burung Cokelat', MIKRO],
  ['kulot', 'Celana Kulot Gogon Ceplok Titik', 'Celana kulot · pilihan warna'],
  ['kulot', 'Celana Kulot Gogon Ceplok Pastel', 'Celana kulot · pilihan warna'],
  ['kulot', 'Celana Kulot Gogon Lereng', 'Celana kulot · pilihan warna'],
  ['kulot', 'Celana Kulot Gogon Sekar Pastel', 'Celana kulot · pilihan warna'],
  ['kulot', 'Celana Kulot Gogon Lereng Pastel', 'Celana kulot · pilihan warna'],
  ['kulot', 'Celana Kulot Gogon Sekar Putih', 'Celana kulot · pilihan warna'],
  ['rok', 'Rok KHP Sogan', 'Rok · pilihan warna'],
  ['rok', 'Rok Payung Sekar', 'Rok payung · pilihan warna'],
  ['rok', 'Rok Payung Lereng', 'Rok payung · pilihan warna'],
  ['rok', 'Rok Payung Kotak', 'Rok payung · pilihan warna'],
  ['rok', 'Rok Payung Ceplok Titik', 'Rok payung · pilihan warna'],
  ['rok', 'Rok Lilit Ceplok', 'Rok lilit · pilihan warna'],
  ['rok', 'Rok Lilit Geometris', 'Rok lilit · pilihan warna'],
  ['rok', 'Rok Lilit Sekar Putih', 'Rok lilit · pilihan warna'],
].map(([jenis, name, kain], i) => {
  const n = i + 1;
  // atasan: satu foto; celana dan rok: satu foto per warna, dipisah dari kolase aslinya
  const warna = n === 25 ? ['1a', '1b', 2, 3, 4, 5] : [1, 2, 3, 4, 5];
  const fotos = n <= 18
    ? [`img/produk/atasan-${String(n).padStart(2, '0')}.jpg`]
    : warna.map((w) => `img/produk/bawah-${n}-${w}.jpg`);
  return { jenis, name, kain, harga: 0, fotos };
});

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID');
const priceText = (p) => (p.harga ? rupiah(p.harga) : t('Tanya harga'));
const $ = (s) => document.querySelector(s);

function chatLink(via, text) {
  if (via === 'wa' && WHATSAPP) return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  if (via === 'tg' && TELEGRAM) return `https://t.me/${TELEGRAM}?text=${encodeURIComponent(text)}`;
  return '';
}

function openChat(via, text) {
  const link = chatLink(via, text);
  const note = $('#order-note');
  if (link) {
    window.open(link, '_blank', 'noopener');
    note.hidden = true;
    return;
  }
  note.textContent = t('Nomor {app} belum diisi. Pesan Anda: "{text}"', { app: via === 'wa' ? 'WhatsApp' : 'Telegram', text });
  note.hidden = false;
  $('#kontak').scrollIntoView({ behavior: 'smooth' });
}

function card(p) {
  const el = document.createElement('article');
  el.className = `card reveal jenis-${p.jenis}`;
  el.dataset.jenis = p.jenis;
  el.innerHTML = `
    <div class="photo"><img loading="lazy" decoding="async" alt=""></div>
    <div class="swatches" hidden></div>
    <div class="card-body">
      <p class="kain"></p>
      <h3></h3>
      <p class="price"></p>
      <button class="btn btn-line" type="button"></button>
    </div>`;
  const img = el.querySelector('img');
  img.src = p.fotos[0];
  if (p.fotos.length > 1) {
    const row = el.querySelector('.swatches');
    row.hidden = false;
    p.fotos.forEach((src, k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-pressed', k === 0);
      b.innerHTML = '<img loading="lazy" alt="">';
      b.firstChild.src = src.replace("produk/", "produk/kecil/");
      b.addEventListener('click', () => {
        img.src = src;
        row.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      });
      row.append(b);
    });
  }
  onLanguage(() => {
    img.alt = productName(p.name);
    el.querySelector('.kain').textContent = t(p.kain);
    el.querySelector('h3').textContent = productName(p.name);
    el.querySelector('.price').textContent = priceText(p);
    el.querySelector('.card-body .btn').textContent = t('Pesan via WhatsApp');
    el.querySelectorAll('.swatches button').forEach((b, k) => b.setAttribute('aria-label', t('Warna {n}', { n: k + 1 })));
  });
  el.querySelector('.card-body .btn').addEventListener('click', () => {
    const pick = el.querySelector('.swatches [aria-pressed="true"]');
    const warna = pick ? ` warna ke-${[...pick.parentNode.children].indexOf(pick) + 1}` : '';
    openChat('wa', `Halo ${BRAND}, saya tertarik dengan ${p.name}${warna} (${p.kain}). Masih ada? Berapa harganya?`);
  });
  return el;
}

function renderProducts() {
  const grid = $('#produk');
  const select = $('#motif-pilih');
  for (const p of PRODUCTS) {
    grid.append(card(p));
    const opt = new Option(p.name, p.name);
    select.append(opt);
    onLanguage(() => { opt.textContent = productName(p.name); });
  }
  $('#jenis').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) showType(b.dataset.jenis);
  });
}

// Saringan koleksi: jenis dari tab, kata dari kolom cari
const filter = { jenis: 'semua', q: '' };

function applyFilter() {
  const q = filter.q.trim().toLowerCase();
  let shown = 0;
  $('#produk').querySelectorAll('.card').forEach((c, i) => {
    const p = PRODUCTS[i];
    const words = `${p.name} ${productName(p.name)} ${p.kain} ${t(p.kain)}`.toLowerCase();
    c.hidden = (filter.jenis !== 'semua' && p.jenis !== filter.jenis) || (q && !words.includes(q));
    if (!c.hidden) { c.classList.add('in'); shown++; }
  });
  $('#kosong').hidden = shown > 0;
}

function showType(jenis) {
  filter.jenis = jenis;
  $('#jenis').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.jenis === jenis));
  applyFilter();
}

// ---- Halaman: Beranda, Koleksi (model dan harga), Cara pesan ----
// Bagian bertanda data-page hanya tampil di halamannya; alamat #... tetap, jadi tombol kembali jalan.
const PAGES = ['beranda', 'koleksi', 'cara-pesan'];
let page = 'beranda';

function showPage(name, target) {
  page = name;
  document.body.dataset.page = name;
  document.querySelectorAll('[data-page]').forEach((el) => { el.hidden = !el.dataset.page.split(' ').includes(name); });
  document.querySelectorAll('[data-go]').forEach((a) => a.toggleAttribute('aria-current', a.dataset.go === name));
  if (target) target.scrollIntoView();
  else scrollTo(0, 0);
  dispatchEvent(new Event('scroll'));
}

function openPage(name) {
  if (location.hash !== `#${name}`) history.pushState(null, '', `#${name}`);
  if (page !== name) showPage(name);
}

function route() {
  const id = decodeURIComponent(location.hash.slice(1)) || 'beranda';
  if (PAGES.includes(id)) return showPage(id, id === 'cara-pesan' && page === 'beranda' ? $('#cara-pesan') : null);
  if (id === 'kategori') return showPage('koleksi');
  const el = document.getElementById(id);
  const sec = el?.closest('[data-page]');
  if (!sec) return showPage('beranda');
  const pages = sec.dataset.page.split(' ');
  showPage(pages.includes(page) ? page : pages[0], el);
}

function setupSearch() {
  const box = $('#search');
  const input = $('#q');
  const btn = $('#open-search');
  const open = (on) => {
    box.classList.toggle('open', on);
    btn.setAttribute('aria-expanded', on);
    if (on) input.focus();
  };
  btn.addEventListener('click', () => open(!box.classList.contains('open')));
  // menu bawah di HP: Cari membuka Koleksi dengan kolom cari
  $('#nav-search').addEventListener('click', (e) => {
    e.stopPropagation();
    openPage('koleksi');
    open(true);
  });
  input.addEventListener('input', () => {
    filter.q = input.value;
    if (page !== 'koleksi') openPage('koleksi');
    applyFilter();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    input.value = '';
    filter.q = '';
    applyFilter();
    open(false);
  });
  document.addEventListener('click', (e) => { if (!box.contains(e.target) && !input.value) open(false); });
  onLanguage(applyFilter);
}

// ---- Beranda: angka besar, pita nama motif, kategori bulat ----
const TYPES = [
  { jenis: 'semua', label: 'Semua model', foto: 'img/produk/atasan-13.jpg' },
  { jenis: 'atasan', label: 'Atasan', foto: 'img/produk/atasan-10.jpg' },
  { jenis: 'kulot', label: 'Celana kulot', foto: 'img/produk/bawah-21-2.jpg' },
  { jenis: 'rok', label: 'Rok', foto: 'img/produk/bawah-26-1.jpg' },
];

function renderStats() {
  const kain = new Set(PRODUCTS.filter((p) => p.jenis === 'atasan').map((p) => p.kain.split(' · ')[0]));
  const value = {
    model: PRODUCTS.length,
    warna: PRODUCTS.reduce((n, p) => n + p.fotos.length, 0),
    bahan: kain.size,
    jenis: TYPES.length - 1,
  };
  const els = document.querySelectorAll('[data-stat]');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);
  const count = (el) => {
    const end = value[el.dataset.stat];
    if (still) { el.textContent = end; return; }
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 1800);
      el.textContent = Math.round(end * (1 - (1 - k) ** 3));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (still) { els.forEach(count); return; }
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) { count(en.target); io.unobserve(en.target); }
  }, { threshold: 0.6 });
  els.forEach((el) => io.observe(el));
}

function goTo(card) {
  openPage('koleksi');
  showType('semua');
  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  card.classList.remove('flash');
  void card.offsetWidth;
  card.classList.add('flash');
}

function renderTicker() {
  const track = $('#ticker .ticker-track');
  const cards = [...$('#produk').querySelectorAll('.card')];
  // dua kali isi supaya pita bisa berputar tanpa putus
  for (let round = 0; round < 2; round++) {
    PRODUCTS.forEach((p, i) => {
      const a = document.createElement('a');
      a.href = '#koleksi';
      a.className = `tick font-${i % 3}`;
      if (round) { a.tabIndex = -1; a.setAttribute('aria-hidden', 'true'); }
      a.addEventListener('click', (e) => { e.preventDefault(); goTo(cards[i]); });
      onLanguage(() => { a.textContent = productName(p.name); });
      const star = document.createElement('span');
      star.className = 'tick-star';
      star.setAttribute('aria-hidden', 'true');
      star.textContent = '✦';
      track.append(a, star);
    });
  }
}

function renderCats() {
  const box = $('#cats');
  for (const ty of TYPES) {
    const n = ty.jenis === 'semua' ? PRODUCTS.length : PRODUCTS.filter((p) => p.jenis === ty.jenis).length;
    const a = document.createElement('a');
    a.href = '#koleksi';
    a.className = 'cat reveal';
    a.innerHTML = '<span class="cat-ring"><img loading="lazy" alt=""></span><span class="cat-name"></span><span class="cat-count"></span>';
    a.querySelector('img').src = ty.foto;
    a.addEventListener('click', () => showType(ty.jenis));
    onLanguage(() => {
      a.querySelector('.cat-name').textContent = t(ty.label);
      a.querySelector('.cat-count').textContent = t('{n} model', { n });
    });
    box.append(a);
  }
}

function setupForm() {
  $('#order').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const lines = [`Halo ${BRAND}, saya ${f.get('nama').trim()}.`];
    lines.push(f.get('motif') ? `Saya tertarik dengan ${f.get('motif')}.` : 'Saya minta saran motif.');
    if (f.get('pesan').trim()) lines.push(f.get('pesan').trim());
    openChat(e.submitter?.dataset.via || 'wa', lines.join('\n'));
  });
  onLanguage(() => {
    $('[data-via=wa]').textContent = WHATSAPP ? t('Kirim lewat WhatsApp') : t('{app} (nomor menyusul)', { app: 'WhatsApp' });
    $('[data-via=tg]').textContent = TELEGRAM ? t('Kirim lewat Telegram') : t('{app} (nomor menyusul)', { app: 'Telegram' });
  });
}

function setupMenu() {
  const btn = $('#menu-btn');
  const bar = $('.bar');
  btn.addEventListener('click', () => {
    const open = bar.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  $('#menu').addEventListener('click', (e) => {
    if (e.target.closest('a')) { bar.classList.remove('open'); btn.setAttribute('aria-expanded', false); }
  });
  const onScroll = () => bar.classList.toggle('scrolled', scrollY > 40 || page !== 'beranda');
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Muncul pelan saat digulir
function setupReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      en.target.classList.add('in');
      io.unobserve(en.target);
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  items.forEach((el, i) => {
    el.style.setProperty('--delay', `${(i % 4) * 120}ms`);
    io.observe(el);
  });
}

document.querySelectorAll('[data-brand]').forEach((el) => { el.textContent = BRAND; });
$('#tahun').textContent = new Date().getFullYear();
setupLanguage();
onLanguage(() => { document.title = `${BRAND} · ${t('Busana Batik')}`; });
renderProducts();
renderStats();
renderTicker();
renderCats();
setupForm();
setupMenu();
setupSearch();
setupReveal();
for (const a of [$('#wa-top'), $('#nav-wa')]) {
  if (WHATSAPP) a.href = chatLink('wa', `Halo ${BRAND}, saya mau tanya koleksinya.`);
  else a.removeAttribute('target');
}
// Footer: alamat, nomor WhatsApp, website (dari config.js)
if (ALAMAT) $('#foot-alamat').textContent = ALAMAT;
$('#foot-wa').textContent = WHATSAPP ? `WhatsApp ${WHATSAPP_TAMPIL || '+' + WHATSAPP}` : t('{app} (nomor menyusul)', { app: 'WhatsApp' });
if (WHATSAPP) $('#foot-wa').href = chatLink('wa', `Halo ${BRAND}, saya mau tanya koleksinya.`);
$('#foot-web').href = WEBSITE;
$('#foot-web').textContent = WEBSITE.replace(/^https?:\/\//, '').replace(/\/$/, '');
addEventListener('hashchange', route);
route();
