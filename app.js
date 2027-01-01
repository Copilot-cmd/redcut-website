(() => {
  "use strict";

  const screenshots = [
    {
      src: "./assets/screenshots/hero-home.png",
      group: "store",
      tag: "HOME & HERO",
      title: "Tangerine-Red & White Hero + Filter Bar",
      desc: "4-tile studio photo collage, solid black cut labels, delivery ETA picker, and quick search tags."
    },
    {
      src: "./assets/screenshots/search-live.png",
      group: "search",
      tag: "LIVE SEARCH",
      title: "Instant Search Suggestions Dropdown",
      desc: "Live search matching cuts and combos (e.g. 'rohu') with thumbnails, bone badges, prices, and quick + Add."
    },
    {
      src: "./assets/screenshots/fish-seafood.png",
      group: "store",
      tag: "FISH & SEAFOOD",
      title: "Balanced 3×2 Seafood Grid",
      desc: "Rohu, Surmai, Pomfret (With Bone) alongside Basa, Tilapia, and Tiger Prawns (Boneless)."
    },
    {
      src: "./assets/screenshots/mutton-cuts.png",
      group: "store",
      tag: "GOAT MUTTON",
      title: "With Bone & Boneless Mutton Options",
      desc: "Toggle between bone-in curry/soup cuts and boneless chunks/keema right inside the section."
    },
    {
      src: "./assets/screenshots/value-combos.png",
      group: "store",
      tag: "VALUE COMBOS",
      title: "Bundled Family & Protein Packs",
      desc: "Save ₹89–₹128 with matte-black tray trio packs and 100% boneless protein meal-prep combos."
    },
    {
      src: "./assets/screenshots/cart-drawer.png",
      group: "checkout",
      tag: "CART & PROMOS",
      title: "Slide-Out Basket with FRESH10 Applied",
      desc: "Free chilled delivery progress bar, quantity steppers, promo codes, and live itemized totals."
    },
    {
      src: "./assets/screenshots/orders-history.png",
      group: "checkout",
      tag: "ORDER HISTORY",
      title: "Saved Orders Modal",
      desc: "Orders persist in localStorage with Order ID (#RC-...), delivery slot, payment mode, and cut breakdown."
    }
  ];

  const prices = [
    { name: "Chicken Curry Cut (Skinless)", cat: "Chicken", bone: "bone-in", pack: "500g", price: 149, perKg: 298 },
    { name: "Chicken Biryani Cut", cat: "Chicken", bone: "bone-in", pack: "500g", price: 159, perKg: 318 },
    { name: "Chicken Breast Fillet", cat: "Chicken", bone: "boneless", pack: "500g", price: 219, perKg: 438 },
    { name: "Chicken Thigh Tikka Cubes", cat: "Chicken", bone: "boneless", pack: "500g", price: 229, perKg: 458 },
    { name: "Chicken Keema (Mince)", cat: "Chicken", bone: "boneless", pack: "500g", price: 209, perKg: 418 },
    { name: "Rohu Bengali Cut", cat: "Fish & Seafood", bone: "bone-in", pack: "500g", price: 199, perKg: 398 },
    { name: "Surmai (King Fish) Steaks", cat: "Fish & Seafood", bone: "bone-in", pack: "500g", price: 389, perKg: 778 },
    { name: "Silver Pomfret (Whole Cleaned)", cat: "Fish & Seafood", bone: "bone-in", pack: "500g", price: 449, perKg: 898 },
    { name: "Basa White Fish Fillet", cat: "Fish & Seafood", bone: "boneless", pack: "500g", price: 249, perKg: 498 },
    { name: "Tilapia Fillet (Skinless)", cat: "Fish & Seafood", bone: "boneless", pack: "500g", price: 219, perKg: 438 },
    { name: "Tiger Prawns (Cleaned & Deveined)", cat: "Fish & Seafood", bone: "boneless", pack: "250g", price: 329, perKg: 1316 },
    { name: "Goat Mutton Curry Cut", cat: "Mutton", bone: "bone-in", pack: "500g", price: 399, perKg: 798 },
    { name: "Goat Soup Bones / Paya Cut", cat: "Mutton", bone: "bone-in", pack: "500g", price: 229, perKg: 458 },
    { name: "Goat Boneless Curry Chunks", cat: "Mutton", bone: "boneless", pack: "500g", price: 479, perKg: 958 },
    { name: "Goat Mutton Keema (Mince)", cat: "Mutton", bone: "boneless", pack: "500g", price: 459, perKg: 918 },
    { name: "Family Trio Feast Pack", cat: "Value Combos", bone: "mixed", pack: "1.25kg", price: 549, perKg: 439 },
    { name: "Boneless Protein Prep Pack", cat: "Value Combos", bone: "boneless", pack: "1kg", price: 439, perKg: 439 }
  ];

  let activeShotFilter = "all";
  let activePriceFilter = "all";
  let visibleShots = screenshots.slice();
  let lightboxIdx = 0;

  const galleryGrid = document.getElementById("gallery-grid");
  const priceTbody = document.getElementById("price-tbody");
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbTag = document.getElementById("lightbox-tag");
  const lbCap = document.getElementById("lightbox-caption");
  const lbCounter = document.getElementById("lightbox-counter");

  function fmt(n) {
    return "₹" + n.toLocaleString("en-IN");
  }

  function boneText(b) {
    if (b === "bone-in") return "With Bone";
    if (b === "boneless") return "Boneless";
    return "Mixed";
  }

  function renderGallery() {
    visibleShots = activeShotFilter === "all"
      ? screenshots
      : screenshots.filter((s) => s.group === activeShotFilter);

    galleryGrid.innerHTML = visibleShots
      .map(
        (s, idx) => `
          <button type="button" class="shot-card" data-shot-idx="${idx}" aria-label="View screenshot: ${s.title}">
            <div class="shot-card__media">
              <img src="${s.src}" alt="${s.title}" loading="lazy" />
              <span class="label-black label-black--sm shot-card__tag">${s.tag}</span>
            </div>
            <div class="shot-card__body">
              <h3>${s.title}</h3>
              <p>${s.desc}</p>
            </div>
          </button>
        `
      )
      .join("");
  }

  function renderPrices() {
    const list = activePriceFilter === "all"
      ? prices
      : prices.filter((p) => p.bone === activePriceFilter);

    priceTbody.innerHTML = list
      .map(
        (p) => `
          <tr>
            <td><strong>${p.name}</strong></td>
            <td>${p.cat}</td>
            <td><span class="label-black label-black--sm">${boneText(p.bone)}</span></td>
            <td>${p.pack}</td>
            <td><span class="price-badge">${fmt(p.price)}</span></td>
            <td>${fmt(p.perKg)}/kg</td>
          </tr>
        `
      )
      .join("");
  }

  function openLightbox(idx) {
    lightboxIdx = (idx + visibleShots.length) % visibleShots.length;
    const item = visibleShots[lightboxIdx];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTag.textContent = item.tag;
    lbCap.textContent = item.title;
    lbCounter.textContent = `${lightboxIdx + 1} / ${visibleShots.length}`;
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-shot-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeShotFilter = btn.dataset.shotFilter;
      document.querySelectorAll("[data-shot-filter]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderGallery();
    });
  });

  document.querySelectorAll("[data-price-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activePriceFilter = btn.dataset.priceFilter;
      document.querySelectorAll("[data-price-filter]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderPrices();
    });
  });

  galleryGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-shot-idx]");
    if (card) openLightbox(Number(card.dataset.shotIdx));
  });

  document.getElementById("lightbox-backdrop").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => openLightbox(lightboxIdx - 1));
  document.getElementById("lightbox-next").addEventListener("click", () => openLightbox(lightboxIdx + 1));

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lightboxIdx - 1);
    if (e.key === "ArrowRight") openLightbox(lightboxIdx + 1);
  });

  renderGallery();
  renderPrices();
})();
