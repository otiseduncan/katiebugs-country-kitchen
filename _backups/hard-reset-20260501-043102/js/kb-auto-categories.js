(function () {
  window.KB_CATEGORIES = window.KB_CATEGORIES || [];

  const categories = [
    {
        "slug":  "butter",
        "title":  "Butter",
        "description":  "Country-style fruit butters and spreadable favorites.",
        "page":  "butter.html",
        "type":  "product"
    },
    {
        "slug":  "fruit",
        "title":  "Fruit",
        "description":  "Fruit-based country kitchen products.",
        "page":  "fruit.html",
        "type":  "product"
    },
    {
        "slug":  "garlic",
        "title":  "Garlic",
        "description":  "Garlic products and pantry favorites.",
        "page":  "garlic.html",
        "type":  "product"
    },
    {
        "slug":  "jams",
        "title":  "Jams \u0026 Jellies",
        "description":  "Small-batch jams, jellies, and sweet spreads.",
        "page":  "jams.html",
        "type":  "product"
    },
    {
        "slug":  "ketchup",
        "title":  "Ketchup",
        "description":  "Homestyle ketchup products.",
        "page":  "ketchup.html",
        "type":  "product"
    },
    {
        "slug":  "misc",
        "title":  "Miscellaneous",
        "description":  "Specialty pantry products.",
        "page":  "misc.html",
        "type":  "product"
    },
    {
        "slug":  "nuts",
        "title":  "Nuts",
        "description":  "Nut products and snack favorites.",
        "page":  "nuts.html",
        "type":  "product"
    },
    {
        "slug":  "olives",
        "title":  "Olives",
        "description":  "Olive products and savory favorites.",
        "page":  "olives.html",
        "type":  "product"
    },
    {
        "slug":  "pasta-sauce",
        "title":  "Pasta Sauce",
        "description":  "Country kitchen pasta sauces.",
        "page":  "pasta-sauce.html",
        "type":  "product"
    },
    {
        "slug":  "pickles",
        "title":  "Pickles",
        "description":  "Crunchy pickled favorites.",
        "page":  "pickles.html",
        "type":  "product"
    },
    {
        "slug":  "quail-eggs",
        "title":  "Quail Eggs",
        "description":  "Pickled quail egg specialties.",
        "page":  "quail-eggs.html",
        "type":  "product"
    },
    {
        "slug":  "queso",
        "title":  "Queso",
        "description":  "Queso and cheese-style pantry products.",
        "page":  "queso.html",
        "type":  "product"
    },
    {
        "slug":  "relish",
        "title":  "Relish",
        "description":  "Sweet and savory relish products.",
        "page":  "relish.html",
        "type":  "product"
    },
    {
        "slug":  "salad-dressings",
        "title":  "Salad Dressings",
        "description":  "Country kitchen salad dressings.",
        "page":  "salad-dressings.html",
        "type":  "product"
    },
    {
        "slug":  "salsa",
        "title":  "Salsa",
        "description":  "Salsa products and spicy favorites.",
        "page":  "salsa.html",
        "type":  "product"
    },
    {
        "slug":  "sauces",
        "title":  "Sauces",
        "description":  "BBQ sauces, pepper sauces, glazes, and dipping sauces.",
        "page":  "sauces.html",
        "type":  "product"
    },
    {
        "slug":  "sauerkraut",
        "title":  "Sauerkraut",
        "description":  "Sauerkraut and fermented favorites.",
        "page":  "sauerkraut.html",
        "type":  "product"
    },
    {
        "slug":  "seasoning",
        "title":  "Seasoning",
        "description":  "Seasoning blends and spice favorites.",
        "page":  "seasoning.html",
        "type":  "product"
    },
    {
        "slug":  "syrup",
        "title":  "Syrup",
        "description":  "Country kitchen syrups.",
        "page":  "syrup.html",
        "type":  "product"
    },
    {
        "slug":  "veggies",
        "title":  "Vegetables",
        "description":  "Vegetable products and pantry favorites.",
        "page":  "veggies.html",
        "type":  "product"
    }
];
  const existing = new Set(window.KB_CATEGORIES.map(category => category.slug));

  categories.forEach(category => {
    if (!existing.has(category.slug)) {
      window.KB_CATEGORIES.push(category);
    }
  });
})();
