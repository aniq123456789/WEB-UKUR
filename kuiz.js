/* =========================================================
   NOTA UKUR — Kuiz (kuiz.js)
   Format soalan: { s: soalan, p: [pilihan], j: indeks jawapan, h: penerangan }
   ========================================================= */

(function () {
  "use strict";

  const BANK_SOALAN = [
    { s: "Bering garisan ialah 75°. Apakah bering belakangnya?", p: ["105°", "255°", "285°", "165°"], j: 1, h: "Bering belakang = 75° + 180° = 255°." },
    { s: "Jumlah sudut dalam bagi trabas tertutup 6 sisi ialah…", p: ["540°", "720°", "900°", "1080°"], j: 1, h: "(n − 2) × 180° = 4 × 180° = 720°." },
    { s: "Latit sesuatu garisan dikira menggunakan formula…", p: ["Jarak × sin bering", "Jarak × kos bering", "Jarak × tan bering", "Jarak ÷ kos bering"], j: 1, h: "Latit = jarak × kos bering; dipat = jarak × sin bering." },
    { s: "Dalam ukur aras, bacaan pertama selepas alat didirikan ialah…", p: ["Pandangan hadapan (FS)", "Pandangan antara (IS)", "Pandangan belakang (BS)", "Titik pindah"], j: 2, h: "BS ialah bacaan pertama selepas alat didirikan." },
    { s: "Semakan aritmetik kaedah naik-turun ialah…", p: ["ΣBS + ΣFS = ΣNaik", "ΣBS − ΣFS = ΣNaik − ΣTurun", "ΣIS = ΣFS", "ΣNaik = ΣTurun"], j: 1, h: "ΣBS − ΣFS = ΣNaik − ΣTurun = RL akhir − RL awal." },
    { s: "Skala 1:1000 bermaksud 1 cm di pelan bersamaan…", p: ["1 m", "10 m", "100 m", "1 km"], j: 1, h: "1 cm × 1000 = 1000 cm = 10 m." },
    { s: "Datum geosentrik kebangsaan Malaysia ialah…", p: ["WGS72", "Kertau 1948", "GDM2000", "Everest 1830"], j: 2, h: "GDM2000 (Geocentric Datum of Malaysia 2000)." },
    { s: "Unjuran yang lazim digunakan untuk ukur kadaster di Semenanjung Malaysia ialah…", p: ["UTM", "Cassini-Soldner", "Mercator", "Lambert"], j: 1, h: "Cassini-Soldner digunakan untuk kadaster; RSO untuk pemetaan." },
    { s: "Status penyelesaian RTK yang sepatutnya digunakan untuk merekod titik ukur ialah…", p: ["Autonomous", "DGPS", "Float", "Fixed"], j: 3, h: "Penyelesaian FIXED memberikan ketepatan sentimeter." },
    { s: "Ralat yang mengikut corak tertentu dan boleh diperbetulkan dipanggil…", p: ["Kesilapan kasar", "Ralat sistematik", "Ralat rawak", "Ralat mutlak"], j: 1, h: "Ralat sistematik, contohnya pita terlalu panjang." },
    { s: "1 ekar bersamaan dengan lebih kurang…", p: ["1,000 m²", "4,047 m²", "10,000 m²", "2,471 m²"], j: 1, h: "1 ekar = 4,046.856 m²." },
    { s: "Garisan kontur yang rapat menunjukkan…", p: ["Kawasan rata", "Cerun curam", "Lembah", "Kawasan berair"], j: 1, h: "Kontur rapat = cerun curam." },
    { s: "Nilai PDOP yang baik ialah…", p: ["Tinggi", "Rendah", "Sifar mutlak", "Negatif"], j: 1, h: "PDOP rendah menunjukkan geometri satelit kukuh." },
    { s: "NDVI digunakan terutamanya untuk menilai…", p: ["Ketinggian bangunan", "Kesihatan tumbuhan", "Kedalaman laut", "Suhu tanah"], j: 1, h: "NDVI = (NIR − Merah)/(NIR + Merah) untuk tumbuhan." },
    { s: "Kaedah pelarasan trabas yang mengagihkan tikaian mengikut nisbah panjang garisan ialah…", p: ["Kaedah Transit", "Kaedah Bowditch", "Kaedah Simpson", "Kaedah Trapezoid"], j: 1, h: "Kaedah Bowditch (kompas)." },
    { s: "Badan yang mengawal selia Juruukur Tanah Berlesen di Malaysia ialah…", p: ["JKR", "LJT", "CIDB", "PAM"], j: 1, h: "Lembaga Jurukur Tanah (LJT)." },
    { s: "Bering 135° dalam bentuk bering sukuan ialah…", p: ["U 45° T", "S 45° T", "S 45° B", "U 45° B"], j: 1, h: "Sukuan II: S (180° − 135°) T = S 45° T." },
    { s: "Teknologi yang boleh menembusi celah kanopi pokok untuk mendapatkan permukaan tanah ialah…", p: ["Imej satelit optik", "LiDAR", "Kompas", "Alat aras"], j: 1, h: "Denyutan LiDAR boleh sampai ke tanah melalui celah daun." },
  ];

  const BILANGAN = 10;
  const borang = document.getElementById("borangKuiz");
  const markah = document.getElementById("markahKuiz");
  let semasa = [];

  const kocok = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const k = Math.floor(Math.random() * (i + 1));
      [a[i], a[k]] = [a[k], a[i]];
    }
    return a;
  };

  function binaKuiz() {
    semasa = kocok(BANK_SOALAN).slice(0, BILANGAN);
    borang.replaceChildren();
    markah.style.display = "none";
    semasa.forEach((q, i) => {
      const kad = document.createElement("div");
      kad.className = "kad soalan";
      const h = document.createElement("h3");
      h.textContent = `${i + 1}. ${q.s}`;
      const pilihan = document.createElement("div");
      pilihan.className = "pilihan";
      q.p.forEach((teks, k) => {
        const label = document.createElement("label");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "s" + i;
        input.value = k;
        label.append(input, document.createTextNode(teks));
        pilihan.appendChild(label);
      });
      const penerangan = document.createElement("p");
      penerangan.className = "penerangan";
      penerangan.hidden = true;
      penerangan.textContent = "💡 " + q.h;
      kad.append(h, pilihan, penerangan);
      borang.appendChild(kad);
    });
    window.scrollTo({ top: 0 });
  }

  function semak() {
    let betul = 0;
    semasa.forEach((q, i) => {
      const dipilih = borang.querySelector(`input[name="s${i}"]:checked`);
      const label = borang.querySelectorAll(`input[name="s${i}"]`);
      label.forEach((inp) => {
        const l = inp.parentElement;
        l.classList.remove("betul", "salah");
        if (Number(inp.value) === q.j) l.classList.add("betul");
        else if (inp.checked) l.classList.add("salah");
      });
      if (dipilih && Number(dipilih.value) === q.j) betul++;
      borang.querySelectorAll(".penerangan")[i].hidden = false;
    });
    const peratus = Math.round((betul / semasa.length) * 100);
    const komen = peratus >= 80 ? "Cemerlang! 🎉" : peratus >= 50 ? "Bagus, teruskan belajar! 👍" : "Cuba baca semula nota di halaman Panduan. 📘";
    markah.textContent = `Markah anda: ${betul} / ${semasa.length} (${peratus}%) — ${komen}`;
    markah.style.display = "block";
    markah.scrollIntoView({ block: "center" });
  }

  document.getElementById("hantarKuiz").addEventListener("click", semak);
  document.getElementById("ulangKuiz").addEventListener("click", binaKuiz);
  binaKuiz();
})();
