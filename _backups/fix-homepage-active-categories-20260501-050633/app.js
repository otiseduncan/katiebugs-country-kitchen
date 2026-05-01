const money = (value) => {
  if (value === null || value === undefined || value === "") return "Price coming soon";
  return `$${Number(value).toFixed(2)}`;
};

const priceValue = (product) => {
  if (product.price === null || product.price === undefined || product.price === "") return 999999;
  return Number(product.price);
};

function getCategory(slug) {
  return window.KB_CATEGORIES.find((cat) => cat.slug === slug);
}

function productUrl(product) {
  return `product.html?slug=${product.slug}`;
}

function iconFor(type) {
  const icons = {
    jam: "🫙",
    pickle: "🥒",
    sauce: "🍅",
    mix: "🥞",
    gift: "🎁"
  };

  return icons[type] || "🫙";
}

function safeText(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getProductImages(product) {
  if (!product || !product.images) return [];

  if (Array.isArray(product.images)) {
    return product.images.filter(Boolean);
  }

  if (typeof product.images === "string" && product.images.trim() !== "") {
    return [product.images.trim()];
  }

  return [];
}

function productImage(product, size = "card") {
  const images = getProductImages(product);
  const src = images.length ? images[0] : "";
  const fallback = `<span class="fallback-icon">${iconFor(product.type)}</span>`;

  if (!src) return fallback;

  return `
    ${fallback}
    <img
      src="${safeText(src)}"
      alt="${safeText(product.title)}"
      loading="lazy"
      onerror="this.remove()"
    />
  `;
}

function renderHeader() {
  const header = document.getElementById("kb-header");
  if (!header) return;

  header.innerHTML = `
    <div class="sale-carousel">
      <button class="sale-arrow" aria-label="Previous sale">‹</button>
      <span id="sale-text">Free shipping on orders over $75!</span>
      <button class="sale-arrow" aria-label="Next sale">›</button>
    </div>

    <header class="site-header">
      <a class="brand" href="index.html">
        <div class="ladybug-mark">🐞</div>
        <div>
          <div class="brand-name">Katie Bug's</div>
          <div class="brand-subtitle">Country Kitchen</div>
        </div>
      </a>

      <div class="header-tools">
        <button id="search-toggle" class="icon-btn">Search</button>
        <a href="#" class="icon-link">My Account</a>
        <button id="cart-button" class="cart-btn">Cart (<span id="cart-count">0</span>)</button>
      </div>
    </header>

    <nav class="main-nav">
      <a href="index.html">Home</a>
      <a href="shop.html">Shop All</a>
      <a href="jams-jellies.html">Jams & Jellies</a>
      <a href="fruit-butters.html">Fruit Butters</a>
      <a href="pickles.html">Pickles</a>
      <a href="quail-eggs.html">Quail Eggs</a>
      <a href="relish.html">Relish</a>
      <a href="sauces.html">Sauces</a>
      <a href="salad-dressings.html">Salad Dressings</a>
      <a href="baking-mixes.html">Baking Mixes</a>
      <a href="gift-sets.html">Gift Sets</a>
      <a href="about.html">About Us</a>
      <a href="recipes.html">Recipes</a>
      <a href="store.html">Our Store</a>
      <a href="contact.html">Contact</a>
    </nav>

    <div id="search-panel" class="search-panel">
      <input id="site-search" type="search" placeholder="Search jams, pickles, sauces..." />
      <div id="search-results" class="search-results"></div>
    </div>
  `;

  setupSaleCarousel();
  setupSearch();
  updateCartCount();
}

function renderFooter() {
  const footer = document.getElementById("kb-footer");
  if (!footer) return;

  footer.innerHTML = `
    <section class="trust-bar">
      <div>🥣 <strong>Small Batch Made</strong><span>Quality you can taste</span></div>
      <div>❤️ <strong>Made with Love</strong><span>Goodness in every jar</span></div>
      <div>🚚 <strong>Fast Shipping</strong><span>Carefully packed orders</span></div>
      <div>🌿 <strong>Quality Ingredients</strong><span>Simple, honest flavor</span></div>
    </section>

    <footer class="footer">
      <div>
        <h3>Katie Bug's Country Kitchen</h3>
        <p>Homemade taste. Made with love. A country kitchen shopping experience built for local favorites and online sales.</p>
      </div>
      <div>
        <h4>Shop</h4>
        <a href="jams-jellies.html">Jams & Jellies</a>
        <a href="fruit-butters.html">Fruit Butters</a>
        <a href="pickles.html">Pickles</a>
        <a href="quail-eggs.html">Quail Eggs</a>
        <a href="relish.html">Relish</a>
        <a href="sauces.html">Sauces</a>
        <a href="salad-dressings.html">Salad Dressings</a>
        <a href="baking-mixes.html">Baking Mixes</a>
        <a href="gift-sets.html">Gift Sets</a>
      </div>
      <div>
        <h4>Info</h4>
        <a href="about.html">About Us</a>
        <a href="recipes.html">Recipes</a>
        <a href="store.html">Our Store</a>
        <a href="contact.html">Contact</a>
      </div>
      <div>
        <h4>Newsletter</h4>
        <p>Sign up for recipes, new products, and special offers.</p>
        <form class="newsletter">
          <input type="email" placeholder="Enter your email" />
          <button>Sign Up</button>
        </form>
      </div>
    </footer>

    <div class="copyright">
      © 2026 Katie Bug's Country Kitchen. Mockup by Syfernetics.
    </div>
  `;
}

function setupSaleCarousel() {
  const saleText = document.getElementById("sale-text");
  if (!saleText) return;

  const sales = [
    "Free shipping on orders over $75!",
    "Pepper Jelly Specials",
    "New Bacon Jams Available",
    "Gift baskets available for every occasion"
  ];

  let index = 0;

  const showSale = () => {
    saleText.textContent = sales[index];
  };

  document.querySelectorAll(".sale-arrow").forEach((btn) => {
    btn.addEventListener("click", () => {
      index = (index + 1) % sales.length;
      showSale();
    });
  });

  setInterval(() => {
    index = (index + 1) % sales.length;
    showSale();
  }, 4000);

  showSale();
}

function categoryCard(category) {
  const art = category.image
    ? `<img src="${category.image}" alt="${safeText(category.title)}" loading="lazy" />`
    : iconFor(category.type);

  const artClass = category.image ? "category-art has-image" : "category-art";

  return `
    <article class="category-card ${category.type}">
      <a class="${artClass}" href="${category.page}">${art}</a>
      <h3>${category.title}</h3>
      <p>${category.description}</p>
      <a class="btn small" href="${category.page}">Shop Now</a>
    </article>
  `;
}

function productCard(product) {
  const cat = getCategory(product.category);
  const badge = product.featured ? `<span class="badge">Featured</span>` : "";

  return `
    <article class="product-card" data-category="${safeText(product.category || "")}">
      ${badge}
      <a href="${productUrl(product)}" class="product-art ${product.type}" data-category="${safeText(product.category || "")}">
        ${productImage(product)}
      </a>
      <div class="product-body">
        <p class="category-label">${cat ? cat.title : "Product"}</p>
        <h3><a href="${productUrl(product)}">${product.title}</a></h3>
        <p class="product-size">${product.size || ""}</p>
        <p class="product-price">${money(product.price)}</p>
        <button class="btn small add-cart" data-slug="${product.slug}">Add to Cart</button>
      </div>
    </article>
  `;
}

function renderHome() {
  const categoryGrid = document.getElementById("category-grid");
  const featuredGrid = document.getElementById("featured-products");

  if (categoryGrid) {
    categoryGrid.innerHTML = window.KB_CATEGORIES.map(categoryCard).join("");
  }

  if (featuredGrid) {
    featuredGrid.innerHTML = window.KB_PRODUCTS
      .filter((product) => product.featured)
      .slice(0, 8)
      .map(productCard)
      .join("");
  }
}

function renderSideCategories() {
  const side = document.getElementById("side-categories");
  if (!side) return;

  side.innerHTML = window.KB_CATEGORIES
    .map((cat) => `<a href="${cat.page}">${cat.title}</a>`)
    .join("");
}

function getActiveFilters() {
  return Array.from(document.querySelectorAll("[data-filter]:checked")).map((input) => input.dataset.filter);
}

function sortProducts(products) {
  const sort = document.getElementById("sort-products")?.value || "featured";
  const list = [...products];

  if (sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "price-low") list.sort((a, b) => priceValue(a) - priceValue(b));
  if (sort === "price-high") list.sort((a, b) => priceValue(b) - priceValue(a));
  if (sort === "featured") list.sort((a, b) => Number(b.featured) - Number(a.featured));

  return list;
}

function applyFilters(products) {
  const filters = getActiveFilters();
  if (!filters.length) return products;

  return products.filter((product) => filters.every((filter) => product.tags.includes(filter)));
}

function renderProducts(targetId, products) {
  const target = document.getElementById(targetId);
  const count = document.getElementById("product-count");
  if (!target) return;

  const filtered = sortProducts(applyFilters(products));
  target.innerHTML = filtered.map(productCard).join("");

  if (count) count.textContent = filtered.length;
}

function setupProductControls(targetId, baseProducts) {
  document.querySelectorAll("[data-filter]").forEach((input) => {
    input.addEventListener("change", () => renderProducts(targetId, baseProducts));
  });

  document.getElementById("sort-products")?.addEventListener("change", () => {
    renderProducts(targetId, baseProducts);
  });

  document.getElementById("clear-filters")?.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((input) => input.checked = false);
    renderProducts(targetId, baseProducts);
  });
}

function renderShop() {
  renderSideCategories();
  renderProducts("all-products", window.KB_PRODUCTS);
  setupProductControls("all-products", window.KB_PRODUCTS);
}

function renderCategoryPage() {
  const slug = document.body.dataset.category;
  const category = getCategory(slug);
  const hero = document.getElementById("category-hero");
  const products = window.KB_PRODUCTS.filter((product) => product.category === slug);

  if (hero && category) {
    hero.innerHTML = `
      <div>
        <p class="eyebrow">Home / ${category.title}</p>
        <h1>${category.title}</h1>
        <p>${category.description}</p>
      </div>
    `;
    hero.classList.add(category.type);
  }

  renderProducts("category-products", products);
  setupProductControls("category-products", products);
}

function getProductFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug") || "frog-jam";
  return window.KB_PRODUCTS.find((product) => product.slug === slug) || window.KB_PRODUCTS[0];
}

function renderProductDetail() {
  const product = getProductFromUrl();
  const detail = document.getElementById("product-detail");
  const related = document.getElementById("related-products");
  const category = getCategory(product.category);

  if (detail) {
    const productImages = getProductImages(product);
    const thumbs = productImages.length
      ? productImages.map((img, index) => `
          <button class="thumb-btn" data-img="${safeText(img)}">
            <img src="${safeText(img)}" alt="${safeText(product.title)} image ${index + 1}" onerror="this.remove()" />
          </button>
        `).join("")
      : `<button>${iconFor(product.type)}</button>`;

    detail.innerHTML = `
      <div class="product-gallery">
        <div id="main-product-image" class="main-product-art ${product.type}">
          ${productImage(product, "large")}
        </div>
        <div class="thumb-row">
          ${thumbs}
        </div>
      </div>

      <div class="product-info">
        <p class="eyebrow">${category ? category.title : "Product"}</p>
        <h1>${product.title}</h1>
        <div class="stars">★★★★★ <span>Sample Product</span></div>
        <p class="price">${money(product.price)}</p>
        <p class="size-label">${product.size || ""}</p>
        <p>${product.description}</p>

        <div class="product-points">
          <span>🌿 Simple Ingredients</span>
          <span>❤️ Homemade Goodness</span>
          <span>🥣 Small Batch Made</span>
        </div>

        <div class="qty-row">
          <label>Quantity</label>
          <button id="minus">−</button>
          <input id="qty" value="1" min="1" type="number">
          <button id="plus">+</button>
        </div>

        <div class="buy-row">
          <button class="btn primary add-cart" data-slug="${product.slug}">Add to Cart</button>
          <button class="btn dark add-cart" data-slug="${product.slug}">Buy It Now</button>
        </div>

        <details open>
          <summary>Ingredients</summary>
          <p>${product.ingredients || "Ingredients coming soon."}</p>
        </details>

        <details>
          <summary>Shipping & Returns</summary>
          <p>Shipping policy placeholder. Shopify checkout and shipping settings will control the real order flow.</p>
        </details>
      </div>
    `;

    document.querySelectorAll(".thumb-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const img = button.dataset.img;
        const main = document.getElementById("main-product-image");
        main.innerHTML = `
          <span class="fallback-icon">${iconFor(product.type)}</span>
          <img src="${img}" alt="${safeText(product.title)}" onerror="this.remove()" />
        `;
      });
    });

    document.getElementById("minus")?.addEventListener("click", () => {
      const qty = document.getElementById("qty");
      qty.value = Math.max(1, Number(qty.value) - 1);
    });

    document.getElementById("plus")?.addEventListener("click", () => {
      const qty = document.getElementById("qty");
      qty.value = Number(qty.value) + 1;
    });
  }

  if (related) {
    related.innerHTML = window.KB_PRODUCTS
      .filter((item) => item.category === product.category && item.slug !== product.slug)
      .slice(0, 4)
      .map(productCard)
      .join("");
  }
}

function setupSearch() {
  const toggle = document.getElementById("search-toggle");
  const panel = document.getElementById("search-panel");
  const input = document.getElementById("site-search");
  const results = document.getElementById("search-results");

  toggle?.addEventListener("click", () => {
    panel.classList.toggle("open");
    input?.focus();
  });

  input?.addEventListener("input", () => {
    const value = input.value.toLowerCase().trim();

    if (!value) {
      results.innerHTML = "";
      return;
    }

    const matches = window.KB_PRODUCTS
      .filter((product) => product.title.toLowerCase().includes(value))
      .slice(0, 6);

    results.innerHTML = matches.length
      ? matches.map((product) => `<a href="${productUrl(product)}">${iconFor(product.type)} ${product.title} - ${money(product.price)}</a>`).join("")
      : `<p>No products found.</p>`;
  });
}

function getCart() {
  return JSON.parse(localStorage.getItem("kb_cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("kb_cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = document.getElementById("cart-count");
  if (!count) return;

  const total = getCart().reduce((sum, item) => sum + item.qty, 0);
  count.textContent = total;
}

function setupCart() {
  document.body.addEventListener("click", (event) => {
    const button = event.target.closest(".add-cart");
    if (!button) return;

    const slug = button.dataset.slug;
    const qtyInput = document.getElementById("qty");
    const qty = qtyInput ? Number(qtyInput.value) : 1;
    const cart = getCart();
    const existing = cart.find((item) => item.slug === slug);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ slug, qty });
    }

    saveCart(cart);

    const original = button.textContent;
    button.textContent = "Added!";
    setTimeout(() => {
      button.textContent = original;
    }, 1200);
  });
}

function setupContactForm() {
  const form = document.querySelector(".contact-form");

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Mockup only: contact form is not connected yet.");
  });
}

function init() {
  renderHeader();
  renderFooter();

  const page = document.body.dataset.page;

  if (page === "home") renderHome();
  if (page === "shop") renderShop();
  if (page === "category") renderCategoryPage();
  if (page === "product") renderProductDetail();

  setupCart();
  setupContactForm();
}

document.addEventListener("DOMContentLoaded", init);







