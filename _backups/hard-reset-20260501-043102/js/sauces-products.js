(function () {
  window.KB_PRODUCTS = window.KB_PRODUCTS || [];

  const sauceProducts = [
    {
      slug: "sweet-chili-sauce",
      title: "Sweet Chili Sauce",
      category: "dressings-sauces",
      subcategory: "Sauces",
      price: null,
      size: "16 oz (453g)",
      type: "sauce",
      tags: ["Sauce", "Sweet Chili", "Sweet Heat", "Small Batch"],
      featured: true,
      images: ["assets/img/products/dressings-sauces/sweet-chili-sauce/01-front.jpg"],
      ingredients: "Ingredients coming soon.",
      description: "A sweet chili sauce with a balanced country-kitchen kick. Great for dipping, glazing, chicken, shrimp, appetizers, and sandwiches."
    },
    {
      slug: "premium-pepper-sauce",
      title: "Premium Pepper Sauce",
      category: "dressings-sauces",
      subcategory: "Pepper Sauces",
      price: null,
      size: "5 fl oz (148mL)",
      type: "sauce",
      tags: ["Sauce", "Pepper Sauce", "Hot Sauce", "Small Batch"],
      featured: true,
      images: ["assets/img/products/dressings-sauces/premium-pepper-sauce/01-front.jpg"],
      ingredients: "Ingredients coming soon.",
      description: "A premium pepper sauce for adding heat and flavor to everyday meals."
    },
    {
      slug: "sizzling-steak-sauce",
      title: "Sizzling Steak Sauce",
      category: "dressings-sauces",
      subcategory: "Steak Sauces",
      price: null,
      size: "10 oz (283g)",
      type: "sauce",
      tags: ["Sauce", "Steak Sauce", "Savory", "Small Batch"],
      featured: true,
      images: ["assets/img/products/dressings-sauces/sizzling-steak-sauce/01-front.jpg"],
      ingredients: "Ingredients coming soon.",
      description: "A bold steak sauce made for grilled meats, burgers, and hearty country meals."
    },
    {
      slug: "cocktail-sauce",
      title: "Cocktail Sauce",
      category: "dressings-sauces",
      subcategory: "Sauces",
      price: null,
      size: "14 oz (397g)",
      type: "sauce",
      tags: ["Sauce", "Cocktail Sauce", "Seafood", "Small Batch"],
      featured: true,
      images: ["assets/img/products/dressings-sauces/cocktail-sauce/01-front.jpg"],
      ingredients: "Ingredients coming soon.",
      description: "A classic cocktail sauce for shrimp, seafood platters, appetizers, and party trays."
    },
    {
      slug: "carolina-bbq-sauce",
      title: "Carolina BBQ Sauce",
      category: "dressings-sauces",
      subcategory: "BBQ Sauces",
      price: null,
      size: "19 oz (538g)",
      type: "sauce",
      tags: ["Sauce", "BBQ Sauce", "Carolina", "Small Batch"],
      featured: true,
      images: ["assets/img/products/dressings-sauces/carolina-bbq-sauce/01-front.jpg"],
      ingredients: "Ingredients coming soon.",
      description: "A Carolina-style BBQ sauce with tangy country flavor for pork, chicken, ribs, and sandwiches."
    },
    {
      slug: "peach-bourbon-bbq-sauce",
      title: "Peach Bourbon BBQ Sauce",
      category: "dressings-sauces",
      subcategory: "BBQ Sauces",
      price: null,
      size: "19 oz (538g)",
      type: "sauce",
      tags: ["Sauce", "BBQ Sauce", "Peach", "Bourbon", "Giftable"],
      featured: true,
      images: ["assets/img/products/dressings-sauces/peach-bourbon-bbq-sauce/01-front.jpg"],
      ingredients: "Ingredients coming soon.",
      description: "A sweet and smoky peach bourbon BBQ sauce for grilling, glazing, and gift baskets."
    },
    {
      slug: "honey-habanero-bbq-sauce",
      title: "Honey Habanero BBQ Sauce",
      category: "dressings-sauces",
      subcategory: "BBQ Sauces",
      price: null,
      size: "16 oz (454g)",
      type: "sauce",
      tags: ["Sauce", "BBQ Sauce", "Honey", "Habanero", "Hot"],
      featured: true,
      images: ["assets/img/products/dressings-sauces/honey-habanero-bbq-sauce/01-front.jpg"],
      ingredients: "Ingredients coming soon.",
      description: "A honey habanero BBQ sauce with sweet heat and bold flavor."
    },
    {
      slug: "salted-vodka-rib-glaze",
      title: "Salted Vodka Rib Glaze",
      category: "dressings-sauces",
      subcategory: "Glazes",
      price: null,
      size: "16 oz (454g)",
      type: "sauce",
      tags: ["Sauce", "Rib Glaze", "Glaze", "Small Batch"],
      featured: true,
      images: ["assets/img/products/dressings-sauces/salted-vodka-rib-glaze/01-front.jpg"],
      ingredients: "Ingredients coming soon.",
      description: "A rich rib glaze built for grilling, smoking, and finishing ribs with a glossy country-kitchen flavor."
    },
    {
      slug: "bacon-bourbon-bbq-sauce",
      title: "Bacon Bourbon BBQ Sauce",
      category: "dressings-sauces",
      subcategory: "BBQ Sauces",
      price: null,
      size: "16 oz (454g)",
      type: "sauce",
      tags: ["Sauce", "BBQ Sauce", "Bacon", "Bourbon", "Contains Bacon"],
      featured: true,
      images: ["assets/img/products/dressings-sauces/bacon-bourbon-bbq-sauce/01-front.jpg"],
      ingredients: "Ingredients coming soon.",
      description: "A smoky bacon bourbon BBQ sauce for ribs, burgers, chicken, pork, and backyard cookouts."
    },
    {
      slug: "awesome-sauce",
      title: "Awesome Sauce",
      category: "dressings-sauces",
      subcategory: "Sauces",
      price: null,
      size: "12 oz (340g)",
      type: "sauce",
      tags: ["Sauce", "Awesome Sauce", "Dipping Sauce", "Small Batch"],
      featured: true,
      images: ["assets/img/products/dressings-sauces/awesome-sauce/01-front.jpg"],
      ingredients: "Ingredients coming soon.",
      description: "A versatile sauce that is great on almost everything: sandwiches, burgers, fries, chicken, and more."
    }
  ];

  const existingSlugs = new Set(window.KB_PRODUCTS.map((product) => product.slug));

  sauceProducts.forEach((product) => {
    if (!existingSlugs.has(product.slug)) {
      window.KB_PRODUCTS.push(product);
    }
  });
})();
