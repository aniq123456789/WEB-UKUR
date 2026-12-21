# Nota Ukur — Laman Web Panduan Ukur Tanah & Geomatik

Laman web statik (HTML, CSS, JavaScript biasa) dalam Bahasa Melayu. Tiada pelayan atau pangkalan data diperlukan.

## Struktur fail

```
web-nota-ukur/
├── index.html        Halaman utama
├── panduan.html      Panduan ukur tanah (12 bab)
├── geomatik.html     Geodesi, GNSS, GIS, penderiaan jauh, dron, LiDAR
├── kalkulator.html   8 kalkulator ukur
├── glosari.html      Glosari istilah BM–BI dengan carian
├── kuiz.html         Kuiz rawak dengan penerangan jawapan
├── hubungi.html      Borang hubungi (mailto) + soalan lazim
├── css/style.css     Gaya (tema cerah & gelap, responsif)
└── js/
    ├── main.js       Menu, pengepala/kaki laman, tema, tab
    ├── kalkulator.js Fungsi hitungan ukur
    ├── glosari.js    Data & carian glosari
    └── kuiz.js       Bank soalan kuiz
```

## Cara buka

1. Ekstrak fail zip.
2. Klik dua kali `index.html` untuk buka dalam pelayar (Chrome, Edge, Firefox).

## Cara terbitkan di internet (percuma)

- **GitHub Pages**: muat naik folder ke repositori GitHub → Settings → Pages → pilih cawangan `main`.
- **Netlify**: seret dan lepas folder ke https://app.netlify.com/drop
- **Vercel / Cloudflare Pages**: sambungkan repositori GitHub.

## Cara ubah suai

| Mahu ubah | Fail |
|---|---|
| Menu & kaki laman | `js/main.js` (senarai `MENU`) |
| Warna tema | `css/style.css` (bahagian `:root`) |
| Tambah istilah glosari | `js/glosari.js` (senarai `ISTILAH`) |
| Tambah soalan kuiz | `js/kuiz.js` (senarai `BANK_SOALAN`) |
| E-mel borang hubungi | `hubungi.html` (`EMEL_PENERIMA`) |

## Kalkulator yang disediakan

1. Penukaran DMS ⇄ darjah perpuluhan
2. Bering & jarak antara dua koordinat (hitungan songsang)
3. Koordinat titik baru dari bering & jarak
4. Keluasan lot dari koordinat (m², hektar, ekar, kaki²)
5. Pelarasan trabas kaedah Bowditch (tertutup / terikat)
6. Buku aras — Naik-Turun & HPC dengan semakan dan had tikaian
7. Penukaran unit panjang & keluasan (termasuk rantai, ekar)
8. Kecerunan (%, nisbah, sudut)

> Kandungan untuk tujuan pendidikan. Untuk kerja ukur rasmi, rujuk JUPEM atau Juruukur Tanah Berlesen.
