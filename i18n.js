// Terjemahan: Indonesia (asli), Melayu, Inggris, Mandarin.
// Teks di halaman dan di app.js memakai kalimat Indonesianya sebagai kunci: DICT['kalimat'] = [en, ms, zh].
// Teks yang tidak ada di DICT tetap tampil dalam bahasa Indonesia (misalnya nama motif: Kawung, Parang).
// Pesan WhatsApp ke admin tetap dalam bahasa Indonesia supaya admin selalu paham.

export const LANGS = [
  { code: 'id', flag: 'id', short: 'Indonesia', label: 'Bahasa Indonesia' },
  { code: 'ms', flag: 'my', short: 'Melayu', label: 'Bahasa Melayu' },
  { code: 'en', flag: 'gb', short: 'English', label: 'English' },
  { code: 'zh', flag: 'cn', short: '中文', label: '中文' },
];
const COL = { en: 0, ms: 1, zh: 2 };

const DICT = {
  // menu dan judul
  'Koleksi': ['Collection', 'Koleksi', '系列'],
  'Filosofi': ['Philosophy', 'Falsafah', '寓意'],
  'Keunggulan': ['Why us', 'Keistimewaan', '优势'],
  'Testimoni': ['Testimonials', 'Testimoni', '顾客评价'],
  'Kontak': ['Contact', 'Hubungi', '联系我们'],
  'Pesan': ['Order', 'Tempah', '订购'],
  'Busana Batik': ['Batik Fashion', 'Busana Batik', '蜡染服饰'],
  'Blus, rok, dan celana kulot batik wanita. Pesan langsung lewat WhatsApp.': [
    "Women's batik blouses, skirts and culottes. Order directly on WhatsApp.",
    'Blaus, skirt dan seluar kulot batik wanita. Tempah terus melalui WhatsApp.',
    '女士蜡染衬衫、半身裙和阔腿裤。直接通过 WhatsApp 订购。'],
  'Ke atas': ['Back to top', 'Ke atas', '返回顶部'],
  'Buka menu': ['Open menu', 'Buka menu', '打开菜单'],
  'Pilih bahasa': ['Choose language', 'Pilih bahasa', '选择语言'],
  'Gulir ke koleksi': ['Scroll to the collection', 'Tatal ke koleksi', '滚动到系列'],

  // hero
  'Busana batik wanita': ["Women's batik fashion", 'Busana batik wanita', '女士蜡染服饰'],
  'Anggun dalam': ['Elegant in', 'Anggun dalam', '优雅尽显于'],
  'setiap motif': ['every motif', 'setiap motif', '每一款花纹'],
  'Blus, rok, dan celana kulot batik dengan motif klasik dan kontemporer, dari parang dan mega mendung sampai ikat etnik. Nyaman dipakai, siap tampil di mana saja.': [
    'Batik blouses, skirts and culottes in classic and contemporary motifs, from parang and mega mendung to ethnic ikat. Comfortable to wear and ready for any occasion.',
    'Blaus, skirt dan seluar kulot batik dengan motif klasik dan kontemporari, daripada parang dan mega mendung hingga ikat etnik. Selesa dipakai, sedia bergaya di mana-mana sahaja.',
    '蜡染衬衫、半身裙和阔腿裤，从帕朗纹、云纹到民族伊卡纹，经典与现代兼备。穿着舒适，随时随地都能出彩。'],
  'Lihat koleksi': ['View collection', 'Lihat koleksi', '查看系列'],
  'Makna motif': ['Motif meanings', 'Makna motif', '花纹寓意'],

  // koleksi
  'Pilihan': ["This season's", 'Pilihan', '本季'],
  'musim ini': ['picks', 'musim ini', '精选'],
  'Harga dan stok warna langsung tanya admin lewat WhatsApp.': [
    'For prices and available colours, ask our admin on WhatsApp.',
    'Untuk harga dan stok warna, terus tanya admin melalui WhatsApp.',
    '价格与颜色库存请直接通过 WhatsApp 询问客服。'],
  'Pilih jenis': ['Choose a type', 'Pilih jenis', '选择类别'],
  'Semua': ['All', 'Semua', '全部'],
  'Atasan': ['Tops', 'Atasan', '上衣'],
  'Celana kulot': ['Culottes', 'Seluar kulot', '阔腿裤'],
  'Rok': ['Skirts', 'Skirt', '半身裙'],
  'Tanya harga': ['Ask for price', 'Tanya harga', '询价'],
  'Pesan via WhatsApp': ['Order via WhatsApp', 'Tempah melalui WhatsApp', '通过 WhatsApp 订购'],
  'Warna {n}': ['Colour {n}', 'Warna {n}', '颜色 {n}'],
  'Katun street ciaji · ikut badan · L, XL': ['Ciaji street cotton · fitted · L, XL', 'Kapas street ciaji · ikut badan · L, XL', 'Ciaji 街头棉 · 修身 · L、XL'],
  'Bahan mikro · L, XL': ['Microfibre · L, XL', 'Kain mikro · L, XL', '超细纤维 · L、XL'],
  'Celana kulot · pilihan warna': ['Culottes · several colours', 'Seluar kulot · pelbagai warna', '阔腿裤 · 多色可选'],
  'Rok · pilihan warna': ['Skirt · several colours', 'Skirt · pelbagai warna', '半身裙 · 多色可选'],
  'Rok payung · pilihan warna': ['Umbrella skirt · several colours', 'Skirt payung · pelbagai warna', '伞裙 · 多色可选'],
  'Rok lilit · pilihan warna': ['Wrap skirt · several colours', 'Skirt lilit · pelbagai warna', '裹身裙 · 多色可选'],

  // bar atas, halaman, pencarian
  'Beranda': ['Home', 'Utama', '首页'],
  'Kategori': ['Categories', 'Kategori', '分类'],
  'Cara pesan': ['How to order', 'Cara tempah', '订购方式'],
  'Alamat menyusul': ['Address coming soon', 'Alamat akan menyusul', '地址即将公布'],
  'Chat': ['Chat', 'Chat', '聊天'],
  'Menu': ['Menu', 'Menu', '菜单'],
  'Cari': ['Search', 'Cari', '搜索'],
  'Cari model atau motif': ['Search a style or motif', 'Cari model atau motif', '搜索款式或花纹'],
  'Chat admin lewat WhatsApp': ['Chat with our admin on WhatsApp', 'Chat admin melalui WhatsApp', '通过 WhatsApp 联系客服'],
  'Gulir ke bawah': ['Scroll down', 'Tatal ke bawah', '向下滚动'],
  'Pesan dalam': ['Order in', 'Tempah dalam', '订购只需'],
  'tiga langkah': ['three steps', 'tiga langkah', '三个步骤'],
  'Model tidak ditemukan. Coba kata lain atau tanya admin.': [
    'No style found. Try another word or ask our admin.',
    'Model tidak dijumpai. Cuba perkataan lain atau tanya admin.',
    '没有找到相关款式。请换个关键词或询问客服。'],

  // angka, pita nama, kategori
  'Model': ['Styles', 'Model', '款式'],
  'Pilihan warna': ['Colour options', 'Pilihan warna', '颜色选择'],
  'Bahan': ['Fabrics', 'Kain', '面料'],
  'Jenis': ['Types', 'Jenis', '类别'],
  'Temukan': ['Find', 'Cari', '寻找'],
  'batik terbaikmu': ['your finest batik', 'batik terbaik anda', '最适合你的蜡染'],
  'Semua model': ['All styles', 'Semua model', '全部款式'],
  '{n} model': ['{n} styles', '{n} model', '{n} 款'],

  // ajakan, langkah pesan, keunggulan singkat
  'Siap pesan? Cukup lewat': ['Ready to order? Just use', 'Sedia menempah? Cukup melalui', '准备下单？只需通过'],
  'Belanja sekarang': ['Shop now', 'Beli sekarang', '立即选购'],
  'Pilih model dan warna': ['Choose a style and colour', 'Pilih model dan warna', '选择款式和颜色'],
  'Lihat koleksi, lalu tekan kotak kecil di bawah foto untuk melihat tiap pilihan warna.': [
    'Browse the collection, then tap the small squares under a photo to see each colour.',
    'Lihat koleksi, kemudian tekan petak kecil di bawah foto untuk melihat setiap pilihan warna.',
    '浏览系列，点击照片下方的小方块即可查看每种颜色。'],
  'Tekan pesan, kirim lewat WhatsApp': ['Tap order, send on WhatsApp', 'Tekan tempah, hantar melalui WhatsApp', '点击订购，通过 WhatsApp 发送'],
  'Chat dengan admin terbuka dengan nama model dan warnanya sudah terisi. Tinggal tekan kirim.': [
    'A chat with our admin opens with the style and colour already filled in. Just tap send.',
    'Perbualan dengan admin dibuka dengan nama model dan warna sudah diisi. Hanya tekan hantar.',
    '与客服的聊天会自动打开，款式和颜色已填好，只需点击发送。'],
  'Admin membalas': ['Our admin replies', 'Admin membalas', '客服回复'],
  'Admin membalas di chat yang sama soal harga, stok, ukuran, pembayaran, dan pengiriman.': [
    'Our admin replies in the same chat about price, stock, size, payment and delivery.',
    'Admin membalas dalam perbualan yang sama tentang harga, stok, saiz, pembayaran dan penghantaran.',
    '客服会在同一聊天中回复价格、库存、尺码、付款和配送事宜。'],
  'Admin siap bantu di chat': ['Our admin is ready to help in the chat', 'Admin sedia membantu dalam chat', '客服随时在聊天中为您服务'],
  'Atasan ikut bentuk badan': ['Tops follow the body', 'Atasan mengikut bentuk badan', '上衣修身剪裁'],
  'Banyak pilihan warna': ['Many colours', 'Pelbagai pilihan warna', '多种颜色可选'],
  'Rok dan celana kulot': ['Skirts and culottes', 'Skirt dan seluar kulot', '半身裙和阔腿裤'],

  // filosofi
  'Filosofi motif': ['The philosophy of motifs', 'Falsafah motif', '花纹寓意'],
  'Setiap goresan': ['Every stroke', 'Setiap goresan', '每一笔'],
  'membawa makna': ['carries meaning', 'membawa makna', '都蕴含深意'],
  'Empat bulatan yang mengelilingi satu titik, seperti buah aren yang dibelah. Melambangkan hati yang bersih, pengendalian diri, dan pemimpin yang menjadi pusat bagi sekitarnya.': [
    'Four ovals circling a single point, like a halved sugar palm fruit. It stands for a pure heart, self-control, and a leader who is the centre for those around them.',
    'Empat bulatan yang mengelilingi satu titik, seperti buah enau yang dibelah. Melambangkan hati yang bersih, kawalan diri, dan pemimpin yang menjadi pusat bagi sekelilingnya.',
    '四个椭圆环绕一个中心点，宛如剖开的糖棕果。象征纯净的心灵、自我克制，以及成为众人核心的领导者。'],
  'Garis miring bersambung tanpa putus, seperti ombak yang terus menghantam karang. Lambang semangat yang tidak pernah padam dan tekad untuk terus memperbaiki diri.': [
    'Unbroken diagonal lines, like waves that keep striking the rocks. A symbol of a spirit that never fades and the resolve to keep improving oneself.',
    'Garis condong bersambung tanpa putus, seperti ombak yang terus menghempas batu karang. Lambang semangat yang tidak pernah padam dan tekad untuk terus memperbaiki diri.',
    '连绵不断的斜纹，犹如不停拍打礁石的海浪。象征永不熄灭的精神，以及不断完善自我的决心。'],
  'Awan berlapis dari pesisir Cirebon, yang teduh dan membawa hujan. Mengajarkan kesabaran: hati yang tetap sejuk dan tidak mudah marah dalam keadaan apa pun.': [
    'Layered clouds from the Cirebon coast, giving shade and bringing rain. It teaches patience: a heart that stays cool and is not easily angered, whatever happens.',
    'Awan berlapis dari pesisir Cirebon yang teduh dan membawa hujan. Mengajar kesabaran: hati yang tetap tenang dan tidak mudah marah dalam apa jua keadaan.',
    '来自井里汶海岸的层层云纹，带来荫凉与雨水。寓意耐心：无论何时都保持心境平和，不轻易动怒。'],

  // keunggulan
  'Nyaman dipakai,': ['Comfortable to wear,', 'Selesa dipakai,', '穿着舒适，'],
  'mudah dipesan': ['easy to order', 'mudah ditempah', '订购便捷'],
  'Katun street ciaji': ['Ciaji street cotton', 'Kapas street ciaji', 'Ciaji 街头棉'],
  'Bahan katun yang jatuh dan mengikuti bentuk badan, adem dipakai seharian.': [
    'A cotton fabric that drapes and follows the body, cool to wear all day.',
    'Kain kapas yang jatuh dan mengikut bentuk badan, sejuk dipakai sepanjang hari.',
    '垂坠贴身的棉质面料，全天穿着清爽透气。'],
  'Pilihan bahan mikro': ['Microfibre option', 'Pilihan kain mikro', '超细纤维款'],
  'Bahan ringan dengan harga lebih ramah, cocok untuk dipakai sehari-hari.': [
    'A light fabric at a friendlier price, great for everyday wear.',
    'Kain ringan dengan harga lebih mesra, sesuai untuk dipakai setiap hari.',
    '轻盈面料，价格更亲民，适合日常穿着。'],
  'Ukuran L dan XL': ['Sizes L and XL', 'Saiz L dan XL', 'L 和 XL 码'],
  'Atasan tersedia dalam ukuran L dan XL. Rok dan celana kulot hadir dalam banyak pilihan warna.': [
    'Tops come in sizes L and XL. Skirts and culottes come in many colours.',
    'Atasan tersedia dalam saiz L dan XL. Skirt dan seluar kulot hadir dalam pelbagai pilihan warna.',
    '上衣有 L 和 XL 码，半身裙和阔腿裤有多种颜色可选。'],
  'Pesan lewat WhatsApp': ['Order on WhatsApp', 'Tempah melalui WhatsApp', '通过 WhatsApp 订购'],
  'Pilih model, tekan tombol pesan, dan admin membalas langsung soal harga, warna, dan pengiriman.': [
    'Choose a style, tap the order button, and our admin replies directly about price, colour and delivery.',
    'Pilih model, tekan butang tempah, dan admin akan membalas terus tentang harga, warna dan penghantaran.',
    '选好款式，点击订购按钮，客服会直接回复价格、颜色和配送事宜。'],

  // testimoni
  'Kata': ['What they', 'Kata', '顾客'],
  'mereka': ['say', 'mereka', '怎么说'],
  'Tempat testimoni pembeli pertama.': ["Space for our first buyer's testimonial.", 'Ruang testimoni pembeli pertama.', '第一位买家评价的位置。'],
  'Tempat testimoni pembeli kedua.': ["Space for our second buyer's testimonial.", 'Ruang testimoni pembeli kedua.', '第二位买家评价的位置。'],
  'Tempat testimoni pembeli ketiga.': ["Space for our third buyer's testimonial.", 'Ruang testimoni pembeli ketiga.', '第三位买家评价的位置。'],
  'Akan diisi dengan kata-kata pembeli asli.': ["It will be filled with real buyers' words.", 'Akan diisi dengan kata-kata pembeli sebenar.', '将填入真实买家的评价。'],

  // kontak
  'Pesan & konsultasi': ['Orders & consultation', 'Tempahan & konsultasi', '订购与咨询'],
  'Temukan batik': ['Find the batik', 'Cari batik', '找到'],
  'yang pas untuk Anda': ['that suits you', 'yang sesuai untuk anda', '适合您的蜡染'],
  'Ceritakan acara, ukuran, atau motif yang Anda inginkan. Kami membalas secara pribadi.': [
    'Tell us the occasion, size or motif you want. We reply personally.',
    'Ceritakan majlis, saiz atau motif yang anda mahu. Kami membalas secara peribadi.',
    '告诉我们场合、尺码或想要的花纹，我们会亲自回复。'],
  'Butuh saran': ['Need advice on a', 'Perlukan cadangan', '需要'],
  'model?': ['style?', 'model?', '款式建议？'],
  'Nama': ['Name', 'Nama', '姓名'],
  'Model yang diminati': ['Style you like', 'Model yang diminati', '感兴趣的款式'],
  'Belum tahu, minta saran': ['Not sure yet, please advise', 'Belum pasti, minta cadangan', '还不确定，请推荐'],
  'Misalnya: untuk kondangan bulan depan, ukuran XL, warna biru': [
    'For example: for a wedding next month, size XL, blue',
    'Contohnya: untuk majlis kahwin bulan depan, saiz XL, warna biru',
    '例如：下个月参加婚礼，XL 码，蓝色'],
  'Kirim lewat WhatsApp': ['Send via WhatsApp', 'Hantar melalui WhatsApp', '通过 WhatsApp 发送'],
  'Kirim lewat Telegram': ['Send via Telegram', 'Hantar melalui Telegram', '通过 Telegram 发送'],
  '{app} (nomor menyusul)': ['{app} (number coming soon)', '{app} (nombor akan menyusul)', '{app}（号码即将公布）'],
  'Nomor {app} belum diisi. Pesan Anda: "{text}"': [
    'The {app} number is not set yet. Your message: "{text}"',
    'Nombor {app} belum diisi. Mesej anda: "{text}"',
    '{app} 号码尚未设置。您的留言："{text}"'],

  // footer
  'Blus, rok, dan celana kulot batik wanita.': ["Women's batik blouses, skirts and culottes.", 'Blaus, skirt dan seluar kulot batik wanita.', '女士蜡染衬衫、半身裙和阔腿裤。'],
};

// Nama produk: [jenis] motif [warna]. Jenis dan warna diterjemahkan, nama motif batik tetap.
const TYPES = [
  ['Celana Kulot Gogon', 'Gogon Culottes', 'Seluar Kulot Gogon', 'Gogon 阔腿裤'],
  ['Rok Payung', 'Umbrella Skirt', 'Skirt Payung', '伞裙'],
  ['Rok Lilit', 'Wrap Skirt', 'Skirt Lilit', '裹身裙'],
  ['Rok KHP', 'KHP Skirt', 'Skirt KHP', 'KHP 裙'],
];
const COLOURS = [
  ['Cokelat Susu', 'Milk Chocolate', 'Coklat Susu', '奶咖色'],
  ['Dusty Pink', 'Dusty Pink', 'Merah Jambu Pudar', '烟粉色'],
  ['Hijau Sage', 'Sage Green', 'Hijau Sage', '鼠尾草绿'],
  ['Biru Muda', 'Light Blue', 'Biru Muda', '浅蓝色'],
  ['Cokelat Tua', 'Dark Brown', 'Coklat Tua', '深棕色'],
  ['Hitam', 'Black', 'Hitam', '黑色'],
  ['Krem', 'Cream', 'Krim', '米色'],
  ['Biru', 'Blue', 'Biru', '蓝色'],
  ['Teal', 'Teal', 'Teal', '青色'],
  ['Merah', 'Red', 'Merah', '红色'],
  ['Olive', 'Olive', 'Zaitun', '橄榄绿'],
  ['Marun', 'Maroon', 'Merah Marun', '酒红色'],
  ['Hijau', 'Green', 'Hijau', '绿色'],
  ['Cokelat', 'Brown', 'Coklat', '棕色'],
  ['Putih', 'White', 'Putih', '白色'],
  ['Pastel', 'Pastel', 'Pastel', '粉彩'],
];
const WORDS = [
  ['Burung dan Daun', 'Bird and Leaf', 'Burung dan Daun', '鸟与叶'],
  ['Burung Hong', 'Phoenix', 'Burung Hong', '凤凰'],
  ['Kontemporer', 'Contemporary', 'Kontemporari', '现代'],
  ['Geometris', 'Geometric', 'Geometri', '几何'],
  ['Etnik', 'Ethnic', 'Etnik', '民族'],
  ['Burung', 'Bird', 'Burung', '鸟'],
  ['Ombak', 'Wave', 'Ombak', '海浪'],
  ['Daun', 'Leaf', 'Daun', '叶'],
  ['Titik', 'Dot', 'Titik', '圆点'],
  ['Kotak', 'Check', 'Petak', '格纹'],
  ['Merak', 'Peacock', 'Merak', '孔雀'],
];

export let lang = 'id';
const listeners = [];

export function t(text, vars = {}) {
  let out = text;
  if (lang !== 'id' && DICT[text]) out = DICT[text][COL[lang]];
  return out.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
}

export function productName(name) {
  if (lang === 'id') return name;
  const c = COL[lang] + 1;
  let rest = name, type = '', colour = '';
  const ty = TYPES.find((x) => rest.startsWith(x[0] + ' ') || rest === x[0]);
  if (ty) { type = ty[c]; rest = rest.slice(ty[0].length).trim(); }
  const co = COLOURS.find((x) => rest.endsWith(' ' + x[0]) || rest === x[0]);
  if (co) { colour = co[c]; rest = rest.slice(0, rest.length - co[0].length).trim(); }
  for (const w of WORDS) rest = rest.replace(new RegExp(`\\b${w[0]}\\b`, 'g'), w[c]);
  // Mandarin: warna di depan dan jenis di belakang (黑色 Ikat 民族); lainnya: jenis motif · warna
  if (lang === 'zh') return [colour, rest, type].filter(Boolean).join(' ');
  return [type, rest].filter(Boolean).join(' ') + (colour ? ` · ${colour}` : '');
}

/** Dipanggil ulang setiap bahasa berganti (untuk teks yang dibuat app.js). */
export function onLanguage(fn) {
  listeners.push(fn);
  fn();
}

// ---- menerjemahkan isi halaman ----
// Teks asli disimpan sekali: simpul teks di `texts`, atribut di data-i18n-<atribut>.
const ATTRS = ['placeholder', 'aria-label', 'alt', 'content'];
const texts = [];
let scanned = false;

function scan() {
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement.closest('script, style, svg, [data-i18n-skip]') ? 2 : 1),
  });
  let n;
  while ((n = walk.nextNode())) {
    const key = n.nodeValue.trim().replace(/\s+/g, ' ');
    if (DICT[key]) texts.push({ node: n, text: n.nodeValue, key });
  }
  for (const a of ATTRS) {
    document.querySelectorAll(`[${a}]`).forEach((el) => {
      const v = el.getAttribute(a);
      if (DICT[v] && !el.closest('[data-i18n-skip]')) el.setAttribute(`data-i18n-${a}`, v);
    });
  }
  scanned = true;
}

function translatePage() {
  if (!scanned) scan();
  for (const o of texts) o.node.nodeValue = o.text.replace(o.key, t(o.key));
  for (const a of ATTRS) {
    document.querySelectorAll(`[data-i18n-${a}]`).forEach((el) => el.setAttribute(a, t(el.getAttribute(`data-i18n-${a}`))));
  }
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
}

// Bahasa awal menurut wilayah pengunjung, dibaca dari zona waktu HP/komputernya
// (tanpa izin lokasi dan tanpa layanan luar). Pilihan di tombol bendera tetap diingat dan menang.
const REGION_TZ = {
  id: ['Asia/Jakarta', 'Asia/Pontianak', 'Asia/Makassar', 'Asia/Jayapura'],
  ms: ['Asia/Kuala_Lumpur', 'Asia/Kuching', 'Asia/Brunei'],
  zh: ['Asia/Shanghai', 'Asia/Urumqi', 'Asia/Chongqing', 'Asia/Harbin', 'Asia/Hong_Kong', 'Asia/Macau', 'Asia/Taipei'],
  en: ['Asia/Singapore'],
};
const REGION_CODE = { ID: 'id', MY: 'ms', BN: 'ms', CN: 'zh', HK: 'zh', MO: 'zh', TW: 'zh', SG: 'en' };

/** Bahasa untuk wilayah: zona waktu dulu, lalu kode wilayah bahasa HP (mis. en-MY), lalu bahasa HP, lalu Inggris. */
export function langForRegion(tz, browserLangs) {
  for (const [code, zones] of Object.entries(REGION_TZ)) if (zones.includes(tz)) return code;
  for (const l of browserLangs) {
    const region = (l.split('-')[1] || '').toUpperCase();
    if (REGION_CODE[region]) return REGION_CODE[region];
  }
  for (const l of browserLangs) {
    const c = l.slice(0, 2).toLowerCase();
    if (c === 'id' || c === 'in') return 'id';
    if (LANGS.some((x) => x.code === c)) return c;
  }
  return 'en';
}

function pickStart() {
  const fromLink = new URLSearchParams(location.search).get('lang');
  const saved = localStorage.getItem('anji-lang');
  for (const c of [fromLink, saved]) if (LANGS.some((l) => l.code === c)) return c;
  let tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* browser lama */ }
  return langForRegion(tz, navigator.languages?.length ? [...navigator.languages] : [navigator.language || '']);
}

export function setLanguage(code) {
  lang = code;
  localStorage.setItem('anji-lang', code);
  translatePage();
  listeners.forEach((fn) => fn());
}

/** Tombol bendera di bar atas (#lang) dan daftar bahasanya. */
export function setupLanguage() {
  lang = pickStart();
  const box = document.querySelector('#lang');
  const btn = box.querySelector('button');
  const list = box.querySelector('ul');
  for (const l of LANGS) {
    const li = document.createElement('li');
    li.innerHTML = '<button type="button" role="menuitemradio"><img alt="" width="22" height="22"><span></span></button>';
    li.querySelector('img').src = `img/bendera/${l.flag}.svg`;
    li.querySelector('span').textContent = l.label;
    li.firstChild.dataset.code = l.code;
    list.append(li);
  }
  const show = () => {
    const l = LANGS.find((x) => x.code === lang);
    btn.querySelector('img').src = `img/bendera/${l.flag}.svg`;
    btn.querySelector('span').textContent = l.short;
    list.querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', b.dataset.code === lang));
  };
  const close = () => { box.classList.remove('open'); btn.setAttribute('aria-expanded', false); };
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = box.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  list.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    setLanguage(b.dataset.code);
    show();
    close();
  });
  document.addEventListener('click', (e) => { if (!box.contains(e.target)) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  translatePage();
  show();
}
