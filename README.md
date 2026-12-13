# Website batik Anji Collection

Halaman statis: `index.html`, `style.css`, `app.js`, tanpa build.

- Nama brand, nomor WhatsApp dan Telegram: ubah di `config.js`.
- Produk: daftar `PRODUCTS` di `app.js` (jenis, nama motif, bahan; harga 0 = "Tanya harga"). Foto asli di `foto/` (dari WhatsApp), versi web di `img/produk/`.
- Testimoni: masih tempat kosong di `index.html` (`#testimoni`); isi hanya dengan kata-kata pembeli asli.
- Coba di komputer: `python3 -m http.server 3055 --directory .` lalu buka http://127.0.0.1:3055

Belum di-deploy ke mana pun.
- Foto web dibuat ulang dari foto asli:
  1. `swiftc -O scripts/potong-latar.swift -o /tmp/potong-latar` lalu `/tmp/potong-latar foto/foto-01.jpg potongan.png` (buang latar, Vision bawaan macOS, tanpa internet); untuk kolase: `/tmp/potong-latar --satu-satu foto/foto-19.jpg awalan` (tiap celana/rok jadi file sendiri).
  2. `python scripts/susun-foto.py atasan|bawahan potongan.png img/produk/nama.jpg` (latar kawung hitam-emas untuk atasan, latar soga dengan gapura dan parang untuk celana dan rok; butuh Pillow).
- Potongan tanpa latar yang dipakai sekarang ada di `foto/potongan/` (b01–b18 atasan, f19-1 … f32-5 celana dan rok), jadi latar bisa diubah lagi tanpa memotong ulang.
- Bahasa: Indonesia, Melayu, Inggris, Mandarin (`i18n.js`, kamus `DICT` dengan kalimat Indonesia sebagai kunci: [en, ms, zh]). Teks baru di halaman perlu ditambah di `DICT`. Nama produk diterjemahkan jenis dan warnanya saja (`TYPES`, `COLOURS`, `WORDS`); nama motif batik tetap. Pesan WhatsApp ke admin selalu bahasa Indonesia. Bahasa awal mengikuti wilayah pengunjung (zona waktu HP: Indonesia → Indonesia, Malaysia/Brunei → Melayu, China/Hong Kong/Taiwan/Makau → Mandarin, Singapura dan wilayah lain → Inggris; `langForRegion`), tanpa izin lokasi. Pilihan di tombol bendera disimpan di `anji-lang` dan menang; link bisa memilih bahasa dengan `?lang=ms|en|zh`. Bendera di `img/bendera/` (id, cn, gb dari flag-icons, MIT; my digambar sendiri).

## Logo

Logo resmi toko (kiriman WA Najib, 13 Des 2026) dipakai di website: `img/logo-lambang.png` (lambang AC, di bar atas) dan `img/logo-anji.png` (logo utuh, di footer), dipotong dari gambar asli di `asal/` (tidak ikut di repo) dengan `scripts/logo-wa.py asal/logo-wa-najib.webp img`; ikon tab dibuat dari lambangnya oleh `scripts/favicon.py img` (jalankan sebelum lambangnya diperkecil).

Logo rancangan lama (tidak dipakai lagi): `logo/logo-anji-gelap.png` (latar gelap) dan `logo/logo-anji-bening.png` (latar transparan), 2000×2000.
Sumbernya `scripts/logo.py`, yang menulis `logo/logo-anji.html`. Untuk membuat PNG-nya lagi, jalankan server lokal di port 3055 lalu:
`"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --window-size=1000,1000 --force-device-scale-factor=2 --virtual-time-budget=6000 --screenshot=logo/logo-anji-gelap.png http://127.0.0.1:3055/logo/logo-anji.html`
(tambah `--default-background-color=00000000` dan `?bening` di alamatnya untuk versi transparan).
