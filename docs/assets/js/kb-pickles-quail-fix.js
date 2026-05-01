(function () {
  const fixes = {
    "hoot-n-holler-spicy-pickles": {
      category: "pickles",
      image: "assets/img/products/pickles/hoot-n-holler-spicy-pickles/01-front.jpg"
    },
    "bread-butter-pickles": {
      category: "pickles",
      image: "assets/img/products/pickles/bread-butter-pickles/01-front.jpg"
    },
    "mild-pickled-quail-eggs": {
      category: "quail-eggs",
      image: "assets/img/products/quail-eggs/mild-pickled-quail-eggs/01-front.jpg"
    },
    "spicy-pickled-quail-eggs": {
      category: "quail-eggs",
      image: "assets/img/products/quail-eggs/spicy-pickled-quail-eggs/01-front.jpg"
    },
    "pickled-jalapeno-quail-eggs": {
      category: "quail-eggs",
      image: "assets/img/products/quail-eggs/pickled-jalapeno-quail-eggs/01-front.jpg"
    },
    "jalapeno-quail-eggs": {
      category: "quail-eggs",
      image: "assets/img/products/quail-eggs/jalapeno-quail-eggs/01-front.jpg"
    }
  };

  window.KB_PRODUCTS = window.KB_PRODUCTS || [];

  window.KB_PRODUCTS.forEach((product) => {
    const fix = fixes[product.slug];
    if (!fix) return;

    product.category = fix.category;
    product.type = "pickle";
    product.images = [fix.image];
  });
})();
