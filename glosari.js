/* =========================================================
   NOTA UKUR — Glosari (glosari.js)
   Tambah istilah baru dalam senarai ISTILAH di bawah.
   ========================================================= */

(function () {
  "use strict";

  const ISTILAH = [
    ["Alat aras", "Level", "Alat yang menghasilkan garisan kolimatan mendatar untuk menentukan beza tinggi."],
    ["Aras Laut Min", "Mean Sea Level (MSL)", "Purata paras laut dalam tempoh panjang; datum rujukan ketinggian."],
    ["Awan titik", "Point cloud", "Himpunan titik 3D yang dihasilkan oleh LiDAR atau fotogrametri."],
    ["Batu aras", "Bench Mark (BM)", "Tanda kekal yang ketinggiannya diketahui berbanding datum."],
    ["Bering", "Bearing", "Sudut mendatar garisan diukur ikut arah jam dari arah Utara rujukan."],
    ["Bering belakang", "Back bearing", "Bering arah bertentangan; bering depan ± 180°."],
    ["Bowditch", "Bowditch / Compass rule", "Kaedah pelarasan trabas yang mengagihkan tikaian mengikut nisbah jarak garisan."],
    ["Buku kerja luar", "Field book", "Buku rekod cerapan dan lakaran di lapangan."],
    ["Cassini-Soldner", "Cassini-Soldner projection", "Unjuran peta yang digunakan bagi ukur kadaster di Semenanjung Malaysia."],
    ["Cerapan", "Observation", "Bacaan atau ukuran yang diambil di lapangan."],
    ["Datum", "Datum", "Rujukan asas bagi koordinat atau ketinggian."],
    ["DEM", "Digital Elevation Model", "Model digital ketinggian permukaan bumi dalam bentuk grid."],
    ["Dipat", "Departure", "Komponen Timur-Barat sesuatu garisan; jarak × sin bering."],
    ["EDM", "Electronic Distance Measurement", "Pengukuran jarak secara elektronik menggunakan gelombang cahaya/inframerah."],
    ["Elipsoid", "Ellipsoid", "Model matematik bentuk bumi, cth. GRS80 dan WGS84."],
    ["Fotogrametri", "Photogrammetry", "Sains membuat ukuran tepat daripada gambar."],
    ["GCP", "Ground Control Point", "Titik kawalan bumi yang koordinatnya diketahui, untuk merujuk imej udara."],
    ["GDM2000", "Geocentric Datum of Malaysia 2000", "Datum geosentrik kebangsaan Malaysia berasaskan elipsoid GRS80."],
    ["Geoid", "Geoid", "Permukaan sama upaya graviti yang menghampiri aras laut min."],
    ["GIS", "Geographic Information System", "Sistem untuk menyimpan, menganalisis dan memaparkan data geospatial."],
    ["GNSS", "Global Navigation Satellite System", "Sistem satelit navigasi global: GPS, GLONASS, Galileo, BeiDou."],
    ["GSD", "Ground Sampling Distance", "Saiz satu piksel imej di permukaan bumi."],
    ["HPC", "Height of Plane of Collimation", "Ketinggian garisan kolimatan; RL + BS."],
    ["Juruukur Tanah Berlesen", "Licensed Land Surveyor", "Juruukur swasta berdaftar dengan LJT yang dibenarkan menjalankan ukur kadaster."],
    ["Kadaster", "Cadastre", "Rekod rasmi sempadan dan pemilikan tanah."],
    ["Kejituan", "Accuracy", "Sejauh mana ukuran hampir dengan nilai sebenar."],
    ["Kepersisan", "Precision", "Sejauh mana ukuran berulang hampir antara satu sama lain."],
    ["Kolimatan", "Collimation", "Garisan pandangan teleskop alat ukur."],
    ["Kontur", "Contour", "Garisan yang menyambungkan titik-titik sama tinggi."],
    ["Latit", "Latitude (of a line)", "Komponen Utara-Selatan sesuatu garisan; jarak × kos bering."],
    ["LiDAR", "Light Detection and Ranging", "Teknologi pengimbasan laser untuk menghasilkan awan titik 3D."],
    ["MyRTKnet", "Malaysia RTK GNSS Network", "Rangkaian stesen rujukan GNSS berterusan JUPEM untuk pembetulan RTK."],
    ["Naik-Turun", "Rise and Fall", "Kaedah hitungan buku aras berdasarkan beza bacaan berturutan."],
    ["Ortofoto", "Orthophoto", "Imej udara yang telah diperbetulkan geometrinya supaya berskala seragam."],
    ["Pandangan belakang", "Backsight (BS)", "Bacaan staf pertama selepas alat didirikan."],
    ["Pandangan hadapan", "Foresight (FS)", "Bacaan staf terakhir sebelum alat dipindahkan."],
    ["Pandangan antara", "Intermediate sight (IS)", "Bacaan staf antara BS dan FS."],
    ["PDOP", "Position Dilution of Precision", "Penunjuk kekuatan geometri satelit; nilai rendah lebih baik."],
    ["Pelan Akui", "Certified Plan (CP)", "Pelan ukur kadaster rasmi yang diluluskan untuk hakmilik."],
    ["Pemancangan", "Setting out", "Memindahkan kedudukan reka bentuk dari pelan ke lapangan."],
    ["Penderiaan jauh", "Remote sensing", "Perolehan maklumat objek tanpa sentuhan fizikal, cth. melalui satelit."],
    ["Prisma", "Prism / Reflector", "Pemantul isyarat EDM untuk total station."],
    ["RL", "Reduced Level", "Ketinggian terlaras sesuatu titik berbanding datum."],
    ["RSO", "Rectified Skew Orthomorphic", "Unjuran peta yang digunakan untuk pemetaan topografi di Malaysia."],
    ["RTK", "Real Time Kinematic", "Kaedah GNSS dengan pembetulan masa nyata untuk ketepatan sentimeter."],
    ["Sela kontur", "Contour interval", "Beza tinggi antara dua garisan kontur bersebelahan."],
    ["Serongan magnet", "Magnetic declination", "Sudut antara Utara Benar dan Utara Magnet."],
    ["Skala", "Scale", "Nisbah jarak di pelan kepada jarak sebenar di bumi."],
    ["Staf", "Levelling staff", "Batang berskala yang dibaca melalui alat aras."],
    ["Tanda sempadan", "Boundary mark", "Tanda fizikal di penjuru lot tanah."],
    ["Teodolit", "Theodolite", "Alat untuk mengukur sudut mendatar dan tegak."],
    ["Tikaian", "Misclosure", "Perbezaan antara nilai dicerap dengan nilai sepatutnya."],
    ["Titik pindah", "Change point / Turning point", "Titik aras yang mempunyai bacaan FS dan BS."],
    ["Total station", "Total station", "Alat elektronik yang mengukur sudut dan jarak serentak."],
    ["Trabas", "Traverse", "Siri garisan bersambung yang bering dan jaraknya diukur."],
    ["Unjuran peta", "Map projection", "Kaedah matematik memindahkan permukaan bumi melengkung ke satah."],
    ["Ukur aras", "Levelling", "Proses menentukan beza tinggi antara titik-titik."],
    ["Ukur topografi", "Topographic survey", "Ukur untuk merekod butiran dan bentuk muka bumi."],
  ];

  const senarai = document.getElementById("senaraiIstilah");
  const cari = document.getElementById("cariIstilah");
  const hurufNav = document.getElementById("hurufNav");
  const bilangan = document.getElementById("bilangan");

  ISTILAH.sort((a, b) => a[0].localeCompare(b[0], "ms"));

  function papar(penapis = "") {
    const p = penapis.trim().toLowerCase();
    const tapis = ISTILAH.filter(([ms, en, def]) =>
      !p || ms.toLowerCase().includes(p) || en.toLowerCase().includes(p) || def.toLowerCase().includes(p)
    );
    senarai.replaceChildren();
    let hurufSebelum = "";
    tapis.forEach(([ms, en, def]) => {
      const huruf = ms[0].toUpperCase();
      const div = document.createElement("div");
      div.className = "istilah";
      if (huruf !== hurufSebelum) { div.id = "huruf-" + huruf; hurufSebelum = huruf; }
      const dt = document.createElement("dt");
      dt.textContent = ms + " ";
      const span = document.createElement("span");
      span.textContent = "(" + en + ")";
      dt.appendChild(span);
      const dd = document.createElement("dd");
      dd.textContent = def;
      div.append(dt, dd);
      senarai.appendChild(div);
    });
    bilangan.textContent = `${tapis.length} istilah`;
  }

  const hurufAda = [...new Set(ISTILAH.map((i) => i[0][0].toUpperCase()))];
  hurufNav.innerHTML = hurufAda.map((h) => `<a href="#huruf-${h}">${h}</a>`).join("");
  hurufNav.addEventListener("click", () => { cari.value = ""; papar(); });

  cari.addEventListener("input", () => papar(cari.value));
  papar();
})();
