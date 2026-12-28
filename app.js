/* ============================================================================
   KasirVIP — Interactive Luxury POS Frontend Logic
   ============================================================================ */

(function () {
  "use strict";

  const state = {
    lang: localStorage.getItem("kasirvip_lang") || "id",
    theme: localStorage.getItem("kasirvip_theme") || "gold",
    niche: "kopi",
    category: "all",
    search: "",
    cart: [],
    voucherCode: null,
    paymentMethod: "Tunai",
    soundOn: true,
    taxEnabled: false,
    heldOrders: [],
    orderSeq: Number(localStorage.getItem("kasirvip_seq") || 105),
    history: JSON.parse(localStorage.getItem("kasirvip_history") || "null") || [
      { id: "KSR-102", cust: "Meja 2", method: "QRIS", totalIdr: 72000, totalUsd: 11.5, items: [{ name: "Es Kopi Susu Gula Aren", qty: 2, price: 22000 }, { name: "Matcha Oat Latte", qty: 1, price: 28000 }], time: "09:15" },
      { id: "KSR-103", cust: "Kak Dina", method: "Tunai", totalIdr: 85000, totalUsd: 12.0, items: [{ name: "Botolan 1L Kopi Susu", qty: 1, price: 85000 }], time: "10:04" },
      { id: "KSR-104", cust: "Takeaway", method: "QRIS", totalIdr: 48000, totalUsd: 7.5, items: [{ name: "Es Kopi Susu Gula Aren", qty: 1, price: 22000 }, { name: "Croissant Butter Almond", qty: 1, price: 26000 }], time: "10:32" },
    ],
    activeReceipt: null,
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function formatMoney(idr, usd) {
    if (state.lang === "en" && typeof usd === "number") {
      return "$" + usd.toFixed(2);
    }
    return "Rp " + Number(idr || 0).toLocaleString("id-ID");
  }

  function showToast(msg) {
    const container = $("#toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }

  /* ---------------- Web Audio POS Sound Effects ---------------- */
  let audioCtx = null;
  function playPosSound(type) {
    if (!state.soundOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      const now = audioCtx.currentTime;
      if (type === "beep") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(1080, now);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === "chaching") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.setValueAtTime(1318, now + 0.08);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (_) {}
  }

  function applyBrandConfig() {
    $("#brandLogoText").innerHTML = `${SITE_CONFIG.brandName}<span>${SITE_CONFIG.brandSuffix}</span>`;
    $("#footerBrand").textContent = `${SITE_CONFIG.brandName}${SITE_CONFIG.brandSuffix}`;
    const waBase = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=`;
    $("#ctaWaBtn").href =
      waBase + encodeURIComponent(`Halo ${SITE_CONFIG.ownerName}, saya tertarik membuat aplikasi kasir UMKM untuk usaha saya!`);
    $("#ctaUpworkBtn").href = SITE_CONFIG.upworkUrl;

    const handle = SITE_CONFIG.tiktokHandle.replace(/^@/, "");
    $("#footerTikTok").href = `https://www.tiktok.com/@${handle}`;
    $("#footerTikTok").textContent = SITE_CONFIG.tiktokHandle;
    $("#footerEmail").href = `mailto:${SITE_CONFIG.email}`;
    $("#footerEmail").textContent = SITE_CONFIG.email;
  }

  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("kasirvip_theme", theme);
    $$("[data-set-theme]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.setTheme === theme);
    });
  }

  function setLang(lang) {
    state.lang = lang;
    localStorage.setItem("kasirvip_lang", lang);
    $$("[data-set-lang]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.setLang === lang);
    });
    const dict = I18N[lang];
    $$("[data-i18n]").forEach((el) => {
      if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n];
    });
    $$("[data-i18n-html]").forEach((el) => {
      if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml];
    });
    renderCatalog();
    renderRegister();
    renderHistory();
    renderServices();
    renderProcess();
    renderFaq();
  }

  /* ---------------- POS Catalog ---------------- */
  function renderCatalog() {
    const nicheObj = NICHES[state.niche];
    const l = state.lang;
    $("#posStoreTitle").textContent = nicheObj.storeName[l];
    $("#posOrderNo").textContent = `Order #KSR-${state.orderSeq}`;

    const switcher = $("#nicheSwitcher");
    switcher.innerHTML = Object.values(NICHES)
      .map((n) => `<button type="button" class="chip ${n.id === state.niche ? "is-active" : ""}" data-niche="${n.id}">${n.label[l]}</button>`)
      .join("");
    switcher.querySelectorAll("[data-niche]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.niche = btn.dataset.niche;
        state.category = "all";
        renderCatalog();
      });
    });

    const cats = ["all", ...new Set(nicheObj.products.map((p) => p.category[l]))];
    const catWrap = $("#categoryChips");
    catWrap.innerHTML = cats
      .map((c) => `<button type="button" class="chip ${state.category === c ? "is-active" : ""}" data-cat="${c}">${c === "all" ? (l === "en" ? "All" : "Semua") : c}</button>`)
      .join("");
    catWrap.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        renderCatalog();
      });
    });

    const query = state.search.trim().toLowerCase();
    const filtered = nicheObj.products.filter((p) => {
      const catMatch = state.category === "all" || p.category[l] === state.category;
      const textMatch = !query || p.name[l].toLowerCase().includes(query);
      return catMatch && textMatch;
    });

    const grid = $("#productGrid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">Menu tidak ditemukan.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((p) => {
        const inCart = state.cart.find((c) => c.id === p.id);
        return `
          <article class="product-card">
            <div class="product-card__media" style="background:${p.bg};display:flex;align-items:center;justify-content:center;font-size:2.8rem;min-height:110px;">
              <span>${p.emoji}</span>
            </div>
            <div class="product-card__body">
              <div class="product-card__cat">${p.category[l]}</div>
              <h3 class="product-card__title">${p.name[l]}</h3>
              <div class="product-card__foot" style="margin-top:8px;">
                <span class="product-price tabular">${formatMoney(p.priceIdr, p.priceUsd)}</span>
                ${
                  inCart
                    ? `<div class="qty-ctrl">
                        <button type="button" data-qty-dec="${p.id}">−</button>
                        <span class="tabular">${inCart.qty}</span>
                        <button type="button" data-qty-inc="${p.id}">+</button>
                      </div>`
                    : `<button type="button" class="btn btn-primary btn-sm" data-add-cart="${p.id}">+ Tambah</button>`
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-add-cart]").forEach((b) => b.addEventListener("click", () => addToCart(b.dataset.addCart)));
    grid.querySelectorAll("[data-qty-inc]").forEach((b) => b.addEventListener("click", () => updateCartQty(b.dataset.qtyInc, 1)));
    grid.querySelectorAll("[data-qty-dec]").forEach((b) => b.addEventListener("click", () => updateCartQty(b.dataset.qtyDec, -1)));
  }

  function findProductById(id) {
    for (const niche of Object.values(NICHES)) {
      const found = niche.products.find((p) => p.id === id);
      if (found) return found;
    }
    return null;
  }

  function addToCart(id) {
    const prod = findProductById(id);
    if (!prod) return;
    const existing = state.cart.find((c) => c.id === id);
    if (existing) existing.qty += 1;
    else state.cart.push({ id: prod.id, prod, qty: 1 });
    playPosSound("beep");
    renderCatalog();
    renderRegister();
  }

  function updateCartQty(id, delta) {
    const item = state.cart.find((c) => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart = state.cart.filter((c) => c.id !== id);
    renderCatalog();
    renderRegister();
  }

  /* ---------------- POS Register ---------------- */
  function getTotals() {
    const subIdr = state.cart.reduce((s, c) => s + c.prod.priceIdr * c.qty, 0);
    const subUsd = state.cart.reduce((s, c) => s + c.prod.priceUsd * c.qty, 0);
    const discRate = state.voucherCode === "VIPGOLD20" ? 0.2 : state.voucherCode === "HEMAT10" ? 0.1 : 0;
    const discIdr = Math.round(subIdr * discRate);
    const discUsd = subUsd * discRate;
    const afterDiscIdr = subIdr - discIdr;
    const afterDiscUsd = subUsd - discUsd;
    const taxIdr = state.taxEnabled ? Math.round(afterDiscIdr * 0.11) : 0;
    const taxUsd = state.taxEnabled ? afterDiscUsd * 0.11 : 0;
    return {
      subIdr,
      subUsd,
      discIdr,
      discUsd,
      taxIdr,
      taxUsd,
      totalIdr: afterDiscIdr + taxIdr,
      totalUsd: afterDiscUsd + taxUsd,
    };
  }

  function renderRegister() {
    const count = state.cart.reduce((s, c) => s + c.qty, 0);
    $("#cartBadge").textContent = count;

    const list = $("#posItemsList");
    if (!state.cart.length) {
      list.innerHTML = `<div class="empty-state" style="padding:18px 10px;">Klik menu di sebelah kiri untuk mulai transaksi kasir.</div>`;
    } else {
      list.innerHTML = state.cart
        .map(
          (c) => `
          <div class="cart-item" style="padding:8px 10px;">
            <div class="cart-item__info">
              <div class="cart-item__title" style="font-size:0.84rem;">${c.prod.emoji} ${c.prod.name[state.lang]}</div>
              <div class="cart-item__price tabular" style="font-size:0.78rem;">${formatMoney(c.prod.priceIdr * c.qty, c.prod.priceUsd * c.qty)}</div>
            </div>
            <div class="qty-ctrl">
              <button type="button" data-reg-dec="${c.id}">−</button>
              <span class="tabular">${c.qty}</span>
              <button type="button" data-reg-inc="${c.id}">+</button>
            </div>
          </div>
        `
        )
        .join("");

      list.querySelectorAll("[data-reg-inc]").forEach((b) => b.addEventListener("click", () => updateCartQty(b.dataset.regInc, 1)));
      list.querySelectorAll("[data-reg-dec]").forEach((b) => b.addEventListener("click", () => updateCartQty(b.dataset.regDec, -1)));
    }

    const t = getTotals();
    $("#posSubtotal").textContent = formatMoney(t.subIdr, t.subUsd);
    if (t.taxIdr > 0) {
      $("#posTaxRow").style.display = "flex";
      $("#posTax").textContent = formatMoney(t.taxIdr, t.taxUsd);
    } else {
      $("#posTaxRow").style.display = "none";
    }
    if (t.discIdr > 0) {
      $("#posDiscountRow").style.display = "flex";
      $("#posDiscount").textContent = "- " + formatMoney(t.discIdr, t.discUsd);
    } else {
      $("#posDiscountRow").style.display = "none";
    }
    $("#posTotal").textContent = formatMoney(t.totalIdr, t.totalUsd);
    $("#qrisAmountLabel").textContent = `Bayar: ${formatMoney(t.totalIdr, t.totalUsd)}`;
    renderHeldOrders();
    updateChange();
  }

  function renderHeldOrders() {
    const bar = $("#heldOrdersBar");
    const list = $("#heldOrdersList");
    if (!state.heldOrders.length) {
      bar.style.display = "none";
      return;
    }
    bar.style.display = "block";
    list.innerHTML = state.heldOrders
      .map(
        (h, i) =>
          `<button type="button" class="chip" data-resume-hold="${i}">▶ ${h.label} (${h.cart.reduce((s, c) => s + c.qty, 0)} item)</button>`
      )
      .join("");
    list.querySelectorAll("[data-resume-hold]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.resumeHold);
        const resumed = state.heldOrders.splice(idx, 1)[0];
        state.cart = resumed.cart;
        $("#posCustName").value = resumed.cust;
        renderCatalog();
        renderRegister();
        showToast(`▶ Melanjutkan struk ${resumed.label}`);
      });
    });
  }

  function updateChange() {
    const isCash = state.paymentMethod === "Tunai";
    const isQris = state.paymentMethod === "QRIS";
    $("#cashReceivedWrap").style.display = isCash ? "block" : "none";
    $("#posChangeRow").style.display = isCash ? "flex" : "none";
    $("#qrisPreviewBox").style.display = isQris && state.cart.length ? "block" : "none";
    if (!isCash) return;

    const t = getTotals();
    const received = Number($("#posCashReceived").value) || 0;
    const change = Math.max(0, received - t.totalIdr);
    $("#posChange").textContent = formatMoney(change);
  }

  function buildReceiptObj() {
    const t = getTotals();
    const cust = ($("#posCustName").value || "").trim() || "Pelanggan";
    const now = new Date();
    const time = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    return {
      id: `KSR-${state.orderSeq}`,
      store: NICHES[state.niche].storeName[state.lang],
      cust,
      method: state.paymentMethod,
      totalIdr: t.totalIdr,
      totalUsd: t.totalUsd,
      discIdr: t.discIdr,
      received: state.paymentMethod === "Tunai" ? Number($("#posCashReceived").value) || t.totalIdr : t.totalIdr,
      items: state.cart.map((c) => ({ name: c.prod.name[state.lang], qty: c.qty, price: c.prod.priceIdr })),
      time,
    };
  }

  function openReceiptModal(rec) {
    state.activeReceipt = rec;
    const change = Math.max(0, (rec.received || rec.totalIdr) - rec.totalIdr);
    $("#invoicePaper").innerHTML = `
      <div style="text-align:center;border-bottom:1px dashed #ccc;padding-bottom:10px;margin-bottom:10px;">
        <strong style="font-size:1.1rem;">${rec.store}</strong>
        <div style="font-size:0.78rem;color:#666;">Struk #${rec.id} · ${rec.time}</div>
      </div>
      <div style="font-size:0.82rem;margin-bottom:8px;">
        <div>Pelanggan: <strong>${rec.cust}</strong></div>
        <div>Pembayaran: <strong>${rec.method}</strong></div>
      </div>
      <table style="width:100%;font-size:0.82rem;border-collapse:collapse;margin-bottom:10px;">
        <tbody>
          ${rec.items
            .map(
              (it) => `
            <tr>
              <td style="padding:4px 0;">${it.name} x${it.qty}</td>
              <td style="text-align:right;" class="tabular">${formatMoney(it.price * it.qty)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
      <div style="border-top:1px dashed #ccc;padding-top:8px;font-size:0.85rem;">
        ${rec.discIdr ? `<div style="display:flex;justify-content:space-between;"><span>Diskon</span><span>- ${formatMoney(rec.discIdr)}</span></div>` : ""}
        <div style="display:flex;justify-content:space-between;font-weight:800;font-size:1rem;margin-top:4px;">
          <span>TOTAL</span><span>${formatMoney(rec.totalIdr, rec.totalUsd)}</span>
        </div>
        ${
          rec.method === "Tunai"
            ? `<div style="display:flex;justify-content:space-between;font-size:0.8rem;color:#555;margin-top:4px;"><span>Bayar</span><span>${formatMoney(rec.received)}</span></div>
               <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:#555;"><span>Kembali</span><span>${formatMoney(change)}</span></div>`
            : ""
        }
      </div>
      <div style="text-align:center;font-size:0.75rem;color:#777;margin-top:12px;">Terima kasih atas kunjungan Anda!</div>
    `;
    $("#receiptModal").classList.add("is-open");
  }

  function sendReceiptToWa(rec) {
    const lines = rec.items.map((it) => `• ${it.name} x${it.qty} = ${formatMoney(it.price * it.qty)}`);
    const text = `*STRUK ${rec.store.toUpperCase()}*\nNo: ${rec.id} (${rec.time})\nPelanggan: ${rec.cust}\n\n${lines.join("\n")}\n\n*Total: ${formatMoney(rec.totalIdr, rec.totalUsd)}*\nMetode: ${rec.method}\nTerima kasih!`;
    window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
  }

  /* ---------------- Daily Revenue & History ---------------- */
  function renderHistory() {
    const totalOmzet = state.history.reduce((s, h) => s + h.totalIdr, 0);
    const totalUsd = state.history.reduce((s, h) => s + (h.totalUsd || 0), 0);
    const count = state.history.length;
    const avg = count ? Math.round(totalOmzet / count) : 0;

    $("#kpiOmzet").textContent = formatMoney(totalOmzet, totalUsd);
    $("#kpiTrxCount").textContent = count;
    $("#kpiAvgOrder").textContent = formatMoney(avg);

    $("#trxHistoryBody").innerHTML = state.history
      .map(
        (h, idx) => `
        <tr>
          <td style="font-family:var(--font-mono);font-size:0.8rem;font-weight:700;">${h.id}<div style="font-size:0.7rem;color:var(--ink-muted);font-weight:400;">${h.time}</div></td>
          <td>${h.cust}</td>
          <td><span class="type-pill is-in">${h.method}</span></td>
          <td style="text-align:right;font-weight:700;" class="tabular">${formatMoney(h.totalIdr, h.totalUsd)}</td>
          <td style="text-align:right;"><button type="button" class="btn btn-secondary btn-sm" data-reprint="${idx}">🖨️ Struk</button></td>
        </tr>
      `
      )
      .join("");

    $$("[data-reprint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rec = state.history[Number(btn.dataset.reprint)];
        openReceiptModal({ ...rec, store: NICHES[state.niche].storeName[state.lang] });
      });
    });
  }

  /* ---------------- Services, Process, FAQ ---------------- */
  function renderServices() {
    const l = state.lang;
    $("#pricingGrid").innerHTML = SERVICES_DATA.map((pkg) => {
      const price = l === "en" ? pkg.priceUsd : pkg.priceIdr;
      const feats = pkg.features[l].map((f) => `<li>✓ ${f}</li>`).join("");
      return `
        <div class="pricing-card ${pkg.featured ? "is-featured" : ""}">
          ${pkg.featured ? `<span class="popular-badge">${pkg.badge[l]}</span>` : ""}
          <div class="pricing-card__name">${pkg.name[l]}</div>
          <div class="pricing-card__price tabular">${price}</div>
          <div class="pricing-card__eta">${pkg.eta[l]}</div>
          <p class="pricing-card__desc">${pkg.desc[l]}</p>
          <ul class="feature-list">${feats}</ul>
          <button type="button" class="btn ${pkg.featured ? "btn-primary" : "btn-secondary"}" style="width:100%;margin-top:auto;" data-select-pkg="${pkg.name.id}">
            ${l === "en" ? "Select Package" : "Pilih Paket Ini"}
          </button>
        </div>
      `;
    }).join("");

    $$("[data-select-pkg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("#modPkg").value = btn.dataset.selectPkg;
        $("#orderModal").classList.add("is-open");
      });
    });
  }

  function renderProcess() {
    const l = state.lang;
    $("#processGrid").innerHTML = PROCESS_STEPS.map(
      (s) => `
      <div class="process-step">
        <div class="process-step__num">${s.num}</div>
        <h3 style="margin:0 0 6px;font-size:1rem;">${s.title[l]}</h3>
        <p style="margin:0;font-size:0.86rem;color:var(--ink-secondary);">${s.desc[l]}</p>
      </div>
    `
    ).join("");
  }

  function renderFaq() {
    const l = state.lang;
    $("#faqList").innerHTML = FAQ_DATA.map(
      (f, idx) => `
      <details class="faq-item" ${idx === 0 ? "open" : ""}>
        <summary>${f.q[l]}</summary>
        <div class="faq-item__body">${f.a[l]}</div>
      </details>
    `
    ).join("");
  }

  /* ---------------- Init ---------------- */
  function init() {
    applyBrandConfig();
    setTheme(state.theme);
    setLang(state.lang);

    $$("[data-set-theme]").forEach((btn) => btn.addEventListener("click", () => setTheme(btn.dataset.setTheme)));
    $$("[data-set-lang]").forEach((btn) => btn.addEventListener("click", () => setLang(btn.dataset.setLang)));

    $("#posSearch").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderCatalog();
    });

    $("#clearPosBtn").addEventListener("click", () => {
      state.cart = [];
      $("#posCashReceived").value = "";
      renderCatalog();
      renderRegister();
    });

    $$("[data-pay]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.paymentMethod = btn.dataset.pay;
        $$("[data-pay]").forEach((b) => b.classList.toggle("is-active", b === btn));
        updateChange();
      });
    });

    $("#posCashReceived").addEventListener("input", updateChange);
    $("#presetExactBtn").addEventListener("click", () => {
      $("#posCashReceived").value = getTotals().totalIdr;
      updateChange();
    });
    $$("[data-cash-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("#posCashReceived").value = btn.dataset.cashPreset;
        updateChange();
      });
    });

    $("#applyVoucherBtn").addEventListener("click", () => {
      const code = ($("#voucherInput").value || "").trim().toUpperCase();
      if (code === "VIPGOLD20" || code === "HEMAT10") {
        state.voucherCode = code;
        const pct = code === "VIPGOLD20" ? "20%" : "10%";
        $("#voucherTagWrap").innerHTML = `<span class="voucher-tag">👑 Diskon ${pct} (${code}) aktif</span>`;
        $("#voucherTagWrap").style.display = "block";
        showToast(`🎉 Kode promo ${code} (-${pct}) aktif!`);
      } else {
        state.voucherCode = null;
        $("#voucherTagWrap").style.display = "none";
        showToast("⚠️ Kode tidak valid. Coba: HEMAT10 atau VIPGOLD20");
      }
      renderRegister();
    });

    $("#payAndPrintBtn").addEventListener("click", () => {
      if (!state.cart.length) {
        showToast("Pilih minimal 1 menu dulu!");
        return;
      }
      const rec = buildReceiptObj();
      state.history.unshift(rec);
      state.orderSeq += 1;
      localStorage.setItem("kasirvip_history", JSON.stringify(state.history));
      localStorage.setItem("kasirvip_seq", String(state.orderSeq));

      state.cart = [];
      $("#posCashReceived").value = "";
      $("#posCustName").value = "";
      playPosSound("chaching");
      renderCatalog();
      renderRegister();
      renderHistory();
      openReceiptModal(rec);
      showToast(`✓ Transaksi ${rec.id} berhasil disimpan!`);
    });

    $("#soundToggleBtn").addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      $("#soundToggleBtn").textContent = state.soundOn ? "🔊 Suara: ON" : "🔇 Suara: OFF";
    });

    $("#posTaxToggle").addEventListener("change", (e) => {
      state.taxEnabled = e.target.checked;
      renderRegister();
    });

    $("#holdOrderBtn").addEventListener("click", () => {
      if (!state.cart.length) {
        showToast("Tidak ada pesanan untuk ditahan!");
        return;
      }
      const cust = ($("#posCustName").value || "").trim() || `Antrean #${state.heldOrders.length + 1}`;
      state.heldOrders.push({ label: cust, cust, cart: [...state.cart] });
      state.cart = [];
      $("#posCustName").value = "";
      renderCatalog();
      renderRegister();
      showToast(`⏸️ Struk "${cust}" ditahan`);
    });

    $("#exportCsvBtn").addEventListener("click", () => {
      const rows = [["No Struk", "Waktu", "Pelanggan", "Metode", "Total IDR"]];
      state.history.forEach((h) => rows.push([h.id, h.time, h.cust, h.method, h.totalIdr]));
      const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "laporan-kasirvip.csv";
      a.click();
      URL.revokeObjectURL(url);
      showToast("📥 Laporan CSV berhasil diunduh!");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
        e.preventDefault();
        $("#posSearch").focus();
      } else if (e.key === "F8") {
        e.preventDefault();
        $("#payAndPrintBtn").click();
      }
    });

    $("#sendReceiptWaBtn").addEventListener("click", () => {
      if (!state.cart.length) {
        showToast("Pilih minimal 1 menu dulu!");
        return;
      }
      sendReceiptToWa(buildReceiptObj());
    });

    $("#closeReceiptModalBtn").addEventListener("click", () => $("#receiptModal").classList.remove("is-open"));
    $("#printReceiptBtn").addEventListener("click", () => window.print());
    $("#modalWaReceiptBtn").addEventListener("click", () => {
      if (state.activeReceipt) sendReceiptToWa(state.activeReceipt);
    });

    $("#resetHistoryBtn").addEventListener("click", () => {
      localStorage.removeItem("kasirvip_history");
      localStorage.removeItem("kasirvip_seq");
      location.reload();
    });

    // VIP Secret Reveal
    $("#vipRevealBtn").addEventListener("click", () => {
      state.voucherCode = "VIPGOLD20";
      $("#vipRevealBtn").innerHTML = "👑 VIPGOLD20 (-20%)";
      $("#vipRevealDesc").innerHTML = "<strong>Selamat!</strong> Kode <code>VIPGOLD20</code> aktif otomatis di kasir + <strong>Bonus Setup Menu Gratis</strong>.";
      $("#voucherInput").value = "VIPGOLD20";
      $("#voucherTagWrap").innerHTML = `<span class="voucher-tag">👑 Diskon VIP 20% (VIPGOLD20) aktif</span>`;
      $("#voucherTagWrap").style.display = "block";
      renderRegister();
      showToast("👑 Kode rahasia VIPGOLD20 (-20%) terbuka!");
    });

    // Before vs After Toggle
    $("#baBeforeBtn").addEventListener("click", () => {
      $("#baBeforeBtn").classList.add("is-active");
      $("#baAfterBtn").classList.remove("is-active");
      $("#baShowcaseBody").innerHTML = `
        <div class="showcase-frame__img" style="background:var(--bg-subtle);display:flex;align-items:center;justify-content:space-between;padding:24px;border-radius:14px;border:1px dashed var(--border);">
          <div>
            <span style="display:inline-block;background:var(--danger-bg);color:var(--danger);font-size:0.7rem;font-weight:800;padding:4px 10px;border-radius:999px;margin-bottom:8px;">CATAT KERTAS</span>
            <div style="font-family:var(--font-serif);font-size:1.25rem;font-weight:700;color:var(--ink-secondary);">Rawan Salah Hitung</div>
            <div style="font-size:0.82rem;color:var(--ink-muted);margin-top:4px;">Antrean lama &amp; omzet sering selisih</div>
          </div>
          <div style="font-size:2.6rem;opacity:0.6;">📝</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;">
          <div class="mini-stat"><div class="mini-stat__label">Kecepatan</div><div class="mini-stat__value tabular" style="color:var(--danger);">Lambat</div></div>
          <div class="mini-stat"><div class="mini-stat__label">Laporan</div><div class="mini-stat__value tabular">Manual</div></div>
        </div>
      `;
    });

    $("#baAfterBtn").addEventListener("click", () => {
      $("#baAfterBtn").classList.add("is-active");
      $("#baBeforeBtn").classList.remove("is-active");
      $("#baShowcaseBody").innerHTML = `
        <div class="showcase-frame__img" style="background:linear-gradient(135deg,var(--accent-soft) 0%,var(--highlight-soft) 100%);display:flex;align-items:center;justify-content:space-between;padding:24px;border-radius:14px;border:1px solid var(--border-strong);">
          <div>
            <span style="display:inline-block;background:var(--accent);color:var(--accent-ink);font-size:0.7rem;font-weight:800;padding:4px 10px;border-radius:999px;margin-bottom:8px;">LUXURY POS</span>
            <div style="font-family:var(--font-serif);font-size:1.35rem;font-weight:700;color:var(--ink);">Kasir Cepat + Struk WA</div>
            <div style="font-size:0.82rem;color:var(--ink-secondary);margin-top:4px;">Klik menu, bayar QRIS/Tunai, beres 5 detik</div>
          </div>
          <div style="font-size:3rem;">💳</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;">
          <div class="mini-stat"><div class="mini-stat__label">Kecepatan Kasir</div><div class="mini-stat__value tabular" style="color:var(--accent);">5 Detik</div></div>
          <div class="mini-stat"><div class="mini-stat__label">Biaya Bulanan</div><div class="mini-stat__value tabular">Rp 0</div></div>
        </div>
      `;
    });

    $("#heroOrderBtn").addEventListener("click", () => $("#orderModal").classList.add("is-open"));
    $("#closeModalBtn").addEventListener("click", () => $("#orderModal").classList.remove("is-open"));
    $("#modalOrderForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const pkg = $("#modPkg").value;
      const biz = $("#modBiz").value.trim();
      const note = $("#modNote").value.trim();
      const msg = `Halo ${SITE_CONFIG.ownerName}, saya mau pesan *${pkg}* untuk usaha *${biz}*.\nCatatan: ${note || "-"}`;
      window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
      $("#orderModal").classList.remove("is-open");
    });

    setTimeout(() => showToast("✨ Baru saja: Kedai Kopi Bandung mencoba Demo KasirVIP"), 3500);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
