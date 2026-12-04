(() => {
  const D = window.SITA_DATA;
  let activeFilter = "todos";
  let selectedIds = new Set(["cuaderno-colorear", "caja-pinturas", "yoyo"]);
  let activeSpecialPack = null;

  const packsGrid = document.getElementById("packsGrid");
  const filterBar = document.getElementById("filterBar");
  const productGrid = document.getElementById("productGrid");
  const encargosGrid = document.getElementById("encargosGrid");
  const evType = document.getElementById("evType");
  const evTheme = document.getElementById("evTheme");
  const evName = document.getElementById("evName");
  const evQty = document.getElementById("evQty");
  const evDate = document.getElementById("evDate");
  const evNotes = document.getElementById("evNotes");

  D.themes.forEach(t => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = t;
    evTheme.appendChild(opt);
  });

  function renderPacks() {
    packsGrid.innerHTML = D.packs.map(pk => `
      <article class="pack-card">
        <div class="pack-media">
          <img src="${pk.image}" alt="${pk.name}" loading="lazy">
          <span class="pack-tag">${pk.tag}</span>
        </div>
        <div class="pack-body">
          <h3>${pk.name}</h3>
          <p>${pk.subtitle}</p>
          <div class="pack-price-row">
            <span class="pack-price">${D.formatEur(pk.price)} <small>${pk.isSingleUnit ? "/ pack" : "/ ud"}</small></span>
            ${pk.separatePrice > pk.price ? `<span class="pack-old-price">${D.formatEur(pk.separatePrice)}</span>` : ""}
          </div>
          <button class="pack-select-btn" data-pack="${pk.id}">Elegir este pack →</button>
        </div>
      </article>
    `).join("");

    packsGrid.querySelectorAll("[data-pack]").forEach(btn => {
      btn.addEventListener("click", () => {
        const pk = D.packs.find(x => x.id === btn.dataset.pack);
        if (!pk) return;
        selectedIds = new Set(pk.items);
        activeSpecialPack = pk.isSingleUnit ? pk : null;
        evType.value = pk.eventDefault;
        if (pk.isSingleUnit) {
          evQty.value = 1;
          evTheme.value = "Regalo Fin de Curso / Profe";
        } else if (parseInt(evQty.value, 10) < 10) {
          evQty.value = 20;
        }
        renderProducts();
        renderSummary();
        document.getElementById("configurador").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderFilters() {
    filterBar.innerHTML = D.events.map(e => `
      <button class="filter-btn ${activeFilter === e.id ? "active" : ""}" data-filter="${e.id}">${e.label}</button>
    `).join("");

    filterBar.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        renderFilters();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const list = activeFilter === "todos"
      ? D.products
      : D.products.filter(p => p.category.includes(activeFilter));

    productGrid.innerHTML = list.map(p => {
      const isSel = selectedIds.has(p.id);
      const priceLabel = typeof p.price === "number" ? D.formatEur(p.price) : "A medida";
      return `
        <article class="product-card ${isSel ? "selected" : ""}">
          <div class="product-media"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
          <div class="product-body">
            <div class="product-top">
              <h3>${p.name}</h3>
              <span class="product-price">${priceLabel}</span>
            </div>
            <p>${p.shortDesc}</p>
            <button class="product-add" data-id="${p.id}">
              ${isSel ? "Añadido a tu pack ✓" : "+ Añadir a mi pack"}
            </button>
          </div>
        </article>
      `;
    }).join("");

    productGrid.querySelectorAll(".product-add").forEach(btn => {
      btn.addEventListener("click", () => {
        activeSpecialPack = null;
        const id = btn.dataset.id;
        if (selectedIds.has(id)) selectedIds.delete(id);
        else selectedIds.add(id);
        renderProducts();
        renderSummary();
      });
    });
  }

  function renderEncargos() {
    encargosGrid.innerHTML = D.encargos.map(e => `
      <article class="encargo-card">
        <div class="encargo-visual">
          <img src="${e.imgClosed}" alt="${e.title}" loading="lazy">
          <img src="${e.imgOpen}" alt="${e.title} abierto" class="open-img" loading="lazy">
          <span class="encargo-hint">Ver interior</span>
        </div>
        <div class="encargo-info">
          <div class="encargo-meta">
            <span>${e.event}</span>
            <span>${e.priceRef}</span>
          </div>
          <h3>${e.title}</h3>
          <p>${e.items}</p>
          <button class="encargo-load" data-encargo="${e.id}">Cargar este pack en el configurador →</button>
        </div>
      </article>
    `).join("");

    encargosGrid.querySelectorAll(".encargo-load").forEach(btn => {
      btn.addEventListener("click", () => {
        const enc = D.encargos.find(x => x.id === btn.dataset.encargo);
        if (!enc) return;
        activeSpecialPack = null;
        selectedIds = new Set(enc.presetIds);
        evType.value = enc.presetEvent;
        evTheme.value = enc.presetTheme;
        if (parseInt(evQty.value, 10) < 10) evQty.value = 20;
        renderProducts();
        renderSummary();
        document.getElementById("configurador").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderSummary() {
    const qty = Math.max(1, parseInt(evQty.value, 10) || 1);
    const items = activeSpecialPack
      ? [{ id: activeSpecialPack.id, name: activeSpecialPack.subtitle }]
      : D.products.filter(p => selectedIds.has(p.id));

    const quote = D.calculateQuote(selectedIds, qty, activeSpecialPack);

    // Update Live Tag Preview
    document.getElementById("tagPreviewEv").textContent = evType.value;
    document.getElementById("tagPreviewName").textContent = evName.value.trim() || "Inés · 5 años";
    document.getElementById("tagPreviewTheme").textContent = evTheme.value;

    // Update Volume Discount Meter (> 20 units => -10%)
    const meter = document.getElementById("discountMeter");
    const meterFill = document.getElementById("meterFill");
    const meterLabel = document.getElementById("meterLabel");
    const meterBadge = document.getElementById("meterBadge");
    const pct = Math.min(100, Math.round((qty / D.rules.volumeDiscountMinQty) * 100));
    meterFill.style.width = `${pct}%`;

    if (qty >= D.rules.volumeDiscountMinQty) {
      meter.classList.add("unlocked");
      meterLabel.textContent = "¡Descuento por volumen activado!";
      meterBadge.textContent = "-10% aplicado";
    } else {
      meter.classList.remove("unlocked");
      const remaining = D.rules.volumeDiscountMinQty - qty;
      meterLabel.textContent = remaining === 1
        ? "Añade 1 unidad más para desbloquear el -10%"
        : `Añade ${remaining} unidades más para desbloquear el -10%`;
      meterBadge.textContent = `${qty} / ${D.rules.volumeDiscountMinQty} uds`;
    }

    // Matched Pack Banner
    const banner = document.getElementById("matchedPackBanner");
    if (quote.matchedPack) {
      banner.style.display = "block";
      const saveText = quote.savingsPerUnit > 0
        ? ` · Ahorras ${D.formatEur(quote.savingsPerUnit)}/ud`
        : "";
      banner.textContent = `Tarifa ${quote.matchedPack.name} aplicada (${D.formatEur(quote.unitPrice)}/ud${saveText})`;
    } else {
      banner.style.display = "none";
    }

    // Selected Items List
    const summaryList = document.getElementById("summaryList");
    summaryList.innerHTML = items.length
      ? items.map(p => `
          <li>
            <span>${p.name}</span>
            ${activeSpecialPack
              ? `<button class="remove-item" data-clear-pack="1">Cambiar</button>`
              : `<button class="remove-item" data-id="${p.id}">Quitar</button>`}
          </li>
        `).join("")
      : `<li><span style="color:var(--ink-muted)">Elige un pack arriba o selecciona artículos del catálogo</span></li>`;

    summaryList.querySelectorAll(".remove-item").forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.dataset.clearPack) {
          activeSpecialPack = null;
          selectedIds.clear();
        } else {
          selectedIds.delete(btn.dataset.id);
        }
        renderProducts();
        renderSummary();
      });
    });

    // Price Breakdown
    const breakdown = document.getElementById("quoteBreakdown");
    const totalLabel = quote.total > 0
      ? `${D.formatEur(quote.total)}${quote.hasConsultItems ? " + a medida" : ""}`
      : "A medida";

    breakdown.innerHTML = `
      <div class="quote-row">
        <span>Precio por unidad</span>
        <span>${quote.unitPrice > 0 ? D.formatEur(quote.unitPrice) : "A consultar"}</span>
      </div>
      <div class="quote-row">
        <span>Cantidad</span>
        <span>${qty} ${qty === 1 ? "pack" : "packs"}</span>
      </div>
      ${quote.discountApplied ? `
        <div class="quote-row discount">
          <span>Descuento volumen (+20 uds)</span>
          <span>-${D.formatEur(quote.discountAmount)} (-10%)</span>
        </div>
      ` : ""}
      <div class="quote-total">
        <span>Total estimado</span>
        <strong>${totalLabel}</strong>
      </div>
      ${!quote.meetsMinimum && quote.total > 0 ? `
        <div class="min-warning">
          El pedido mínimo es de ${D.formatEur(D.rules.minOrderEur)}. Sube las unidades o añade otro artículo para completarlo.
        </div>
      ` : ""}
    `;

    const cfg = {
      event: evType.value,
      theme: evTheme.value,
      customText: evName.value.trim(),
      quantity: qty,
      date: evDate.value,
      notes: evNotes.value.trim(),
      items: items.map(i => i.name)
    };
    document.getElementById("waBtn").href = D.buildWhatsAppUrl(cfg, quote);
  }

  [evType, evTheme, evName, evQty, evDate, evNotes].forEach(el => {
    el.addEventListener("input", renderSummary);
    el.addEventListener("change", renderSummary);
  });

  // Progressive Scroll Reveal (only animates elements genuinely below the fold)
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.05 });

    document.querySelectorAll(".reveal").forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        el.classList.add("will-reveal");
        obs.observe(el);
      } else {
        el.classList.add("in");
      }
    });
  }

  // Subtle mouse parallax on ambient watercolor auras (desktop only)
  if (window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
    const auras = document.querySelectorAll(".aura");
    window.addEventListener("pointermove", e => {
      const rx = (e.clientX / window.innerWidth - 0.5) * 24;
      const ry = (e.clientY / window.innerHeight - 0.5) * 24;
      auras.forEach((a, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        a.style.marginLeft = `${rx * dir}px`;
        a.style.marginTop = `${ry * dir}px`;
      });
    }, { passive: true });
  }

  renderPacks();
  renderFilters();
  renderProducts();
  renderEncargos();
  renderSummary();
})();
