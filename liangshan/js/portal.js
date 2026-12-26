/**
 * Interactive Portal Engine for China Africa Trucks · Liangshan Hub
 * - Mobile Navigation & Hero Reel Audio Control
 * - Multi-Filter Inventory Showroom + Vehicle Spec & Inspection Modal
 * - 16-Video TikTok Vertical Cinema Wall + Theater Modal (Prev/Next/Audio/WhatsApp)
 * - Africa 12-Port CIF Freight & 2026 Dual-Compliance Calculator
 * - Dual Formspree + Direct WhatsApp RFQ Builder
 */

(function () {
  const DATA = window.LS_DATA;
  if (!DATA) return;

  function waLink(message) {
    return `https://wa.me/${DATA.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function formatUsd(num) {
    return "USD $" + Number(num).toLocaleString("en-US");
  }

  /* 1. Mobile Header Menu & Hero Reel Toggle */
  function initHeaderAndHero() {
    const burger = document.getElementById("lsBurger");
    const nav = document.getElementById("lsNav");
    if (burger && nav) {
      burger.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        burger.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          nav.classList.remove("open");
          burger.setAttribute("aria-expanded", "false");
        });
      });
    }

    const heroVideo = document.getElementById("lsHeroReel");
    const muteBtn = document.getElementById("lsHeroMuteBtn");
    if (heroVideo && muteBtn) {
      muteBtn.addEventListener("click", () => {
        heroVideo.muted = !heroVideo.muted;
        if (!heroVideo.muted) {
          heroVideo.play().catch(() => {});
        }
        muteBtn.innerHTML = heroVideo.muted
          ? '<i class="fas fa-volume-xmark" aria-hidden="true"></i>'
          : '<i class="fas fa-volume-high" aria-hidden="true"></i>';
        muteBtn.setAttribute("aria-label", heroVideo.muted ? "Unmute video" : "Mute video");
      });
    }
  }

  /* 2. Stock Showroom Renderer & Filter */
  function renderStockCards(container, items) {
    if (!container) return;
    if (!items.length) {
      container.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:48px 20px;background:#fff;border:1px solid var(--ls-line);border-radius:12px;">
          <h3 style="margin:0 0 8px;">No exact stock match in this filter view</h3>
          <p style="color:var(--ls-body);margin:0 0 18px;">We hold 1,000+ rotating units in our Liangshan yard including custom LHD/RHD builds.</p>
          <a class="ls-btn ls-btn-wa" href="${waLink("Hello Leo, please check your Liangshan yard stock for my required truck/trailer specification.")}" target="_blank" rel="noopener">
            <i class="fab fa-whatsapp"></i> Ask Yard Manager on WhatsApp
          </a>
        </div>`;
      return;
    }

    container.innerHTML = items
      .map((item) => {
        const isNew = item.condition === "Brand New";
        const condClass = isNew ? "ls-badge-emerald" : "ls-badge-gold";
        const steerBadge =
          item.steering === "RHD"
            ? `<span class="ls-badge ls-badge-rhd">RHD · Right-Hand</span>`
            : item.steering === "LHD"
            ? `<span class="ls-badge ls-badge-dark">LHD · Left-Hand</span>`
            : `<span class="ls-badge ls-badge-dark">Universal Kingpin</span>`;

        const quoteMsg = `Hello China Africa Trucks (Liangshan Hub), I am interested in Stock [${item.id}] ${item.title} (Ref Price ${formatUsd(item.priceUsd)} FOB Qingdao). Please send walkaround video and CIF quote.`;

        return `
        <article class="ls-stock-card" data-id="${item.id}">
          <div class="ls-stock-thumb" data-open-stock="${item.id}" role="button" tabindex="0" aria-label="Inspect ${item.title}">
            <img src="${item.image}" alt="${item.title}" loading="lazy" width="800" height="600">
            <div class="ls-stock-badges">
              <span class="ls-badge ${condClass}">${item.condition} · ${item.year}</span>
              ${steerBadge}
            </div>
          </div>
          <div class="ls-stock-body">
            <div class="ls-stock-meta">
              <span>${item.brand}</span>
              <span>ID: ${item.id}</span>
            </div>
            <h3>${item.title}</h3>
            <p class="ls-stock-summary">${item.summary}</p>
            <div class="ls-spec-pills">
              <div><span>Power / Capacity</span><strong>${item.power}</strong></div>
              <div><span>Configuration</span><strong>${item.spec2}</strong></div>
            </div>
            <div class="ls-refurb-tags">
              ${item.tags.map((t) => `<span>${t}</span>`).join("")}
            </div>
            <div class="ls-stock-price-row">
              <div class="ls-price-box">
                <small>FOB Qingdao Reference</small>
                <strong>${formatUsd(item.priceUsd)}</strong>
              </div>
              <span class="ls-save-pill">${item.savingLabel}</span>
            </div>
            <div class="ls-stock-actions">
              <button type="button" class="ls-btn ls-btn-outline ls-btn-sm" data-open-stock="${item.id}">
                <i class="fas fa-sliders" aria-hidden="true"></i> Full Specs
              </button>
              <a href="${waLink(quoteMsg)}" target="_blank" rel="noopener" class="ls-btn ls-btn-wa ls-btn-sm">
                <i class="fab fa-whatsapp" aria-hidden="true"></i> Get Video &amp; Quote
              </a>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function initShowroom() {
    const grid = document.getElementById("lsStockGrid");
    if (!grid) return;

    const mode = grid.getAttribute("data-mode") || "all";
    let baseList =
      mode === "featured"
        ? DATA.inventory.filter((x) => x.featured)
        : mode === "trailers-only"
        ? DATA.inventory.filter((x) => x.category === "trailer" || x.category === "tanker")
        : mode === "trucks-only"
        ? DATA.inventory.filter((x) => x.category === "tractor" || x.category === "dump")
        : DATA.inventory.slice();

    let activeCat = "all";
    let activeBrand = "all";
    let activeSteer = "all";
    let searchTerm = "";

    const countEl = document.getElementById("lsStockCount");
    const brandSel = document.getElementById("lsBrandFilter");
    const steerSel = document.getElementById("lsSteerFilter");
    const searchInp = document.getElementById("lsSearchFilter");

    function update() {
      const filtered = baseList.filter((item) => {
        if (activeCat !== "all") {
          if (activeCat === "rhd" && item.steering !== "RHD") return false;
          else if (activeCat === "trucks" && item.category !== "tractor" && item.category !== "dump") return false;
          else if (activeCat === "trailers" && item.category !== "trailer" && item.category !== "tanker") return false;
          else if (!["rhd", "trucks", "trailers"].includes(activeCat) && item.category !== activeCat) return false;
        }
        if (activeBrand !== "all" && item.brand !== activeBrand) return false;
        if (activeSteer !== "all") {
          if (activeSteer === "NEW" && item.condition !== "Brand New") return false;
          if (activeSteer === "REMAN" && item.condition !== "Refurbished") return false;
          if ((activeSteer === "LHD" || activeSteer === "RHD") && item.steering !== activeSteer && item.steering !== "ALL") return false;
        }
        if (searchTerm) {
          const hay = `${item.id} ${item.brand} ${item.title} ${item.power} ${item.summary} ${item.tags.join(" ")}`.toLowerCase();
          if (!hay.includes(searchTerm)) return false;
        }
        return true;
      });

      renderStockCards(grid, filtered);
      if (countEl) {
        countEl.textContent = `${filtered.length} verified ${filtered.length === 1 ? "unit" : "units"}`;
      }
    }

    document.querySelectorAll("[data-stock-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-stock-filter");
        document.querySelectorAll("[data-stock-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        update();
      });
    });

    if (brandSel) brandSel.addEventListener("change", () => { activeBrand = brandSel.value; update(); });
    if (steerSel) steerSel.addEventListener("change", () => { activeSteer = steerSel.value; update(); });
    if (searchInp) searchInp.addEventListener("input", () => { searchTerm = searchInp.value.trim().toLowerCase(); update(); });

    grid.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-stock]");
      if (trigger) {
        openStockModal(trigger.getAttribute("data-open-stock"));
      }
    });

    update();
  }

  /* 3. Stock Specification & Inspection Modal */
  function openStockModal(stockId) {
    const item = DATA.inventory.find((x) => x.id === stockId);
    const modal = document.getElementById("lsStockModalBackdrop");
    const content = document.getElementById("lsStockModalContent");
    if (!item || !modal || !content) return;

    const waMsg = `Hello China Africa Trucks, please send full inspection report, walkaround video and CIF price for [${item.id}] ${item.title} (${formatUsd(item.priceUsd)} FOB Qingdao).`;

    content.innerHTML = `
      <div class="ls-stock-modal-grid">
        <div class="ls-stock-modal-media">
          <img src="${item.image}" alt="${item.title}">
        </div>
        <div class="ls-stock-modal-body">
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <span class="ls-badge ls-badge-emerald">${item.id}</span>
            <span class="ls-badge ls-badge-gold">${item.condition} · ${item.year}</span>
            <span class="ls-badge ls-badge-dark">Steering: ${item.steering}</span>
          </div>
          <h3 style="font-size:23px;margin:0 0 8px;">${item.title}</h3>
          <p style="color:var(--ls-body);font-size:14px;margin:0 0 16px;">${item.summary}</p>
          <div class="ls-table-wrap" style="margin-bottom:16px;">
            <table class="ls-table">
              <tbody>
                <tr><td><strong>Brand / Origin</strong></td><td>${item.brand} · Liangshan Base, Shandong</td></tr>
                <tr><td><strong>Engine / Payload</strong></td><td>${item.power}</td></tr>
                <tr><td><strong>Chassis / Spec</strong></td><td>${item.spec2}</td></tr>
                <tr><td><strong>Drivetrain / Running Gear</strong></td><td>${item.gearbox}</td></tr>
                <tr><td><strong>Tyres Specification</strong></td><td>${item.tyres}</td></tr>
                <tr><td><strong>FOB Qingdao Reference</strong></td><td><strong style="color:var(--ls-emerald);font-size:17px;">${formatUsd(item.priceUsd)}</strong> (${item.savingLabel})</td></tr>
                <tr><td><strong>Dispatch Lead Time</strong></td><td>7–15 Days after 30% T/T Deposit · Live Named Video Inspection before Balance</td></tr>
              </tbody>
            </table>
          </div>
          <div class="ls-refurb-tags" style="margin-bottom:18px;">
            ${item.tags.map((t) => `<span><i class="fas fa-check"></i> ${t}</span>`).join("")}
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <a href="${waLink(waMsg)}" target="_blank" rel="noopener" class="ls-btn ls-btn-wa" style="flex:1;">
              <i class="fab fa-whatsapp"></i> Request Walkaround Video &amp; PI
            </a>
            <a href="export-guide.html" class="ls-btn ls-btn-outline">
              <i class="fas fa-ship"></i> Check CIF Freight
            </a>
          </div>
        </div>
      </div>`;

    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  /* 4. TikTok 9:16 Video Wall & Vertical Cinema Modal */
  let currentVideoIdx = 0;
  let visibleVideos = DATA.videos.slice();

  function renderVideoWall(container, list) {
    if (!container) return;
    container.innerHTML = list
      .map(
        (v, idx) => `
      <article class="ls-video-card" data-vcode="${v.code}" data-vidx="${idx}" role="button" tabindex="0" aria-label="Play TikTok video ${v.title}">
        <img class="ls-video-poster" src="${v.poster}" alt="${v.title}" loading="lazy" width="540" height="960">
        <div class="ls-video-top">
          <span class="ls-vseries-tag">${v.seriesLabel}</span>
          <span class="ls-vdur"><i class="fas fa-clock"></i> ${v.duration}</span>
        </div>
        <div class="ls-video-play-icon" aria-hidden="true">
          <i class="fas fa-play"></i>
        </div>
        <div class="ls-video-bottom">
          <h3>${v.title}</h3>
          <p>${v.desc}</p>
          ${v.dramatization ? '<span class="ls-ai-scene-note">Scenario visualization · Verify stock via live video</span>' : ""}
        </div>
      </article>`
      )
      .join("");
  }

  function openVideoModal(idx) {
    if (idx < 0 || idx >= visibleVideos.length) return;
    currentVideoIdx = idx;
    const v = visibleVideos[idx];
    const backdrop = document.getElementById("lsVideoModalBackdrop");
    const player = document.getElementById("lsModalVideoPlayer");
    const seriesEl = document.getElementById("lsModalVideoSeries");
    const titleEl = document.getElementById("lsModalVideoTitle");
    const descEl = document.getElementById("lsModalVideoDesc");
    const noteEl = document.getElementById("lsModalVideoNote");
    const waBtn = document.getElementById("lsModalVideoWa");

    if (!backdrop || !player) return;
    player.src = v.src;
    player.poster = v.poster;
    player.currentTime = 0;
    player.muted = false;
    player.play().catch(() => {
      player.muted = true;
      player.play().catch(() => {});
    });

    if (seriesEl) seriesEl.textContent = `${v.seriesLabel} · Episode ${v.code}`;
    if (titleEl) titleEl.textContent = v.title;
    if (descEl) descEl.textContent = v.desc;
    if (noteEl) {
      noteEl.hidden = !v.dramatization;
      noteEl.textContent = v.dramatization
        ? "Note: Includes AI-assisted scenario cinematography. Every actual vehicle purchase is verified by real-time live WhatsApp video in our Liangshan yard."
        : "";
    }
    if (waBtn) {
      const msg = `Hello Leo (@ChinaAfricaTrucks), I watched video [${v.code}: ${v.title}]. Keyword: ${v.ctaKeyword}. Please send matching ready-stock details and FOB/CIF quotation.`;
      waBtn.href = waLink(msg);
    }

    backdrop.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeAllModals() {
    const vModal = document.getElementById("lsVideoModalBackdrop");
    const player = document.getElementById("lsModalVideoPlayer");
    if (vModal && !vModal.hidden) {
      if (player) {
        player.pause();
        player.removeAttribute("src");
      }
      vModal.hidden = true;
    }
    const sModal = document.getElementById("lsStockModalBackdrop");
    if (sModal && !sModal.hidden) {
      sModal.hidden = true;
    }
    document.body.classList.remove("modal-open");
  }

  function initVideoShowcase() {
    const wall = document.getElementById("lsVideoGrid");
    if (wall) {
      const limit = parseInt(wall.getAttribute("data-limit") || "0", 10);
      const featuredCodes = ["A01", "B06", "C01", "C02", "D03", "G01", "A03", "H03"];
      let baseVideos =
        limit > 0
          ? featuredCodes.slice(0, limit).map((c) => DATA.videos.find((v) => v.code === c)).filter(Boolean)
          : DATA.videos.slice();

      visibleVideos = baseVideos;
      renderVideoWall(wall, visibleVideos);

      document.querySelectorAll("[data-video-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const f = btn.getAttribute("data-video-filter");
          document.querySelectorAll("[data-video-filter]").forEach((b) => b.classList.toggle("active", b === btn));
          visibleVideos = f === "all" ? DATA.videos.slice() : DATA.videos.filter((v) => v.series === f);
          renderVideoWall(wall, visibleVideos);
        });
      });

      wall.addEventListener("click", (e) => {
        const card = e.target.closest(".ls-video-card");
        if (card) {
          openVideoModal(parseInt(card.getAttribute("data-vidx"), 10));
        }
      });
    }

    const prevBtn = document.getElementById("lsModalPrev");
    const nextBtn = document.getElementById("lsModalNext");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const nextIdx = (currentVideoIdx - 1 + visibleVideos.length) % visibleVideos.length;
        openVideoModal(nextIdx);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const nextIdx = (currentVideoIdx + 1) % visibleVideos.length;
        openVideoModal(nextIdx);
      });
    }

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", closeAllModals);
    });
    document.querySelectorAll(".ls-modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) closeAllModals();
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllModals();
    });
  }

  /* 5. Africa 12-Port CIF Freight & 2026 Dual-Compliance Simulator */
  function initPortCalculator() {
    const portSel = document.getElementById("lsCalcPort");
    const vehSel = document.getElementById("lsCalcVehicle");
    const methodSel = document.getElementById("lsCalcMethod");
    const qtyInp = document.getElementById("lsCalcQty");
    if (!portSel || !vehSel) return;

    portSel.innerHTML = DATA.ports
      .map((p) => `<option value="${p.code}">${p.country} — ${p.name}</option>`)
      .join("");

    const vehicleFobMap = {
      tractor: { label: "Refurbished 6x4 Tractor Head (HOWO / Shacman)", fob: 19800, rateKey: "tractor" },
      dump: { label: "Refurbished 6x4 Mining Dump Truck (HOWO 371 / J6P)", fob: 18500, rateKey: "dump" },
      flatbed: { label: "Brand-New Liangshan 40ft 3-Axle Flatbed Trailer", fob: 9200, rateKey: "trailer" },
      lowbed: { label: "Brand-New Liangshan 80T Gooseneck Lowbed / Fuel Tanker", fob: 15800, rateKey: "trailer" }
    };

    function recalculate() {
      const port = DATA.ports.find((p) => p.code === portSel.value) || DATA.ports[0];
      const veh = vehicleFobMap[vehSel.value] || vehicleFobMap.tractor;
      const method = methodSel ? methodSel.value : "roro";
      const qty = Math.max(1, Math.min(50, parseInt(qtyInp ? qtyInp.value : "1", 10) || 1));

      let unitFreight = port.rates[veh.rateKey];
      let methodLabel = "RoRo Vessel (Drive-On Deck)";
      if (method === "bulkStack") {
        if (vehSel.value === "flatbed") {
          unitFreight = port.rates.bulkStack;
          methodLabel = "3-in-1 Stacked Deck / 40HC Containerized (Saves ~30% Freight)";
        } else {
          unitFreight = Math.round(port.rates[veh.rateKey] * 0.96);
          methodLabel = "Break-Bulk Vessel Under-Deck / Wax-Protected";
        }
      } else if (method === "flatRack") {
        unitFreight = port.rates.flatRack;
        methodLabel = "40ft Flat-Rack Container Lashing";
      }

      // Fleet discount for 3+ units
      const fleetDiscount = qty >= 5 ? 600 : qty >= 2 ? 300 : 0;
      const netFob = veh.fob - fleetDiscount;
      const estCifUnit = netFob + unitFreight;
      const estTotal = estCifUnit * qty;

      const setTxt = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };

      setTxt("lsOutPortTitle", `${port.name}, ${port.country}`);
      setTxt("lsOutPortRegion", `${port.region} · Origin: Qingdao Port, Shandong · ${methodLabel}`);
      setTxt("lsOutTransit", port.transit);
      setTxt("lsOutFreight", `${formatUsd(unitFreight)} / unit`);
      setTxt("lsOutCif", `${formatUsd(estCifUnit)} / unit`);
      setTxt("lsOutTotal", `Est. Total (${qty} ${qty === 1 ? "unit" : "units"}): ${formatUsd(estTotal)} CIF ${port.name.split(" ")[0]}*`);
      setTxt("lsOutSteering", `Steering Rule: ${port.steering} · Age Rule: ${port.maxAge}`);

      const alertBox = document.getElementById("lsOutAlert");
      if (alertBox) {
        alertBox.className = `ls-compliance-alert ${port.alertType === "warn" ? "warn" : ""}`;
        alertBox.innerHTML = `<strong><i class="fas fa-shield-halved"></i> 2026 Compliance Advisory:</strong> ${port.note}`;
      }

      const docsBox = document.getElementById("lsOutDocs");
      if (docsBox) {
        docsBox.innerHTML = port.docs
          .concat(["China 2026 Export License (>180d / MIIT CCC)"])
          .map((d) => `<span><i class="fas fa-file-circle-check"></i> ${d}</span>`)
          .join("");
      }

      const waBtn = document.getElementById("lsOutWaBtn");
      if (waBtn) {
        const msg = `Hello China Africa Trucks, please confirm exact spot CIF quotation to ${port.name} (${port.country}):\n- Vehicle: ${veh.label}\n- Quantity: ${qty}\n- Preferred Shipping: ${methodLabel}\n- Website Baseline Estimate: ${formatUsd(estCifUnit)}/unit CIF. Please verify current vessel schedule and required ${port.docs[0]} documents.`;
        waBtn.href = waLink(msg);
      }
    }

    [portSel, vehSel, methodSel, qtyInp].forEach((el) => {
      if (el) {
        el.addEventListener("change", recalculate);
        el.addEventListener("input", recalculate);
      }
    });
    recalculate();
  }

  /* 6. Instant WhatsApp Quote Helper on RFQ Form */
  function initRfqWhatsAppBridge() {
    const waDirectBtn = document.getElementById("lsFormWaDirect");
    const form = document.getElementById("lsRfqForm");
    if (!waDirectBtn || !form) return;

    waDirectBtn.addEventListener("click", () => {
      const name = (form.querySelector('[name="name"]')?.value || "").trim();
      const country = (form.querySelector('[name="country"]')?.value || "").trim();
      const product = (form.querySelector('[name="product"]')?.value || "Refurbished Truck / Liangshan Trailer").trim();
      const qty = (form.querySelector('[name="quantity"]')?.value || "1").trim();
      const notes = (form.querySelector('[name="message"]')?.value || "").trim();

      const msg =
        `Hello Leo (China Africa Trucks · Liangshan Hub),\n` +
        `Name: ${name || "Fleet Buyer"}\n` +
        `Destination Country/Port: ${country || "Africa"}\n` +
        `Interested Model: ${product} (Qty: ${qty})\n` +
        (notes ? `Requirements: ${notes}\n` : "") +
        `Please send ready-stock walkaround videos and FOB/CIF quotation.`;
      window.open(waLink(msg), "_blank", "noopener");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderAndHero();
    initShowroom();
    initVideoShowcase();
    initPortCalculator();
    initRfqWhatsAppBridge();
  });
})();
