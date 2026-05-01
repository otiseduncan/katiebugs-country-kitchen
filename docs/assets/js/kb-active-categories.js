(function () {
  const CATEGORY_META = {
    "jams-jellies": {
      slug: "jams-jellies",
      title: "Jams & Jellies",
      description: "Small-batch jams, jellies, pepper jellies, and savory bacon jams.",
      page: "jams-jellies.html",
      type: "jam"
    },
    "fruit-butters": {
      slug: "fruit-butters",
      title: "Fruit Butters",
      description: "Country-style fruit butters for biscuits, toast, breakfast boards, and gift baskets.",
      page: "fruit-butters.html",
      type: "jam"
    },
    "pickles": {
      slug: "pickles",
      title: "Pickles",
      description: "Crunchy pickled favorites from Katie Bug's Country Kitchen.",
      page: "pickles.html",
      type: "pickle"
    },
    "quail-eggs": {
      slug: "quail-eggs",
      title: "Quail Eggs",
      description: "Best-selling pickled quail egg specialties with mild, spicy, and jalapeno flavors.",
      page: "quail-eggs.html",
      type: "pickle"
    },
    "relish": {
      slug: "relish",
      title: "Relish",
      description: "Sweet and savory relish products.",
      page: "relish.html",
      type: "pickle"
    },
    "sauces": {
      slug: "sauces",
      title: "Sauces",
      description: "BBQ sauces, pepper sauces, glazes, steak sauce, cocktail sauce, and dipping sauces.",
      page: "sauces.html",
      type: "sauce"
    },
    "salad-dressings": {
      slug: "salad-dressings",
      title: "Salad Dressings",
      description: "Country kitchen salad dressings.",
      page: "salad-dressings.html",
      type: "sauce"
    },
    "fruit": {
      slug: "fruit",
      title: "Fruit",
      description: "Fruit-based country kitchen products.",
      page: "fruit.html",
      type: "product"
    },
    "garlic": {
      slug: "garlic",
      title: "Garlic",
      description: "Garlic products and pantry favorites.",
      page: "garlic.html",
      type: "product"
    },
    "ketchup": {
      slug: "ketchup",
      title: "Ketchup",
      description: "Homestyle ketchup products.",
      page: "ketchup.html",
      type: "product"
    },
    "misc": {
      slug: "misc",
      title: "Miscellaneous",
      description: "Specialty pantry products.",
      page: "misc.html",
      type: "product"
    },
    "nuts": {
      slug: "nuts",
      title: "Nuts",
      description: "Nut products and snack favorites.",
      page: "nuts.html",
      type: "product"
    },
    "olives": {
      slug: "olives",
      title: "Olives",
      description: "Olive products and savory favorites.",
      page: "olives.html",
      type: "product"
    },
    "pasta-sauce": {
      slug: "pasta-sauce",
      title: "Pasta Sauce",
      description: "Country kitchen pasta sauces.",
      page: "pasta-sauce.html",
      type: "sauce"
    },
    "queso": {
      slug: "queso",
      title: "Queso",
      description: "Queso and cheese-style pantry products.",
      page: "queso.html",
      type: "product"
    },
    "salsa": {
      slug: "salsa",
      title: "Salsa",
      description: "Salsa products and spicy favorites.",
      page: "salsa.html",
      type: "sauce"
    },
    "sauerkraut": {
      slug: "sauerkraut",
      title: "Sauerkraut",
      description: "Sauerkraut and fermented favorites.",
      page: "sauerkraut.html",
      type: "pickle"
    },
    "seasoning": {
      slug: "seasoning",
      title: "Seasoning",
      description: "Seasoning blends and spice favorites.",
      page: "seasoning.html",
      type: "seasoning"
    },
    "syrup": {
      slug: "syrup",
      title: "Syrup",
      description: "Country kitchen syrups.",
      page: "syrup.html",
      type: "product"
    },
    "veggies": {
      slug: "veggies",
      title: "Vegetables",
      description: "Vegetable products and pantry favorites.",
      page: "veggies.html",
      type: "product"
    }
  };

  const CATEGORY_ORDER = [
    "jams-jellies",
    "fruit-butters",
    "pickles",
    "quail-eggs",
    "relish",
    "sauces",
    "salad-dressings",
    "fruit",
    "garlic",
    "ketchup",
    "misc",
    "nuts",
    "olives",
    "pasta-sauce",
    "queso",
    "salsa",
    "sauerkraut",
    "seasoning",
    "syrup",
    "veggies"
  ];

  const BAD_TEXT = /(ingredients|tngredients|lngredients|nutrition|nutriti|qutrition|distributed|distrim|refrigerate|calories|sodium|serving|cholest|total carb|added sugars|barcode|facts)/i;
  const BAD_IMAGE = /(ingredients|nutrition|barcode|back|side|info|facts|label-info|02-|03-)/i;

  function getFirstImage(product) {
    if (!product || !product.images) return "";
    if (Array.isArray(product.images) && product.images.length) return product.images[0] || "";
    if (typeof product.images === "string") return product.images;
    return "";
  }

  function isCleanProduct(product) {
    if (!product || !product.slug || !product.title || !product.category) return false;

    const combinedText = [
      product.slug,
      product.title,
      product.category,
      product.subcategory,
      product.description
    ].join(" ");

    if (BAD_TEXT.test(combinedText)) return false;

    const image = getFirstImage(product);
    if (!image) return false;
    if (BAD_IMAGE.test(image)) return false;

    return true;
  }

  function normalizeProductsAndCategories() {
    if (!Array.isArray(window.KB_PRODUCTS)) {
      window.KB_PRODUCTS = [];
    }

    const firstImageByCategory = {};

    window.KB_PRODUCTS.forEach((product) => {
      if (!product || !product.slug) return;

      // Only quail eggs should be featured.
      product.featured = product.category === "quail-eggs";

      if (!isCleanProduct(product)) return;
      if (!CATEGORY_META[product.category]) return;

      if (!firstImageByCategory[product.category]) {
        firstImageByCategory[product.category] = getFirstImage(product);
      }
    });

    const activeCategories = CATEGORY_ORDER
      .filter((slug) => firstImageByCategory[slug])
      .map((slug) => ({
        ...CATEGORY_META[slug],
        image: firstImageByCategory[slug]
      }));

    window.KB_CATEGORIES = activeCategories;
    window.KB_HOME_CATEGORIES = activeCategories;
  }

  normalizeProductsAndCategories();
})();
