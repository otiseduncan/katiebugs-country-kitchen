(function () {
  const cleanLinks = [
    ["Home", "index.html"],
    ["Shop All", "shop.html"],
    ["Jams & Jellies", "jams-jellies.html"],
    ["Fruit Butters", "fruit-butters.html"],
    ["Pickles", "pickles.html"],
    ["Quail Eggs", "quail-eggs.html"],
    ["Relish", "relish.html"],
    ["Sauces", "sauces.html"],
    ["Salad Dressings", "salad-dressings.html"],
    ["Baking Mixes", "baking-mixes.html"],
    ["Gift Sets", "gift-sets.html"],
    ["About Us", "about.html"],
    ["Recipes", "recipes.html"],
    ["Our Store", "our-store.html"],
    ["Contact", "contact.html"]
  ];

  const allowedProductTitles = [
    "FROG Jam",
    "Green Pepper Jelly",
    "Red Pepper Jelly",
    "Jalapeno Bacon Jam",
    "Bacon Jam",
    "Maple Bacon Jam",
    "Pecan Apple Butter",
    "Monkey Butter",
    "Peach Butter",
    "Apple Butter",
    "Hoot N' Holler Spicy Pickles",
    "Hoot N’ Holler Spicy Pickles",
    "Bread & Butter Pickles",
    "Mild Pickled Quail Eggs",
    "Spicy Pickled Quail Eggs",
    "Pickled Jalapeno Quail Eggs",
    "Sweet Chili Sauce",
    "Premium Pepper Sauce",
    "Sizzling Steak Sauce",
    "Cocktail Sauce",
    "Carolina BBQ Sauce",
    "Peach Bourbon BBQ Sauce",
    "Honey Habanero BBQ Sauce",
    "Salted Vodka Rib Glaze",
    "Bacon Bourbon BBQ Sauce",
    "Awesome Sauce",
    "Vidalia Onion Dressing",
    "Buttermilk Pancake Mix",
    "Classic Gift Basket"
  ];

  const badTextPattern = /(ingredients|tngredients|lngredients|nutrition|nutriti|qutrition|distributed by|distrim|refrigerate after opening|r<rigerate|calories|sodium|serving|cholest|total carb|added sugars)/i;

  function cleanHeader() {
    const header = document.querySelector("#kb-header") || document.querySelector("header");
    if (!header) return;

    let nav =
      header.querySelector("nav") ||
      header.querySelector(".nav-links") ||
      header.querySelector(".main-nav") ||
      header.querySelector(".site-nav");

    if (!nav) {
      nav = document.createElement("nav");
      nav.className = "nav-links";
      header.appendChild(nav);
    }

    nav.innerHTML = cleanLinks.map(([label, href]) => `<a href="${href}">${label}</a>`).join("");
  }

  function cleanProductCards() {
    const grids = [
      ...document.querySelectorAll("#category-products"),
      ...document.querySelectorAll("#shop-products"),
      ...document.querySelectorAll(".product-grid"),
      ...document.querySelectorAll(".products-grid")
    ];

    const seen = new Set();
    let kept = 0;

    grids.forEach((grid) => {
      [...grid.children].forEach((card) => {
        const text = (card.textContent || "").replace(/\s+/g, " ").trim();

        const hasCartLanguage = /price coming soon|add to cart/i.test(text);
        const isBad = badTextPattern.test(text);
        const matchedTitle = allowedProductTitles.find((title) =>
          text.toLowerCase().includes(title.toLowerCase())
        );

        if (hasCartLanguage && (isBad || !matchedTitle)) {
          card.remove();
          return;
        }

        if (matchedTitle) {
          const key = matchedTitle.toLowerCase();
          if (seen.has(key)) {
            card.remove();
            return;
          }

          seen.add(key);
          kept++;
        }
      });
    });

    const count = document.querySelector("#product-count");
    if (count && kept > 0) {
      count.textContent = kept.toString();
    }

    document.querySelectorAll("a, h2, h3, h4, p, span, strong").forEach((el) => {
      if (!el.textContent) return;
      el.textContent = el.textContent.replace("Hoot N’ Holler", "Hoot N' Holler");
    });
  }

  function runCleanup() {
    cleanHeader();
    cleanProductCards();
  }

  document.addEventListener("DOMContentLoaded", function () {
    runCleanup();
    setTimeout(runCleanup, 100);
    setTimeout(runCleanup, 500);
    setTimeout(runCleanup, 1000);
  });
})();
