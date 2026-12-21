/* =========================================================
   NOTA UKUR — Skrip utama (main.js)
   Menjana pengepala & kaki laman, tema gelap/cerah,
   menu mudah alih dan butang kembali ke atas.
   ========================================================= */

(function () {
  "use strict";

  const MENU = [
    { href: "index.html", teks: "Utama" },
    { href: "panduan.html", teks: "Panduan Ukur" },
    { href: "geomatik.html", teks: "Geomatik" },
    { href: "kalkulator.html", teks: "Kalkulator" },
    { href: "glosari.html", teks: "Glosari" },
    { href: "kuiz.html", teks: "Kuiz" },
    { href: "hubungi.html", teks: "Hubungi" },
  ];

  const LOGO_SVG = `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" stroke-width="4"/>
      <path d="M32 6 L38 32 L32 58 L26 32 Z" fill="currentColor" opacity="0.85"/>
      <circle cx="32" cy="32" r="5" fill="#d4a017"/>
    </svg>`;

  const halamanSemasa = location.pathname.split("/").pop() || "index.html";

  // ---------- Pengepala ----------
  const pengepala = document.getElementById("pengepala");
  if (pengepala) {
    const pautan = MENU.map(
      (m) => `<a href="${m.href}" class="${m.href === halamanSemasa ? "aktif" : ""}">${m.teks}</a>`
    ).join("");
    pengepala.className = "pengepala";
    pengepala.innerHTML = `
      <div class="bekas">
        <a class="logo" href="index.html">${LOGO_SVG}<span>Nota Ukur</span></a>
        <nav class="nav" id="nav" aria-label="Navigasi utama">${pautan}</nav>
        <div style="display:flex;gap:.4rem">
          <button class="butang-ikon" id="togolTema" title="Tukar tema" aria-label="Tukar tema">🌙</button>
          <button class="butang-ikon butang-menu" id="togolMenu" aria-label="Buka menu">☰</button>
        </div>
      </div>`;
  }

  // ---------- Kaki laman ----------
  const kaki = document.getElementById("kaki");
  if (kaki) {
    kaki.className = "kaki";
    kaki.innerHTML = `
      <div class="bekas">
        <div class="grid grid-3">
          <div>
            <h4>Nota Ukur</h4>
            <p>Panduan ringkas ukur tanah dan geomatik untuk pelajar, juruteknik dan orang awam di Malaysia.</p>
          </div>
          <div>
            <h4>Pautan Pantas</h4>
            <ul>${MENU.map((m) => `<li><a href="${m.href}">${m.teks}</a></li>`).join("")}</ul>
          </div>
          <div>
            <h4>Rujukan Rasmi</h4>
            <ul>
              <li><a href="https://www.jupem.gov.my" target="_blank" rel="noopener">JUPEM</a></li>
              <li><a href="https://www.ljt.org.my" target="_blank" rel="noopener">Lembaga Jurukur Tanah (LJT)</a></li>
              <li><a href="https://rism.org.my" target="_blank" rel="noopener">Royal Institution of Surveyors Malaysia</a></li>
            </ul>
          </div>
        </div>
        <div class="hak-cipta">
          &copy; <span id="tahun"></span> Nota Ukur. Kandungan untuk tujuan pendidikan sahaja —
          rujuk Juruukur Tanah Berlesen untuk kerja ukur rasmi.
        </div>
      </div>`;
    document.getElementById("tahun").textContent = new Date().getFullYear();
  }

  // ---------- Tema gelap / cerah ----------
  const akar = document.documentElement;
  const temaDisimpan = localStorage.getItem("nota-ukur-tema");
  if (temaDisimpan) akar.setAttribute("data-tema", temaDisimpan);

  const butangTema = document.getElementById("togolTema");
  const kemasIkonTema = () => {
    if (butangTema) butangTema.textContent = akar.getAttribute("data-tema") === "gelap" ? "☀️" : "🌙";
  };
  kemasIkonTema();
  if (butangTema) {
    butangTema.addEventListener("click", () => {
      const baru = akar.getAttribute("data-tema") === "gelap" ? "cerah" : "gelap";
      akar.setAttribute("data-tema", baru);
      localStorage.setItem("nota-ukur-tema", baru);
      kemasIkonTema();
    });
  }

  // ---------- Menu mudah alih ----------
  const butangMenu = document.getElementById("togolMenu");
  const nav = document.getElementById("nav");
  if (butangMenu && nav) {
    butangMenu.addEventListener("click", () => nav.classList.toggle("buka"));
    nav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") nav.classList.remove("buka");
    });
  }

  // ---------- Butang kembali ke atas ----------
  const keAtas = document.createElement("button");
  keAtas.id = "keAtas";
  keAtas.setAttribute("aria-label", "Kembali ke atas");
  keAtas.textContent = "↑";
  document.body.appendChild(keAtas);
  keAtas.addEventListener("click", () => window.scrollTo({ top: 0 }));
  window.addEventListener("scroll", () => {
    keAtas.classList.toggle("tunjuk", window.scrollY > 400);
  });

  // ---------- Tab (digunakan di halaman kalkulator) ----------
  document.querySelectorAll("[data-tab-kumpulan]").forEach((kumpulan) => {
    const butang = kumpulan.querySelectorAll("[data-tab]");
    butang.forEach((b) =>
      b.addEventListener("click", () => {
        butang.forEach((x) => x.classList.remove("aktif"));
        b.classList.add("aktif");
        document.querySelectorAll(".panel").forEach((p) => p.classList.remove("aktif"));
        const panel = document.getElementById(b.dataset.tab);
        if (panel) panel.classList.add("aktif");
        history.replaceState(null, "", "#" + b.dataset.tab);
      })
    );
    // Buka tab ikut hash URL
    const hash = location.hash.slice(1);
    const sasaran = hash && kumpulan.querySelector(`[data-tab="${hash}"]`);
    if (sasaran) sasaran.click();
  });
})();
