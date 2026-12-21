/* =========================================================
   NOTA UKUR — Kalkulator ukur (kalkulator.js)
   Fungsi pengiraan tulen di bahagian atas; sambungan ke
   borang (DOM) di bahagian bawah.
   ========================================================= */

(function (global) {
  "use strict";

  const RAD = Math.PI / 180;

  // ---------------------------------------------------------
  // Fungsi asas sudut
  // ---------------------------------------------------------

  /** Tukar teks DMS ("45 30 15", "45°30'15\"", "45-30-15") kepada darjah perpuluhan. */
  function dmsKeDarjah(teks) {
    const s = String(teks).trim();
    if (!s) throw new Error("Sudut kosong.");
    const negatif = s.startsWith("-");
    const nombor = s.match(/\d+(\.\d+)?/g);
    if (!nombor) throw new Error(`Sudut tidak sah: "${teks}"`);
    const [d = 0, m = 0, sa = 0] = nombor.map(Number);
    if (m >= 60 || sa >= 60) throw new Error(`Minit/saat mesti kurang daripada 60: "${teks}"`);
    const nilai = d + m / 60 + sa / 3600;
    return negatif ? -nilai : nilai;
  }

  /** Tukar darjah perpuluhan kepada teks DMS, cth. 45° 30′ 15.0″ */
  function darjahKeDms(darjah, tpSaat = 1) {
    const negatif = darjah < 0;
    let x = Math.abs(darjah);
    let d = Math.floor(x);
    let m = Math.floor((x - d) * 60);
    let s = +(((x - d) * 60 - m) * 60).toFixed(tpSaat);
    if (s >= 60) { s = 0; m += 1; }
    if (m >= 60) { m = 0; d += 1; }
    const dd = String(d);
    const mm = String(m).padStart(2, "0");
    const ss = s.toFixed(tpSaat).padStart(tpSaat ? 3 + tpSaat : 2, "0");
    return `${negatif ? "-" : ""}${dd}° ${mm}′ ${ss}″`;
  }

  /** Normalkan bering ke julat 0–360. */
  function normal360(b) {
    return ((b % 360) + 360) % 360;
  }

  /** Bering bulatan penuh → bering sukuan. */
  function beringSukuan(b) {
    b = normal360(b);
    if (b <= 90) return `U ${darjahKeDms(b, 0)} T`;
    if (b <= 180) return `S ${darjahKeDms(180 - b, 0)} T`;
    if (b <= 270) return `S ${darjahKeDms(b - 180, 0)} B`;
    return `U ${darjahKeDms(360 - b, 0)} B`;
  }

  // ---------------------------------------------------------
  // Hitungan koordinat
  // ---------------------------------------------------------

  /** Hitungan songsang: bering & jarak dari A ke B. */
  function beringJarak(u1, t1, u2, t2) {
    const dU = u2 - u1;
    const dT = t2 - t1;
    const jarak = Math.hypot(dU, dT);
    if (jarak === 0) throw new Error("Kedua-dua titik adalah sama.");
    const bering = normal360(Math.atan2(dT, dU) / RAD);
    return { dU, dT, jarak, bering };
  }

  /** Latit & dipat dari bering (darjah) dan jarak. */
  function latitDipat(bering, jarak) {
    return { latit: jarak * Math.cos(bering * RAD), dipat: jarak * Math.sin(bering * RAD) };
  }

  /** Keluasan & perimeter poligon dari senarai {u, t} (formula tali kasut). */
  function keluasan(titik) {
    if (titik.length < 3) throw new Error("Sekurang-kurangnya 3 titik diperlukan.");
    let jumlah = 0;
    let perimeter = 0;
    for (let i = 0; i < titik.length; i++) {
      const a = titik[i];
      const b = titik[(i + 1) % titik.length];
      jumlah += a.t * b.u - b.t * a.u;
      perimeter += Math.hypot(b.u - a.u, b.t - a.t);
    }
    return { luas: Math.abs(jumlah) / 2, perimeter };
  }

  /**
   * Pelarasan trabas kaedah Bowditch.
   * garisan: [{bering (darjah), jarak}], mula: {u, t}, akhir: {u, t} atau null (tertutup).
   */
  function bowditch(garisan, mula, akhir) {
    if (!garisan.length) throw new Error("Tiada garisan trabas.");
    const sasaran = akhir || mula;
    let jumJarak = 0;
    let jumLatit = 0;
    let jumDipat = 0;
    const baris = garisan.map((g) => {
      const { latit, dipat } = latitDipat(g.bering, g.jarak);
      jumJarak += g.jarak;
      jumLatit += latit;
      jumDipat += dipat;
      return { ...g, latit, dipat };
    });
    const salahU = mula.u + jumLatit - sasaran.u;
    const salahT = mula.t + jumDipat - sasaran.t;
    const tikaian = Math.hypot(salahU, salahT);
    const ketepatan = tikaian > 0 ? jumJarak / tikaian : Infinity;

    let u = mula.u;
    let t = mula.t;
    baris.forEach((r) => {
      r.pbLatit = -salahU * (r.jarak / jumJarak);
      r.pbDipat = -salahT * (r.jarak / jumJarak);
      u += r.latit + r.pbLatit;
      t += r.dipat + r.pbDipat;
      r.u = u;
      r.t = t;
    });
    return {
      baris, jumJarak, jumLatit, jumDipat, salahU, salahT, tikaian, ketepatan,
      beringTikaian: tikaian > 0 ? normal360(Math.atan2(salahT, salahU) / RAD) : 0,
    };
  }

  /**
   * Buku aras. bacaan: [{bs, is, fs, catatan}] (nilai null jika kosong).
   * Mengira RL dengan kaedah Naik-Turun dan HPC serta semakan aritmetik.
   */
  function bukuAras(bacaan, rlAwal) {
    if (!bacaan.length) throw new Error("Tiada bacaan.");
    if (bacaan[0].bs == null) throw new Error("Baris pertama mesti mempunyai bacaan BS.");
    const hasil = [];
    let rl = rlAwal;
    let hpc = null;
    let sebelum = null;
    let jumBS = 0, jumFS = 0, jumNaik = 0, jumTurun = 0;

    bacaan.forEach((b, i) => {
      const semasa = b.is != null ? b.is : b.fs; // bacaan ke titik ini
      const r = { ...b, naik: null, turun: null, hpc: null, rl: null };
      if (i === 0) {
        r.rl = rl;
      } else {
        if (semasa == null) throw new Error(`Baris ${i + 1}: perlukan IS atau FS.`);
        const beza = sebelum - semasa;
        if (beza >= 0) { r.naik = beza; jumNaik += beza; } else { r.turun = -beza; jumTurun += -beza; }
        rl = rl + beza;
        r.rl = rl;
        // semakan HPC
        r.rlHpc = hpc - semasa;
      }
      if (b.fs != null && i > 0) jumFS += b.fs;
      if (b.bs != null) {
        jumBS += b.bs;
        hpc = rl + b.bs;
        r.hpc = hpc;
        sebelum = b.bs;
      } else {
        sebelum = semasa;
      }
      hasil.push(r);
    });

    if (bacaan[bacaan.length - 1].fs == null) throw new Error("Baris terakhir mesti mempunyai bacaan FS.");
    return { hasil, jumBS, jumFS, jumNaik, jumTurun, rlAkhir: rl, rlAwal };
  }

  // ---------------------------------------------------------
  // Pembantu input
  // ---------------------------------------------------------
  function nomborAtauNull(s) {
    const x = String(s ?? "").trim();
    if (x === "") return null;
    const n = Number(x);
    if (!isFinite(n)) throw new Error(`Nombor tidak sah: "${x}"`);
    return n;
  }
  function barisTeks(teks) {
    return teks.split(/\r?\n/).map((b) => b.trim()).filter((b) => b && !b.startsWith("#"));
  }
  const f3 = (n) => (n == null ? "" : (Math.abs(n) < 0.0005 ? 0 : n).toFixed(3));
  const pad = (s, n) => String(s).padStart(n);

  const Kira = {
    dmsKeDarjah, darjahKeDms, normal360, beringSukuan, beringJarak,
    latitDipat, keluasan, bowditch, bukuAras, nomborAtauNull, barisTeks,
  };

  // Eksport untuk ujian (Node) atau pelayar
  if (typeof module !== "undefined" && module.exports) module.exports = Kira;
  global.UkurKira = Kira;

  if (typeof document === "undefined") return;

  // ---------------------------------------------------------
  // Sambungan ke borang
  // ---------------------------------------------------------
  const $ = (id) => document.getElementById(id);
  const nilai = (id) => {
    const n = nomborAtauNull($(id).value);
    if (n == null) throw new Error("Sila isi semua medan yang diperlukan.");
    return n;
  };

  function sambung(butangId, hasilId, fungsi) {
    const butang = $(butangId);
    if (!butang) return;
    const jalan = () => {
      const kotak = $(hasilId);
      try {
        kotak.textContent = fungsi();
        kotak.classList.remove("ralat");
      } catch (e) {
        kotak.textContent = "Ralat: " + e.message;
        kotak.classList.add("ralat");
      }
    };
    butang.addEventListener("click", jalan);
  }

  // DMS
  sambung("dmsKira", "dmsHasil", () => {
    const d = dmsKeDarjah($("dmsInput").value);
    return `Darjah perpuluhan : ${d.toFixed(6)}°\nRadian            : ${(d * RAD).toFixed(8)}`;
  });
  sambung("dekKira", "dekHasil", () => {
    const d = nilai("dekInput");
    return `DMS : ${darjahKeDms(d, 2)}`;
  });

  // Bering & jarak
  sambung("beringKira", "beringHasil", () => {
    const r = beringJarak(nilai("bU1"), nilai("bT1"), nilai("bU2"), nilai("bT2"));
    return [
      `ΔU (latit)        : ${f3(r.dU)} m`,
      `ΔT (dipat)        : ${f3(r.dT)} m`,
      `Jarak             : ${f3(r.jarak)} m`,
      `Bering A→B        : ${darjahKeDms(r.bering)}  (${r.bering.toFixed(6)}°)`,
      `Bering sukuan     : ${beringSukuan(r.bering)}`,
      `Bering B→A        : ${darjahKeDms(normal360(r.bering + 180))}`,
    ].join("\n");
  });

  // Koordinat baru
  sambung("koordKira", "koordHasil", () => {
    const b = dmsKeDarjah($("kB").value);
    const j = nilai("kJ");
    const { latit, dipat } = latitDipat(b, j);
    return [
      `Latit (ΔU) : ${f3(latit)} m`,
      `Dipat (ΔT) : ${f3(dipat)} m`,
      `Utara baru : ${f3(nilai("kU") + latit)} m`,
      `Timur baru : ${f3(nilai("kT") + dipat)} m`,
    ].join("\n");
  });

  // Keluasan
  sambung("luasKira", "luasHasil", () => {
    const titik = barisTeks($("luasInput").value).map((b, i) => {
      const [u, t] = b.split(/[,;\s]+/).map(Number);
      if (!isFinite(u) || !isFinite(t)) throw new Error(`Baris ${i + 1} tidak sah: "${b}"`);
      return { u, t };
    });
    const { luas, perimeter } = keluasan(titik);
    return [
      `Bilangan titik : ${titik.length}`,
      `Perimeter      : ${f3(perimeter)} m`,
      `Keluasan       : ${luas.toFixed(3)} m²`,
      `               : ${(luas / 10000).toFixed(4)} hektar`,
      `               : ${(luas / 4046.8564224).toFixed(4)} ekar`,
      `               : ${(luas / 0.09290304).toFixed(2)} kaki persegi`,
    ].join("\n");
  });

  // Trabas
  sambung("trabasKira", "trabasHasil", () => {
    const garisan = barisTeks($("trabasInput").value).map((b, i) => {
      const bahagian = b.split(",");
      if (bahagian.length < 2) throw new Error(`Baris ${i + 1}: format "Bering, Jarak".`);
      const jarak = Number(bahagian[1]);
      if (!(jarak > 0)) throw new Error(`Baris ${i + 1}: jarak tidak sah.`);
      return { bering: dmsKeDarjah(bahagian[0]), jarak };
    });
    const mula = { u: nilai("tU0"), t: nilai("tT0") };
    const uA = nomborAtauNull($("tUA").value);
    const tA = nomborAtauNull($("tTA").value);
    if ((uA == null) !== (tA == null)) throw new Error("Isi kedua-dua koordinat akhir atau biarkan kedua-duanya kosong.");
    const akhir = uA == null ? null : { u: uA, t: tA };
    const r = bowditch(garisan, mula, akhir);

    const kepala = `${pad("Grs", 3)} ${pad("Bering", 16)} ${pad("Jarak", 10)} ${pad("Latit", 10)} ${pad("Dipat", 10)} ${pad("PbL", 7)} ${pad("PbD", 7)} ${pad("Utara", 12)} ${pad("Timur", 12)}`;
    const garis = "-".repeat(kepala.length);
    const barisJadual = r.baris.map((x, i) =>
      `${pad(i + 1, 3)} ${pad(darjahKeDms(x.bering, 0), 16)} ${pad(f3(x.jarak), 10)} ${pad(f3(x.latit), 10)} ${pad(f3(x.dipat), 10)} ${pad(f3(x.pbLatit), 7)} ${pad(f3(x.pbDipat), 7)} ${pad(f3(x.u), 12)} ${pad(f3(x.t), 12)}`
    );
    return [
      `Jenis trabas     : ${akhir ? "Terikat" : "Tertutup"}`,
      `Jumlah jarak     : ${f3(r.jumJarak)} m`,
      `Salah latit      : ${f3(r.salahU)} m`,
      `Salah dipat      : ${f3(r.salahT)} m`,
      `Tikaian lurus    : ${f3(r.tikaian)} m  (bering ${darjahKeDms(r.beringTikaian, 0)})`,
      `Ketepatan        : ${isFinite(r.ketepatan) ? "1 : " + Math.round(r.ketepatan).toLocaleString("ms-MY") : "sempurna (tiada tikaian)"}`,
      "",
      kepala, garis, ...barisJadual,
    ].join("\n");
  });

  // Aras
  sambung("arasKira", "arasHasil", () => {
    const bacaan = barisTeks($("arasInput").value).map((b) => {
      const [bs, is, fs, ...cat] = b.split(",");
      return { bs: nomborAtauNull(bs), is: nomborAtauNull(is), fs: nomborAtauNull(fs), catatan: cat.join(",").trim() };
    });
    const rlAwal = nilai("rlAwal");
    const r = bukuAras(bacaan, rlAwal);

    const kepala = `${pad("BS", 7)} ${pad("IS", 7)} ${pad("FS", 7)} ${pad("Naik", 7)} ${pad("Turun", 7)} ${pad("HPC", 9)} ${pad("RL", 9)}  Catatan`;
    const jadual = r.hasil.map((x) =>
      `${pad(f3(x.bs), 7)} ${pad(f3(x.is), 7)} ${pad(f3(x.fs), 7)} ${pad(f3(x.naik), 7)} ${pad(f3(x.turun), 7)} ${pad(f3(x.hpc), 9)} ${pad(f3(x.rl), 9)}  ${x.catatan || ""}`
    );
    const s1 = r.jumBS - r.jumFS;
    const s2 = r.jumNaik - r.jumTurun;
    const s3 = r.rlAkhir - rlAwal;
    const ok = Math.abs(s1 - s2) < 0.0005 && Math.abs(s1 - s3) < 0.0005;
    const keluaran = [
      kepala, "-".repeat(kepala.length + 8), ...jadual, "",
      "Semakan aritmetik:",
      `  ΣBS − ΣFS       = ${f3(r.jumBS)} − ${f3(r.jumFS)} = ${f3(s1)}`,
      `  ΣNaik − ΣTurun  = ${f3(r.jumNaik)} − ${f3(r.jumTurun)} = ${f3(s2)}`,
      `  RL akhir − awal = ${f3(r.rlAkhir)} − ${f3(rlAwal)} = ${f3(s3)}`,
      `  Status          : ${ok ? "✔ Semakan betul" : "✘ Semakan tidak sepadan"}`,
    ];

    const rlDiketahui = nomborAtauNull($("rlAkhir").value);
    if (rlDiketahui != null) {
      const tikaianMm = (r.rlAkhir - rlDiketahui) * 1000;
      const km = nomborAtauNull($("jarakKm").value) || 0;
      const k = nomborAtauNull($("kPemalar").value) || 12;
      const had = k * Math.sqrt(km);
      keluaran.push(
        "",
        "Tikaian aras:",
        `  Tikaian          = ${tikaianMm.toFixed(1)} mm`,
        `  Had (±${k}√K)     = ±${had.toFixed(1)} mm  (K = ${km} km)`,
        `  Keputusan        : ${Math.abs(tikaianMm) <= had ? "✔ Diterima" : "✘ Melebihi had — ulang ukur"}`
      );
    }
    return keluaran.join("\n");
  });

  // Unit (masa nyata)
  function kemasPanjang() {
    const n = Number($("pNilai").value) * Number($("pDari").value);
    $("pHasil").textContent = [
      `meter     : ${n.toFixed(4)}`,
      `kilometer : ${(n / 1000).toFixed(6)}`,
      `kaki      : ${(n / 0.3048).toFixed(4)}`,
      `inci      : ${(n / 0.0254).toFixed(3)}`,
      `rantai    : ${(n / 20.1168).toFixed(5)}`,
      `link      : ${(n / 0.201168).toFixed(3)}`,
      `ela       : ${(n / 0.9144).toFixed(4)}`,
      `batu      : ${(n / 1609.344).toFixed(6)}`,
    ].join("\n");
  }
  function kemasLuas() {
    const n = Number($("lNilai").value) * Number($("lDari").value);
    $("lHasil").textContent = [
      `meter persegi     : ${n.toFixed(3)}`,
      `hektar            : ${(n / 10000).toFixed(6)}`,
      `ekar              : ${(n / 4046.8564224).toFixed(6)}`,
      `kaki persegi      : ${(n / 0.09290304).toFixed(2)}`,
      `kilometer persegi : ${(n / 1e6).toFixed(8)}`,
    ].join("\n");
  }
  ["pNilai", "pDari"].forEach((id) => $(id) && $(id).addEventListener("input", kemasPanjang));
  ["lNilai", "lDari"].forEach((id) => $(id) && $(id).addEventListener("input", kemasLuas));
  if ($("pNilai")) { kemasPanjang(); kemasLuas(); }

  // Kecerunan
  sambung("cerunKira", "cerunHasil", () => {
    const h = nilai("cBeza");
    const d = nilai("cJarak");
    if (d === 0) throw new Error("Jarak ufuk tidak boleh sifar.");
    const sudut = Math.atan(h / d) / RAD;
    return [
      `Peratus kecerunan : ${((h / d) * 100).toFixed(3)} %`,
      `Nisbah            : 1 : ${Math.abs(d / h).toFixed(2)}`,
      `Sudut cerun       : ${darjahKeDms(sudut)}`,
      `Jarak cerun       : ${f3(Math.hypot(h, d))} m`,
    ].join("\n");
  });
})(typeof window !== "undefined" ? window : globalThis);
