/* =====================================================
   script.js  -  FUNGSI & INTERAKSI WEBSITE RANJOO
   Biasanya file ini tidak perlu diubah.
   Data produk ada di products.js, pengaturan di config.js.
   ===================================================== */

(function () {
  "use strict";

  /* ---------- Daftar kategori (judul & deskripsi) ---------- */
  var categories = [
    {
      id: "mie-ranjoo",
      title: "Mie Ranjoo",
      description: "Mie pilihan dengan bumbu racikan khas Ranjoo, hangat dan mengenyangkan."
    },
    {
      id: "dimsum",
      title: "Dimsum",
      description: "Dimsum lembut dan juicy, cocok untuk camilan maupun teman makan."
    },
    {
      id: "minuman",
      title: "Minuman",
      description: "Minuman segar dan kopi pilihan untuk menemani sajian Anda."
    }
  ];

  /* ---------- Pengaman bila file data belum termuat ---------- */
  var cfg = (typeof config !== "undefined") ? config : {};
  var list = (typeof products !== "undefined" && Array.isArray(products)) ? products : [];

  /* ---------- Fungsi bantu ---------- */
  function formatRupiah(number) {
    var n = Number(number) || 0;
    return "Rp" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function waLink(message) {
    var number = String(cfg.whatsappNumber || "").replace(/\D/g, "");
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
  }

  function orderMessage(product) {
    var greeting = cfg.orderGreeting || "Halo, saya mau pesan:";
    return greeting + "\n\n" +
      "Produk: " + product.name + "\n" +
      "Harga: " + formatRupiah(product.price) + "\n\n" +
      "Terima kasih.";
  }

  /* Ikon kecil WhatsApp untuk tombol pesan */
  function waIcon() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 32 32");
    svg.setAttribute("width", "15");
    svg.setAttribute("height", "15");
    svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("fill", "currentColor");
    path.setAttribute("d", "M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.6c1.2.4 2.5.6 3.8.6 6.6 0 12-5.4 12-12S22.6 3 16 3zm5.5 17.6c-.3.7-1.5 1.4-2 1.4-.5.1-1.1.1-1.9-.1-1.9-.6-3.8-1.7-5.1-3.4-1.3-1.7-1.7-3-1.7-4.1 0-1.5.8-2.2 1-2.5.3-.3.6-.4.8-.4h.6c.2 0 .5 0 .7.5l1 2.2c.1.2.1.4 0 .5l-.4.6c-.2.2-.3.4-.1.7.7 1.1 1.6 2 2.8 2.6.3.2.5.1.7-.1l.7-.9c.2-.3.4-.2.7-.1l2.1 1c.3.1.5.2.5.4.1.2.1.8-.2 1.4z");
    svg.appendChild(path);
    return svg;
  }

  /* ---------- Membuat satu kartu produk ---------- */
  function createCard(product) {
    var isAvailable = product.available !== false;

    var card = el("article", "card reveal" + (isAvailable ? "" : " soldout"));

    var imgWrap = el("div", "card-img");
    var img = document.createElement("img");
    img.src = product.image || "";
    img.alt = product.name || "Produk RANJOO";
    img.loading = "lazy";          // lazy loading
    img.decoding = "async";
    img.width = 400;
    img.height = 300;
    // Bila gambar tidak ditemukan, sembunyikan ikon rusak (latar krem tetap tampil)
    img.onerror = function () { img.style.display = "none"; };
    imgWrap.appendChild(img);
    if (!isAvailable) imgWrap.appendChild(el("span", "badge-soldout", "HABIS"));
    card.appendChild(imgWrap);

    var body = el("div", "card-body");
    body.appendChild(el("h3", "card-name", product.name || "Tanpa nama"));
    if (product.description) body.appendChild(el("p", "card-desc", product.description));

    var foot = el("div", "card-foot");
    foot.appendChild(el("p", "card-price", formatRupiah(product.price)));

    var btn;
    if (isAvailable) {
      btn = el("a", "btn-order");
      btn.href = waLink(orderMessage(product));
      btn.target = "_blank";
      btn.rel = "noopener";
      btn.appendChild(waIcon());
      btn.appendChild(document.createTextNode(" Pesan"));
    } else {
      btn = el("span", "btn-order disabled", "Stok habis");
    }
    foot.appendChild(btn);
    body.appendChild(foot);
    card.appendChild(body);

    return card;
  }

  /* ---------- Membuat semua kategori ---------- */
  function renderMenu() {
    var container = document.getElementById("menuSections");
    var chips = document.getElementById("categoryChips");
    if (!container) return;
    container.textContent = "";
    if (chips) chips.textContent = "";

    categories.forEach(function (cat) {
      /* chip navigasi kategori */
      if (chips) {
        var chip = el("button", "chip", cat.title);
        chip.type = "button";
        chip.dataset.target = cat.id;
        chip.addEventListener("click", function () { scrollToId(cat.id); });
        chips.appendChild(chip);
      }

      /* bagian kategori */
      var section = el("section", "menu-section");
      section.id = cat.id;

      var head = el("div", "section-head reveal");
      head.appendChild(el("h2", "", cat.title));
      head.appendChild(el("p", "", cat.description));
      section.appendChild(head);

      var grid = el("div", "product-grid");
      var items = list.filter(function (p) { return p.category === cat.id; });

      if (items.length === 0) {
        var empty = el("div", "empty-state");
        empty.appendChild(el("strong", "", "Menu segera hadir"));
        empty.appendChild(el("span", "", "Belum ada produk di kategori ini. Nantikan sajian terbaru dari kami!"));
        grid.appendChild(empty);
      } else {
        items.forEach(function (p) { grid.appendChild(createCard(p)); });
      }

      section.appendChild(grid);
      container.appendChild(section);
    });
  }

  /* ---------- Scroll halus dengan memperhitungkan header ---------- */
  function scrollToId(id) {
    var target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- Animasi muncul saat digulir ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (i) { i.classList.add("visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var node = entry.target;
          node.classList.add("visible");
          observer.unobserve(node);
          // hapus jeda setelah animasi selesai agar efek hover tetap responsif
          setTimeout(function () { node.style.transitionDelay = ""; }, 900);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    items.forEach(function (item, index) {
      // jeda kecil agar kartu muncul berurutan
      item.style.transitionDelay = (index % 4) * 70 + "ms";
      observer.observe(item);
    });
  }

  /* ---------- Menandai menu aktif saat digulir ---------- */
  function initActiveSpy() {
    var navLinks = document.querySelectorAll(".nav-link");
    var chipEls = document.querySelectorAll(".chip");
    var ids = ["beranda"].concat(categories.map(function (c) { return c.id; }));

    function setActive(id) {
      navLinks.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + id);
      });
      chipEls.forEach(function (c) {
        c.classList.toggle("active", c.dataset.target === id);
      });
    }

    function onScroll() {
      var offset = 140;
      var current = "beranda";
      ids.forEach(function (id) {
        var node = document.getElementById(id);
        if (node && node.getBoundingClientRect().top - offset <= 0) current = id;
      });
      setActive(current);
    }

    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(function () { onScroll(); ticking = false; });
        ticking = true;
      }
    }, { passive: true });
    onScroll();
  }

  /* ---------- Header & menu HP ---------- */
  function initHeader() {
    var header = document.getElementById("header");
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("mainNav");

    window.addEventListener("scroll", function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    }, { passive: true });

    function closeNav() {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });

    document.addEventListener("click", function (e) {
      if (!header.contains(e.target)) closeNav();
    });
  }

  /* ---------- Isi data dari config.js ---------- */
  function applyConfig() {
    // Logo
    if (cfg.logo) {
      var logo = document.querySelector(".brand-logo");
      if (logo) {
        logo.src = cfg.logo;
        logo.onerror = function () { logo.style.display = "none"; };
      }
    }
    // Foto hero
    var hero = document.getElementById("heroImage");
    if (hero) {
      if (cfg.heroImage) hero.src = cfg.heroImage;
      hero.onerror = function () { hero.style.display = "none"; };
    }
    // Nama kedai
    if (cfg.storeName) {
      var brandName = document.querySelector(".brand-name");
      if (brandName) brandName.textContent = cfg.storeName;
      var foot = document.getElementById("footStoreName");
      if (foot) foot.textContent = cfg.storeName;
    }
    // Tagline
    var tag = document.getElementById("footTagline");
    if (tag) tag.textContent = cfg.tagline || "";

    // Info footer
    var info = document.getElementById("footInfo");
    if (info) {
      info.textContent = "";
      if (cfg.address) info.appendChild(el("li", "", "📍 " + cfg.address));
      if (cfg.openingHours) info.appendChild(el("li", "", "🕙 " + cfg.openingHours));
      if (cfg.whatsappNumber) {
        var liWa = el("li");
        var aWa = el("a", "", "💬 Chat WhatsApp");
        aWa.href = waLink("Halo " + (cfg.storeName || "RANJOO") + ", saya ingin bertanya.");
        aWa.target = "_blank";
        aWa.rel = "noopener";
        liWa.appendChild(aWa);
        info.appendChild(liWa);
      }
      if (cfg.instagram) {
        var liIg = el("li");
        var aIg = el("a", "", "📷 Instagram");
        aIg.href = cfg.instagram;
        aIg.target = "_blank";
        aIg.rel = "noopener";
        liIg.appendChild(aIg);
        info.appendChild(liIg);
      }
    }

    // Tombol WhatsApp melayang
    var float = document.getElementById("waFloat");
    if (float) {
      float.href = waLink("Halo " + (cfg.storeName || "RANJOO") + ", saya ingin bertanya.");
    }

    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ---------- Jalankan ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    applyConfig();
    renderMenu();
    initHeader();
    initReveal();
    initActiveSpy();

    // Tombol "Lihat Menu"
    var btn = document.getElementById("btnLihatMenu");
    if (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        scrollToId(categories[0] ? categories[0].id : "menu");
      });
    }
  });
})();
