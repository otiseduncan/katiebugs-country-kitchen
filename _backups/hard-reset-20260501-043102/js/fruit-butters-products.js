(function () {
  window.KB_CATEGORIES = window.KB_CATEGORIES || [];
  window.KB_PRODUCTS = window.KB_PRODUCTS || [];

  const butterCategory = {
    slug: "fruit-butters",
    title: "Fruit Butters",
    description: "Smooth country-style fruit butters made for biscuits, toast, breakfast boards, and gift baskets.",
    page: "fruit-butters.html",
    type: "jam"
  };

  if (!window.KB_CATEGORIES.some((category) => category.slug === butterCategory.slug)) {
    window.KB_CATEGORIES.push(butterCategory);
  }

  const butterProducts = [
    {
      slug: "pecan-apple-butter",
      title: "Pecan Apple Butter",
      category: "fruit-butters",
      subcategory: "Apple Butters",
      price: null,
      size: "19 oz (538g)",
      type: "jam",
      tags: ["Fruit Butter", "Apple", "Pecan", "Contains Pecans", "Giftable"],
      featured: true,
      images: ["assets/img/products/fruit-butters/pecan-apple-butter/01-front.jpg"],
      ingredients: "Apples, sugar, pecans, cider vinegar, cinnamon, spices.",
      description: "A rich apple butter with pecans, cider vinegar, cinnamon, and warm country-style spices."
    },
    {
      slug: "monkey-butter",
      title: "Monkey Butter",
      category: "fruit-butters",
      subcategory: "Specialty Fruit Butters",
      price: null,
      size: "19 oz (538g)",
      type: "jam",
      tags: ["Fruit Butter", "Banana", "Pineapple", "Mango", "Tropical", "Giftable"],
      featured: true,
      images: ["assets/img/products/fruit-butters/monkey-butter/01-front.jpg"],
      ingredients: "Banana, pineapple, sugar, mango.",
      description: "A tropical fruit butter made with banana, pineapple, mango, and sugar."
    },
    {
      slug: "peach-butter",
      title: "Peach Butter",
      category: "fruit-butters",
      subcategory: "Peach Butters",
      price: null,
      size: "19 oz (538g)",
      type: "jam",
      tags: ["Fruit Butter", "Peach", "Small Batch", "Giftable"],
      featured: true,
      images: ["assets/img/products/fruit-butters/peach-butter/01-front.jpg"],
      ingredients: "Peaches, sugar, citric acid, spices.",
      description: "A smooth peach butter with sweet fruit flavor and warm spices."
    },
    {
      slug: "apple-butter",
      title: "Apple Butter",
      category: "fruit-butters",
      subcategory: "Apple Butters",
      price: null,
      size: "19 oz (538g)",
      type: "jam",
      tags: ["Fruit Butter", "Apple", "Classic", "Small Batch"],
      featured: true,
      images: ["assets/img/products/fruit-butters/apple-butter/01-front.jpg"],
      ingredients: "Apples, sugar, cider vinegar, cinnamon, spices.",
      description: "A classic country-style apple butter made with apples, sugar, cider vinegar, cinnamon, and spices."
    }
  ];

  const existingSlugs = new Set(window.KB_PRODUCTS.map((product) => product.slug));

  butterProducts.forEach((product) => {
    if (!existingSlugs.has(product.slug)) {
      window.KB_PRODUCTS.push(product);
    }
  });
})();
