(function () {
  const QUAIL_SLUGS = [
    "mild-pickled-quail-eggs",
    "spicy-pickled-quail-eggs",
    "pickled-jalapeno-quail-eggs",
    "jalapeno-quail-eggs"
  ];

  const QUAIL_PRICE_OVERRIDES = {
    "mild-pickled-quail-eggs": null,
    "spicy-pickled-quail-eggs": null,
    "pickled-jalapeno-quail-eggs": null,
    "jalapeno-quail-eggs": null
  };

  const BLURBS = {
    "mild-pickled-quail-eggs": "Mild, tangy, and snack-ready.",
    "spicy-pickled-quail-eggs": "Bold heat with country flavor.",
    "pickled-jalapeno-quail-eggs": "Jalapeno bite with a savory finish.",
    "jalapeno-quail-eggs": "Jalapeno bite with a savory finish."
  };

  function money(value) {
    if (value === null || value === undefined || value === "") return "Price coming soon";
    return "$" + Number(value).toFixed(2);
  }

  function safeText(value) {
    return String(value || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function productUrl(product) {
    return "product.html?slug=" + encodeURIComponent(product.slug);
  }

  function getImage(product) {
    if (!product || !product.images) return "";
    if (Array.isArray(product.images) && product.images.length) return product.images[0];
    if (typeof product.images === "string") return product.images;
    return "";
  }

  function normalizeFeatured() {
    if (!Array.isArray(window.KB_PRODUCTS)) return;

    window.KB_PRODUCTS.forEach((product) => {
      if (!product || !product.slug) return;

      product.featured = QUAIL_SLUGS.includes(product.slug);

      if (product.featured) {
        const override = QUAIL_PRICE_OVERRIDES[product.slug];

        if (override !== null && override !== undefined && override !== "" && !Number.isNaN(Number(override))) {
          product.price = Number(override);
        }

        if (!Array.isArray(product.tags)) product.tags = [];
        if (!product.tags.includes("Best Seller")) product.tags.unshift("Best Seller");
      }
    });
  }

  function removeOldPopup() {
    const oldPopup = document.getElementById("kb-quail-spotlight");
    if (oldPopup) oldPopup.remove();
    document.body.classList.remove("has-quail-spotlight");
  }

  function setTopOffset() {
    const banner = document.getElementById("kb-quail-top-marquee");
    if (!banner) return;

    const header =
      document.getElementById("kb-header") ||
      document.querySelector("header") ||
      document.querySelector(".site-header");

    if (!header) {
      banner.style.top = "10px";
      return;
    }

    const rect = header.getBoundingClientRect();
    const top = Math.max(8, rect.bottom + 8);
    banner.style.top = top + "px";
  }

  function buildBanner() {
    removeOldPopup();

    if (document.getElementById("kb-quail-top-marquee")) return;
    if (!Array.isArray(window.KB_PRODUCTS)) return;

    const quailProducts = window.KB_PRODUCTS.filter((product) => QUAIL_SLUGS.includes(product.slug));

    if (!quailProducts.length) return;

    const banner = document.createElement("section");
    banner.id = "kb-quail-top-marquee";
    banner.className = "kb-quail-top-marquee";
    banner.setAttribute("aria-label", "Best selling quail eggs");

    const itemHtml = quailProducts.map((product) => {
      const image = getImage(product);
      const blurb = BLURBS[product.slug] || product.description || "Best-selling Katie Bug's quail eggs.";

      return `
        <a class="kb-quail-marquee-card" href="${productUrl(product)}">
          <span class="kb-quail-marquee-badge">Best Seller</span>
          ${image ? `<img src="${safeText(image)}" alt="${safeText(product.title)}" />` : ""}
          <span class="kb-quail-marquee-copy">
            <strong>${safeText(product.title)}</strong>
            <small>${safeText(blurb)}</small>
            <em>${money(product.price)}</em>
          </span>
        </a>
      `;
    }).join("");

    banner.innerHTML = `
      <div class="kb-quail-marquee-window">
        <div class="kb-quail-marquee-track">
          <div class="kb-quail-marquee-group">${itemHtml}</div>
          <div class="kb-quail-marquee-group" aria-hidden="true">${itemHtml}</div>
        </div>
      </div>
    `;

    document.body.appendChild(banner);
    setTopOffset();

    window.addEventListener("resize", setTopOffset);
    window.addEventListener("scroll", setTopOffset, { passive: true });
  }

  normalizeFeatured();

  document.addEventListener("DOMContentLoaded", function () {
    normalizeFeatured();
    setTimeout(buildBanner, 150);
    setTimeout(buildBanner, 600);
  });

  window.addEventListener("load", function () {
    normalizeFeatured();
    setTimeout(buildBanner, 300);
  });
})();
