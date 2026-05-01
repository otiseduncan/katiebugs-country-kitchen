(function () {
  window.KB_PRODUCTS = window.KB_PRODUCTS || [];

  const importedProducts = [
    {
        "slug":  "pecan-apple-butter",
        "title":  "Pecan Apple Butter",
        "category":  "butter",
        "subcategory":  "Butter",
        "price":  null,
        "size":  "19 oz (538g)",
        "type":  "product",
        "tags":  [
                     "butter"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/butter/pecan-apple-butter/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Pecan Apple Butter from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\butter\\20240521_130607.jpg"
    },
    {
        "slug":  "tngredients-apples-sugar-pecans-cider-vinegar-cinnamon-spices-r-rigerate-amer-opning",
        "title":  "tngredients. Apples, Sugar Pecans, Cider Vinegar. Cinnamon. Spices. R\u003crigerate Amer Opning",
        "category":  "butter",
        "subcategory":  "Butter",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "butter"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/butter/tngredients-apples-sugar-pecans-cider-vinegar-cinnamon-spices-r-rigerate-amer-opning/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "tngredients. Apples, Sugar Pecans, Cider Vinegar. Cinnamon. Spices. R\u003crigerate Amer Opning from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\butter\\20240521_130622.jpg"
    },
    {
        "slug":  "monkey-butter",
        "title":  "Monkey Butter",
        "category":  "butter",
        "subcategory":  "Butter",
        "price":  null,
        "size":  "19 oz (538g)",
        "type":  "product",
        "tags":  [
                     "butter"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/butter/monkey-butter/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Monkey Butter from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\butter\\20240521_130713.jpg"
    },
    {
        "slug":  "peach-butter",
        "title":  "Peach Butter",
        "category":  "butter",
        "subcategory":  "Butter",
        "price":  null,
        "size":  "19 oz (538g)",
        "type":  "product",
        "tags":  [
                     "butter"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/butter/peach-butter/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Peach Butter from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\butter\\20240521_130817.jpg"
    },
    {
        "slug":  "apple-butter",
        "title":  "Apple Butter",
        "category":  "butter",
        "subcategory":  "Butter",
        "price":  null,
        "size":  "19 oz (538g)",
        "type":  "product",
        "tags":  [
                     "butter"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/butter/apple-butter/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Apple Butter from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\butter\\20240619_144543.jpg"
    },
    {
        "slug":  "ling-redients-apples-sugar-cider-vinegar-cinnamon-spices-distrim",
        "title":  "ling redients Apples, Sugar, Cider Vinegar, Cinnamon, Spices Distrim",
        "category":  "butter",
        "subcategory":  "Butter",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "butter"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/butter/ling-redients-apples-sugar-cider-vinegar-cinnamon-spices-distrim/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "ling redients Apples, Sugar, Cider Vinegar, Cinnamon, Spices Distrim from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\butter\\20240619_144559.jpg"
    },
    {
        "slug":  "ref16hhs-o-thi-cid-ode",
        "title":  "ref16hhS o/thiéåcid Ode",
        "category":  "fruit",
        "subcategory":  "Fruit",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "fruit"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/fruit/ref16hhs-o-thi-cid-ode/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "ref16hhS o/thiéåcid Ode from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\fruit\\20240521_115140.jpg"
    },
    {
        "slug":  "eu-ition-vdc-sat-aaat-e-a-ili",
        "title":  "Eu±ition Vdc •Sat aaatßeß a\u0027 Ili, ,",
        "category":  "fruit",
        "subcategory":  "Fruit",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "fruit"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/fruit/eu-ition-vdc-sat-aaat-e-a-ili/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Eu±ition Vdc •Sat aaatßeß a\u0027 Ili, , from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\fruit\\20240521_115218.jpg"
    },
    {
        "slug":  "pav-aea-c-aura-e-aea-a",
        "title":  "pav aea c aura e aea» a",
        "category":  "fruit",
        "subcategory":  "Fruit",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "fruit"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/fruit/pav-aea-c-aura-e-aea-a/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "pav aea c aura e aea» a from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\fruit\\20240814_115422.jpg"
    },
    {
        "slug":  "nutriti-rec",
        "title":  "Nutriti@rec",
        "category":  "fruit",
        "subcategory":  "Fruit",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "fruit"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/fruit/nutriti-rec/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Nutriti@rec from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\fruit\\20240814_115553.jpg"
    },
    {
        "slug":  "ear-ega-g-eno",
        "title":  "ear ega..g eno",
        "category":  "garlic",
        "subcategory":  "Garlic",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "garlic"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/garlic/ear-ega-g-eno/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "ear ega..g eno from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\garlic\\20240521_122603.jpg"
    },
    {
        "slug":  "78-a-ugs-o-ivo",
        "title":  "78. a ug\u0027s o Ivo",
        "category":  "garlic",
        "subcategory":  "Garlic",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "garlic"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/garlic/78-a-ugs-o-ivo/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "78. a ug\u0027s o Ivo from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\garlic\\20240521_122913.jpg"
    },
    {
        "slug":  "j-zra-g-ffgerate",
        "title":  "J. —zra:.G ffgerate",
        "category":  "garlic",
        "subcategory":  "Garlic",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "garlic"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/garlic/j-zra-g-ffgerate/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "J. —zra:.G ffgerate from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\garlic\\20240521_123027.jpg"
    },
    {
        "slug":  "r-s-a-a-a-enos-ce-fre-e",
        "title":  "r S a a a enos ce fre e",
        "category":  "garlic",
        "subcategory":  "Garlic",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "garlic"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/garlic/r-s-a-a-a-enos-ce-fre-e/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "r S a a a enos ce fre e from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\garlic\\20240521_123326.jpg"
    },
    {
        "slug":  "nutritio-ngue-u-art-g-cagoii-nvj-n-z",
        "title":  "Nutritio -Ngue•u: art G Cagoii nvJ •n •z",
        "category":  "garlic",
        "subcategory":  "Garlic",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "garlic"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/garlic/nutritio-ngue-u-art-g-cagoii-nvj-n-z/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Nutritio -Ngue•u: art G Cagoii nvJ •n •z from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\garlic\\20240521_123356.jpg"
    },
    {
        "slug":  "frog-jam",
        "title":  "FROG Jam",
        "category":  "jams",
        "subcategory":  "Jams \u0026 Jellies",
        "price":  null,
        "size":  "20 oz (567g)",
        "type":  "product",
        "tags":  [
                     "jams"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/jams/frog-jam/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "FROG Jam from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\jams\\20240514_142340.jpg"
    },
    {
        "slug":  "green-pepper-jelly",
        "title":  "Green Pepper Jelly",
        "category":  "jams",
        "subcategory":  "Jams \u0026 Jellies",
        "price":  null,
        "size":  "8 oz (224g)",
        "type":  "product",
        "tags":  [
                     "jams"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/jams/green-pepper-jelly/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Green Pepper Jelly from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\jams\\20240521_125312.jpg"
    },
    {
        "slug":  "e-5-gsqo-nt-uife-9-io-anvme-tch",
        "title":  "eÄ5 gsqo nt uifeæ9 Io anvMe tch",
        "category":  "jams",
        "subcategory":  "Jams \u0026 Jellies",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "jams"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/jams/e-5-gsqo-nt-uife-9-io-anvme-tch/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "eÄ5 gsqo nt uifeæ9 Io anvMe tch from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\jams\\20240521_125334.jpg"
    },
    {
        "slug":  "nutriteo-nth-au-f-cts-mau-4-ot-u",
        "title":  "Nutriteo . nth. • au f cts mau 4 ot.u",
        "category":  "jams",
        "subcategory":  "Jams \u0026 Jellies",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "jams"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/jams/nutriteo-nth-au-f-cts-mau-4-ot-u/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Nutriteo . nth. • au f cts mau 4 ot.u from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\jams\\20240521_125402.jpg"
    },
    {
        "slug":  "red-pepper-jelly",
        "title":  "Red Pepper Jelly",
        "category":  "jams",
        "subcategory":  "Jams \u0026 Jellies",
        "price":  null,
        "size":  "8 oz (224g)",
        "type":  "product",
        "tags":  [
                     "jams"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/jams/red-pepper-jelly/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Red Pepper Jelly from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\jams\\20240521_125449.jpg"
    },
    {
        "slug":  "iljngredlenfs-sugar-watert-jalapenoe-v-negarc-pectin-red-food-colonnatefi-red-40-yellow-yelfow-acid-and-sodium-benzoate-and-citric-acid-m3-d8e",
        "title":  "il\u0027jngredlenfs\u0027 Sugar/ Watert Jalapenoe V)negarc Pectin Red Food ColonNatefi Red #40, Yellow Yelfow Acid \u0026 Sodium Benzoate) \u0026 Citric Acid M3%d8e",
        "category":  "jams",
        "subcategory":  "Jams \u0026 Jellies",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "jams"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/jams/iljngredlenfs-sugar-watert-jalapenoe-v-negarc-pectin-red-food-colonnatefi-red-40-yellow-yelfow-acid-and-sodium-benzoate-and-citric-acid-m3-d8e/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "il\u0027jngredlenfs\u0027 Sugar/ Watert Jalapenoe V)negarc Pectin Red Food ColonNatefi Red #40, Yellow Yelfow Acid \u0026 Sodium Benzoate) \u0026 Citric Acid M3%d8e from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\jams\\20240521_125510.jpg"
    },
    {
        "slug":  "t-0th-0",
        "title":  "t, 0th 0",
        "category":  "jams",
        "subcategory":  "Jams \u0026 Jellies",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "jams"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/jams/t-0th-0/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "t, 0th 0 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\jams\\20240521_125543.jpg"
    },
    {
        "slug":  "jalapeno-bacon-jam",
        "title":  "Jalapeno Bacon Jam",
        "category":  "jams",
        "subcategory":  "Jams \u0026 Jellies",
        "price":  null,
        "size":  "20 oz (567g)",
        "type":  "product",
        "tags":  [
                     "jams"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/jams/jalapeno-bacon-jam/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Jalapeno Bacon Jam from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\jams\\20240521_125629.jpg"
    },
    {
        "slug":  "bacon-jam",
        "title":  "Bacon Jam",
        "category":  "jams",
        "subcategory":  "Jams \u0026 Jellies",
        "price":  null,
        "size":  "20 oz (567g)",
        "type":  "product",
        "tags":  [
                     "jams"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/jams/bacon-jam/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Bacon Jam from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\jams\\20240521_125759.jpg"
    },
    {
        "slug":  "maple-bacon-jam",
        "title":  "Maple Bacon Jam",
        "category":  "jams",
        "subcategory":  "Jams \u0026 Jellies",
        "price":  null,
        "size":  "20 oz (567g)",
        "type":  "product",
        "tags":  [
                     "jams"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/jams/maple-bacon-jam/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Maple Bacon Jam from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\jams\\20240521_130020.jpg"
    },
    {
        "slug":  "suga-i-apples-black-berries-red-nasp-berries-elderberry-juice-juice-pectin-distrmned-by-comers-edge",
        "title":  "Suga/ i Apples Black Berries, Red Nasp- berries, Elderberry Juice Juice, Pectin Distrmned by: Comer\u0027s Edge",
        "category":  "jams",
        "subcategory":  "Jams \u0026 Jellies",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "jams"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/jams/suga-i-apples-black-berries-red-nasp-berries-elderberry-juice-juice-pectin-distrmned-by-comers-edge/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Suga/ i Apples Black Berries, Red Nasp- berries, Elderberry Juice Juice, Pectin Distrmned by: Comer\u0027s Edge from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\jams\\20240521_134454.jpg"
    },
    {
        "slug":  "o-apples-f-raspberries-orange-juice-tangerines-lemon-juice-tin-ginger-openirg-distritklted-by-comers-edge-butcher-shop-gir",
        "title":  "O. Apples f Raspberries, Orange Juice Tangerines Lemon Juice tin Ginger Openirg Distritklted by: Comer\u0027s Edge Butcher Shop Gir",
        "category":  "jams",
        "subcategory":  "Jams \u0026 Jellies",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "jams"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/jams/o-apples-f-raspberries-orange-juice-tangerines-lemon-juice-tin-ginger-openirg-distritklted-by-comers-edge-butcher-shop-gir/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "O. Apples f Raspberries, Orange Juice Tangerines Lemon Juice tin Ginger Openirg Distritklted by: Comer\u0027s Edge Butcher Shop Gir from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\jams\\20240521_134547.jpg"
    },
    {
        "slug":  "angredients-cashews-sugar-water-coconut-sweetened-corn-syrup-palm-kernal-oil-butter-nat-ural-coconut-flavor-salt-peaug-wb-pecos-0m-te",
        "title":  "Angredients. Cashews, Sugar, -Water, Coconut Sweetened/ Corn Syrup, Palm Kernal Oil, Butter, Nat-_ ural Coconut Flavor, Salt Peaug WB Pecos 0M te",
        "category":  "butter",
        "subcategory":  "Butter",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "butter"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/butter/angredients-cashews-sugar-water-coconut-sweetened-corn-syrup-palm-kernal-oil-butter-nat-ural-coconut-flavor-salt-peaug-wb-pecos-0m-te/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Angredients. Cashews, Sugar, -Water, Coconut Sweetened/ Corn Syrup, Palm Kernal Oil, Butter, Nat-_ ural Coconut Flavor, Salt Peaug WB Pecos 0M te from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\nuts\\20240814_124432.jpg"
    },
    {
        "slug":  "u-ege-e-tra",
        "title":  "u:ege • e tra",
        "category":  "olives",
        "subcategory":  "Olives",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "olives"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/olives/u-ege-e-tra/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "u:ege • e tra from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\olives\\20240514_142527.jpg"
    },
    {
        "slug":  "t-az-bbi",
        "title":  "t:AZ• bbi",
        "category":  "olives",
        "subcategory":  "Olives",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "olives"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/olives/t-az-bbi/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "t:AZ• bbi from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\olives\\20240514_142756.jpg"
    },
    {
        "slug":  "made-3981-ft-eag-e-v-egar-s-mdqea-nertlgetate",
        "title":  "Made 3981 ft eag e v egar, s mdqea Ne\u0027rtlgetate",
        "category":  "olives",
        "subcategory":  "Olives",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "olives"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/olives/made-3981-ft-eag-e-v-egar-s-mdqea-nertlgetate/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Made 3981 ft eag e v egar, s mdqea Ne\u0027rtlgetate from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\olives\\20240521_133552.jpg"
    },
    {
        "slug":  "30-np2-u",
        "title":  "30 np2 u",
        "category":  "olives",
        "subcategory":  "Olives",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "olives"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/olives/30-np2-u/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "30 np2 u from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\olives\\20240521_133626.jpg"
    },
    {
        "slug":  "e-z-aveonta-s-sea-ef-g-rqt",
        "title":  ".ée.•z; aveonta s •Sea ef g rqt",
        "category":  "olives",
        "subcategory":  "Olives",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "olives"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/olives/e-z-aveonta-s-sea-ef-g-rqt/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  ".ée.•z; aveonta s •Sea ef g rqt from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\olives\\20240521_133714.jpg"
    },
    {
        "slug":  "eau-arn-j-egar-aflicands-1-0-t-9-lo-a-vil-et-ndfnge-af",
        "title":  "eau arn. j! egar afliC\u0026S 1.0. t 9 Lo a vil)et Ndfnge af",
        "category":  "olives",
        "subcategory":  "Olives",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "olives"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/olives/eau-arn-j-egar-aflicands-1-0-t-9-lo-a-vil-et-ndfnge-af/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "eau arn. j! egar afliC\u0026S 1.0. t 9 Lo a vil)et Ndfnge af from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\olives\\20240521_133827.jpg"
    },
    {
        "slug":  "caiandries-c-gag",
        "title":  "Cai\u0026ries C gag",
        "category":  "olives",
        "subcategory":  "Olives",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "olives"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/olives/caiandries-c-gag/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Cai\u0026ries C gag from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\olives\\20240521_133856.jpg"
    },
    {
        "slug":  "u-t-a-n-v-nga-o-t-0-jj-v-dez",
        "title":  "U •t.a n V nga O t\u0027 0 •JJ •V Dez:",
        "category":  "pasta-sauce",
        "subcategory":  "Pasta Sauce",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pasta-sauce"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pasta-sauce/u-t-a-n-v-nga-o-t-0-jj-v-dez/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "U •t.a n V nga O t\u0027 0 •JJ •V Dez: from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pasta sauce\\20240514_132613.jpg"
    },
    {
        "slug":  "eg-g-oae-a-etes-eclal-atie-bygvs-count-kitc-wysuite-l-o-8300",
        "title":  "egæg oae—••- a etEs eClal atie{Bygvs Count Kitc wySuite@l.o 8300",
        "category":  "pasta-sauce",
        "subcategory":  "Pasta Sauce",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pasta-sauce"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pasta-sauce/eg-g-oae-a-etes-eclal-atie-bygvs-count-kitc-wysuite-l-o-8300/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "egæg oae—••- a etEs eClal atie{Bygvs Count Kitc wySuite@l.o 8300 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pasta sauce\\20240514_132842.jpg"
    },
    {
        "slug":  "hoot-n-holler-spicy-pickles",
        "title":  "Hoot N\u0027 Holler Spicy Pickles",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "24 fl oz (710mL)",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/hoot-n-holler-spicy-pickles/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Hoot N\u0027 Holler Spicy Pickles from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240521_114420.jpg"
    },
    {
        "slug":  "rag-i-t-ae-hgred-ents-cuc-mbe-ate-a-aavt",
        "title":  "rag i t,ae hgred ents Cuc mbe ate a aavt•;",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/rag-i-t-ae-hgred-ents-cuc-mbe-ate-a-aavt/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "rag i t,ae hgred ents Cuc mbe ate a aavt•; from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240521_114739.jpg"
    },
    {
        "slug":  "nuandition-facts-cab-ies",
        "title":  "Nu\u0026ition Facts Cab—ies",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/nuandition-facts-cab-ies/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Nu\u0026ition Facts Cab—ies from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240521_114829.jpg"
    },
    {
        "slug":  "enva-esh-ee-cor-ender-ep-e-e-a-seedst-mushard-a-ez-itc-en-s-a-300-suite-loganvill",
        "title":  "enva esh ee cor ender! ep e e, a seedst mushard a$ez•• itc en s a 300 suite\u0027 Loganvill",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/enva-esh-ee-cor-ender-ep-e-e-a-seedst-mushard-a-ez-itc-en-s-a-300-suite-loganvill/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "enva esh ee cor ender! ep e e, a seedst mushard a$ez•• itc en s a 300 suite\u0027 Loganvill from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240521_114944.jpg"
    },
    {
        "slug":  "ed-a-s-ecia-fo-at-e-ugts-count-1-atlant-dwysuite-loga-v-is-t-005",
        "title":  "-Ed-a s ecia Fo at)e$ugts Count 1 Atlant dwysuiteß Loga v\u0027 Is, t 005}",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/ed-a-s-ecia-fo-at-e-ugts-count-1-atlant-dwysuite-loga-v-is-t-005/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "-Ed-a s ecia Fo at)e$ugts Count 1 Atlant dwysuiteß Loga v\u0027 Is, t 005} from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240521_120942.jpg"
    },
    {
        "slug":  "nuandi-on-facts-avn",
        "title":  "Nu\u0026i€on Facts • _avn:",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/nuandi-on-facts-avn/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Nu\u0026i€on Facts • _avn: from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240521_121214.jpg"
    },
    {
        "slug":  "ingt-edients-cucumbers-sugar-onions-jalapeno-peppers-vinegar-salt-spices",
        "title":  "-Ingt edients: Cucumbers, Sugar Onions, Jalapeno Peppers, Vinegar, Salt, Spices",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/ingt-edients-cucumbers-sugar-onions-jalapeno-peppers-vinegar-salt-spices/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "-Ingt edients: Cucumbers, Sugar Onions, Jalapeno Peppers, Vinegar, Salt, Spices from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240521_121453.jpg"
    },
    {
        "slug":  "to-au-n-u",
        "title":  "to au n :ßuÄ",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/to-au-n-u/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "to au n :ßuÄ from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240521_121745.jpg"
    },
    {
        "slug":  "nutritaon-pac-utu-a-apa",
        "title":  "Nutritaon Pac utu. • . -a apa",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/nutritaon-pac-utu-a-apa/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Nutritaon Pac utu. • . -a apa from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240814_112325.jpg"
    },
    {
        "slug":  "e-vunggat-s-gajlcsalt-bell-see-s-cit-s-ectall-o-ptie-itche-oos-vb-a-p9lih",
        "title":  "e vunggat, s gaJlcsalt, bell* see s Cit s ectall o ptie itche oos Vb•a p9LIh",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/e-vunggat-s-gajlcsalt-bell-see-s-cit-s-ectall-o-ptie-itche-oos-vb-a-p9lih/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "e vunggat, s gaJlcsalt, bell* see s Cit s ectall o ptie itche oos Vb•a p9LIh from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240814_112435.jpg"
    },
    {
        "slug":  "n-tioprac",
        "title":  "N -tioprac",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/n-tioprac/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "N -tioprac from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240814_112527.jpg"
    },
    {
        "slug":  "l-a-a-utrit-on-faces-uau-den-age",
        "title":  "l..a—a utritöon Faces UAu• • den • age",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/l-a-a-utrit-on-faces-uau-den-age/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "l..a—a utritöon Faces UAu• • den • age from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240814_112739.jpg"
    },
    {
        "slug":  "e-eaj-e-eciall-bf-9-l6ga-ivi",
        "title":  "e;eaj {e eciall BF 9 L6ga ivi",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/e-eaj-e-eciall-bf-9-l6ga-ivi/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "e;eaj {e eciall BF 9 L6ga ivi from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240814_113223.jpg"
    },
    {
        "slug":  "rition-acts",
        "title":  "rition acts",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/rition-acts/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "rition acts from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240814_113510.jpg"
    },
    {
        "slug":  "sss",
        "title":  "sss -",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/sss/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "sss - from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240814_113707.jpg"
    },
    {
        "slug":  "it-a-n-ft-tt-a-bo-cjff-ecla-o-9tieb-gf-kitc-e-l",
        "title":  "it:a n:ft %ttÉa•.. BO$cjff ecla o 9tieB gf Kitc e •L",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/it-a-n-ft-tt-a-bo-cjff-ecla-o-9tieb-gf-kitc-e-l/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "it:a n:ft %ttÉa•.. BO$cjff ecla o 9tieB gf Kitc e •L from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240814_113844.jpg"
    },
    {
        "slug":  "and-ar-sa-iz-c-ogd-wade-s-eciall-o",
        "title":  "\u0026 *ar$sa iz—c ogdé Wade s eciall o",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/and-ar-sa-iz-c-ogd-wade-s-eciall-o/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "\u0026 *ar$sa iz—c ogdé Wade s eciall o from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240814_114056.jpg"
    },
    {
        "slug":  "fi-u-u-s5n-a-a-yt-gear",
        "title":  "fi u u S5n•a a—yt gear",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/fi-u-u-s5n-a-a-yt-gear/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "fi u u S5n•a a—yt gear from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240814_114152.jpg"
    },
    {
        "slug":  "qutrition-facts-nol",
        "title":  "Qutrition Facts nol",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/qutrition-facts-nol/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Qutrition Facts nol from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240814_114419.jpg"
    },
    {
        "slug":  "bread-and-butter-pickles",
        "title":  "Bread \u0026 Butter Pickles",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "16 oz (453g)",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/bread-and-butter-pickles/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Bread \u0026 Butter Pickles from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240814_114554.jpg"
    },
    {
        "slug":  "ear-ate-s-c-fiaaa-av-l-ra-lc-a-te-ggn-u-cho-dp-ear-itchen",
        "title":  "ear ate s c :fiaaa av l.;ra lc a:.teå Ggn u cho dp ear. itchen",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/ear-ate-s-c-fiaaa-av-l-ra-lc-a-te-ggn-u-cho-dp-ear-itchen/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "ear ate s c :fiaaa av l.;ra lc a:.teå Ggn u cho dp ear. itchen from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240814_114613.jpg"
    },
    {
        "slug":  "aea-azt-eu-t-eat",
        "title":  "aea azt eu.•t. - eat•\u0027",
        "category":  "pickles",
        "subcategory":  "Pickles",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "pickles"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/pickles/aea-azt-eu-t-eat/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "aea azt eu.•t. - eat•\u0027 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\pickles\\20240814_114923.jpg"
    },
    {
        "slug":  "spicy-pickled-quail-eggs",
        "title":  "Spicy Pickled Quail Eggs",
        "category":  "quail-eggs",
        "subcategory":  "Quail Eggs",
        "price":  null,
        "size":  "16 fl oz (473mL)",
        "type":  "product",
        "tags":  [
                     "quail-eggs"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/quail-eggs/spicy-pickled-quail-eggs/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Spicy Pickled Quail Eggs from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\quail eggs\\20240521_122057.jpg"
    },
    {
        "slug":  "a-age-eggs4q-9yeggs-and-ts-tazze-gen-a-satand-erq",
        "title":  "a—age eggs4q 9Yeggs and ts tazze gen•• a satand erq",
        "category":  "quail-eggs",
        "subcategory":  "Quail Eggs",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "quail-eggs"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/quail-eggs/a-age-eggs4q-9yeggs-and-ts-tazze-gen-a-satand-erq/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "a—age eggs4q 9Yeggs and ts tazze gen•• a satand erq from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\quail eggs\\20240521_122129.jpg"
    },
    {
        "slug":  "pickled-jalapeno-quail-eggs",
        "title":  "Pickled Jalapeno Quail Eggs",
        "category":  "quail-eggs",
        "subcategory":  "Quail Eggs",
        "price":  null,
        "size":  "16 fl oz (473mL)",
        "type":  "product",
        "tags":  [
                     "quail-eggs"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/quail-eggs/pickled-jalapeno-quail-eggs/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Pickled Jalapeno Quail Eggs from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\quail eggs\\20240521_122252.jpg"
    },
    {
        "slug":  "ter-sftb-2-cat-a-err-ed-pe-pe-flea",
        "title":  "ter) sfTb 2 •cat a err ed pe pe flea •",
        "category":  "quail-eggs",
        "subcategory":  "Quail Eggs",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "quail-eggs"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/quail-eggs/ter-sftb-2-cat-a-err-ed-pe-pe-flea/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "ter) sfTb 2 •cat a err ed pe pe flea • from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\quail eggs\\20240521_122309.jpg"
    },
    {
        "slug":  "mild-pickled-quail-eggs",
        "title":  "Mild Pickled Quail Eggs",
        "category":  "quail-eggs",
        "subcategory":  "Quail Eggs",
        "price":  null,
        "size":  "16 fl oz (473mL)",
        "type":  "product",
        "tags":  [
                     "quail-eggs"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/quail-eggs/mild-pickled-quail-eggs/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Mild Pickled Quail Eggs from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\quail eggs\\20240521_122412.jpg"
    },
    {
        "slug":  "a-er-tea-carrots-epe-os-apeho-e-pers-as-contains-eggsand-arag-t-ygsf-ch-k3iocoh-eaea",
        "title":  "a er tea— carrots epe os apeho e pers as CONTAINS EGGS\u0026 _ arag..: t\"ygSf Ch ü K3iocoh{ eaea",
        "category":  "quail-eggs",
        "subcategory":  "Quail Eggs",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "quail-eggs"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/quail-eggs/a-er-tea-carrots-epe-os-apeho-e-pers-as-contains-eggsand-arag-t-ygsf-ch-k3iocoh-eaea/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "a er tea— carrots epe os apeho e pers as CONTAINS EGGS\u0026 _ arag..: t\"ygSf Ch ü K3iocoh{ eaea from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\quail eggs\\20240521_122430.jpg"
    },
    {
        "slug":  "zea-a-v-t-e-u-t-gera-e",
        "title":  "zea=a: vütße U t\\gera e",
        "category":  "quail-eggs",
        "subcategory":  "Quail Eggs",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "quail-eggs"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/quail-eggs/zea-a-v-t-e-u-t-gera-e/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "zea=a: vütße U t\\gera e from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\quail eggs\\20240814_121153.jpg"
    },
    {
        "slug":  "eat-etra-a-q-cct-d-cneega-t-k-cuffures-e-s-u-y-fl-vo-ond-ns-anoj8-and-fore-o-ains-0052",
        "title":  "*.eat• etra a.q;cct@dåå(;cneega:(t\"k cuffures e øSøu_ y;flåVo ondøns anoJ8 and-fore, O AINS# 0052",
        "category":  "queso",
        "subcategory":  "Queso",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "queso"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/queso/eat-etra-a-q-cct-d-cneega-t-k-cuffures-e-s-u-y-fl-vo-ond-ns-anoj8-and-fore-o-ains-0052/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "*.eat• etra a.q;cct@dåå(;cneega:(t\"k cuffures e øSøu_ y;flåVo ondøns anoJ8 and-fore, O AINS# 0052 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\queso\\20240619_142215.jpg"
    },
    {
        "slug":  "to-d-mllvnd-skl-m-vegeiabi-k-n-iiii-ed-i-kigfreese-ffuie-oandfecor6-sf-tchenaturatoav-o-s-ontaineyeasrextract-ceu-vo-se-gumt-acei-ed-ye-t-peppersna-aped0a-be-e-otucon-dett-zlb-t-neand",
        "title":  "to/éd mllvndésklö-m vegeiabiékß n. éiiii$ed\u003c i}kigfreeseß\u0027åffuie-ø o\u0026fecor6 sf$tchenaturatoav_o/s (€ontaineyeasrextract»_ ceUüVo-se gumt acei ed •ye.tÉPeppersNa!apeD0A Be) e OtuconÄ±DettøzLBét neand",
        "category":  "queso",
        "subcategory":  "Queso",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "queso"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/queso/to-d-mllvnd-skl-m-vegeiabi-k-n-iiii-ed-i-kigfreese-ffuie-oandfecor6-sf-tchenaturatoav-o-s-ontaineyeasrextract-ceu-vo-se-gumt-acei-ed-ye-t-peppersna-aped0a-be-e-otucon-dett-zlb-t-neand/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "to/éd mllvndésklö-m vegeiabiékß n. éiiii$ed\u003c i}kigfreeseß\u0027åffuie-ø o\u0026fecor6 sf$tchenaturatoav_o/s (€ontaineyeasrextract»_ ceUüVo-se gumt acei ed •ye.tÉPeppersNa!apeD0A Be) e OtuconÄ±DettøzLBét neand from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\queso\\20240619_142503.jpg"
    },
    {
        "slug":  "nt-rituon-facts-calori-a-na-0",
        "title":  "Ntürituon Facts Calori • -a—na .0",
        "category":  "queso",
        "subcategory":  "Queso",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "queso"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/queso/nt-rituon-facts-calori-a-na-0/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Ntürituon Facts Calori • -a—na .0 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\queso\\20240619_142624.jpg"
    },
    {
        "slug":  "96-confajr-soe-gi-o-a-ceelic-r-and-dlg-yc-tldes-w",
        "title":  "96 confajr$soe:_ gi@o, a-ceelic r andädlg}yc.tldes W.",
        "category":  "queso",
        "subcategory":  "Queso",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "queso"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/queso/96-confajr-soe-gi-o-a-ceelic-r-and-dlg-yc-tldes-w/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "96 confajr$soe:_ gi@o, a-ceelic r andädlg}yc.tldes W. from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\queso\\20240619_142919.jpg"
    },
    {
        "slug":  "tea-ugne-a-nme-spices-c-evs-ecial-o-atwygvs-o-nt-itc-81adaoti-wys-an-l-a-30-ten",
        "title":  "\u0027tea Ugne a NME spices céß•• eVs ecial o atwygvs o nt Itc 81Adaoti Wys an)lé$ A 30 ten",
        "category":  "relish",
        "subcategory":  "Relish",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "relish"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/relish/tea-ugne-a-nme-spices-c-evs-ecial-o-atwygvs-o-nt-itc-81adaoti-wys-an-l-a-30-ten/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "\u0027tea Ugne a NME spices céß•• eVs ecial o atwygvs o nt Itc 81Adaoti Wys an)lé$ A 30 ten from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\relish\\20240814_120853.jpg"
    },
    {
        "slug":  "t-r-e-u",
        "title":  "t:r.e u",
        "category":  "relish",
        "subcategory":  "Relish",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "relish"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/relish/t-r-e-u/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "t:r.e u from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\relish\\20240814_121012.jpg"
    },
    {
        "slug":  "inqedients-pee-l-puree-soybean-oill-sugar-red-wirie-vinegar-salt-ground-mustard-xanthan-gum-sodium-benzoate-as-a-preservative-edta-addeandto-drmtect-flavor",
        "title":  "Inqedients Pee (L + Puree Soybean Oill Sugar Red Wirie Vinegar Salt Ground Mustard Xanthan Gum Sodium Benzoate as a Preservative, EDTA adde\u0026to Drmtect flavor",
        "category":  "salad-dressings",
        "subcategory":  "Salad Dressings",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "salad-dressings"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/salad-dressings/inqedients-pee-l-puree-soybean-oill-sugar-red-wirie-vinegar-salt-ground-mustard-xanthan-gum-sodium-benzoate-as-a-preservative-edta-addeandto-drmtect-flavor/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Inqedients Pee (L + Puree Soybean Oill Sugar Red Wirie Vinegar Salt Ground Mustard Xanthan Gum Sodium Benzoate as a Preservative, EDTA adde\u0026to Drmtect flavor from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\salad dressings\\20240514_122342.jpg"
    },
    {
        "slug":  "4-apple-froth-concentrate-cidej-vinegar-sugars-onions-honey-salt-xanthan-gum-bell-pepper-spice-onion-powder-sodium-benzoate-as-preservative-edta-added-to-protect-flavor-distritkated-by",
        "title":  "4. Apple (froth, concentrate)] Cidej* Vinegar: Sugars Onions: Honey, Salt Xanthan Gum Bell Pepper. Spice, Onion Powder, Sodium Benzoate as preservative, EDTA added to protect flavor. Distritkated by:",
        "category":  "salad-dressings",
        "subcategory":  "Salad Dressings",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "salad-dressings"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/salad-dressings/4-apple-froth-concentrate-cidej-vinegar-sugars-onions-honey-salt-xanthan-gum-bell-pepper-spice-onion-powder-sodium-benzoate-as-preservative-edta-added-to-protect-flavor-distritkated-by/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "4. Apple (froth, concentrate)] Cidej* Vinegar: Sugars Onions: Honey, Salt Xanthan Gum Bell Pepper. Spice, Onion Powder, Sodium Benzoate as preservative, EDTA added to protect flavor. Distritkated by: from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\salad dressings\\20240514_124203.jpg"
    },
    {
        "slug":  "salt-onion-garfic-red-bell-pepper-xanthan-gum-sd0ded-to-benzoate-preservative-edtaa-dairy-droteci-flavor-contains-distrimted-by",
        "title":  "salt) Onion, Garfic, Red Bell Pepper Xanthan Gum Sd0ded to Benzoate (Preservative) EDTAa Dairy Droteci flavor Contains. Distrimted by:",
        "category":  "salad-dressings",
        "subcategory":  "Salad Dressings",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "salad-dressings"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/salad-dressings/salt-onion-garfic-red-bell-pepper-xanthan-gum-sd0ded-to-benzoate-preservative-edtaa-dairy-droteci-flavor-contains-distrimted-by/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "salt) Onion, Garfic, Red Bell Pepper Xanthan Gum Sd0ded to Benzoate (Preservative) EDTAa Dairy Droteci flavor Contains. Distrimted by: from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\salad dressings\\20240514_125922.jpg"
    },
    {
        "slug":  "ngrealents-cucumber-uice-vida-lia-nion-18-hter-soybean-oil-sugar-vinegar-salt-xanthan-gum-dill-weed-sodium-benzoate-added-as-a-preservatrve-edta-added-to-protect-flavor-is-a-registeed-vk-of-tte-georgia-agio-ture-ise-oftte-in-no-way-oftrisprodjd-s-d-depa-nerde-by-comers-dae",
        "title":  "ngrealents Cucumberéuice •vida- lia ()nion (18%) Øhter Soybean Oil, Sugar Vinegar, Salt; Xanthan Gum Dill Weed Sodium Benzoate added as a Preservatrve, EDTA added to protect flavor. is a registeed Vk of tte Georgia Agio ture; Ise ofttE in no way oftrisprodJd Süd Depa-å•nerde by. Comer\u0027s *dae",
        "category":  "salad-dressings",
        "subcategory":  "Salad Dressings",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "salad-dressings"
                 ],
        "featured":  true,
        "images":  [

                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "ngrealents Cucumberéuice •vida- lia ()nion (18%) Øhter Soybean Oil, Sugar Vinegar, Salt; Xanthan Gum Dill Weed Sodium Benzoate added as a Preservatrve, EDTA added to protect flavor. is a registeed Vk of tte Georgia Agio ture; Ise ofttE in no way oftrisprodJd Süd Depa-å•nerde by. Comer\u0027s *dae from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\salad dressings\\20240514_130316.jpg"
    },
    {
        "slug":  "eoybe-ti-virj-ga-aut1errnljk-egg-yolk-lemon-juice-garli0t-black-pepper-doms-xanthan-sodium-benzoate-preservative-and-edta-protect-flavor-contains-milk-egg-msg-r-rigerate-after-opning-distrib",
        "title":  "eoybeäti VirJéga(Ä AUt1errnljk; Egg Yolk \u0027lemon •Juice Garli0t Black Pepper doms xanthan Sodium Benzoate (preservative) \u0026 EDTA\u0027 protect flavor). Contains Milk Egg MSG R\u003crigerate After Opning Distrib",
        "category":  "salad-dressings",
        "subcategory":  "Salad Dressings",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "salad-dressings"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/salad-dressings/eoybe-ti-virj-ga-aut1errnljk-egg-yolk-lemon-juice-garli0t-black-pepper-doms-xanthan-sodium-benzoate-preservative-and-edta-protect-flavor-contains-milk-egg-msg-r-rigerate-after-opning-distrib/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "eoybeäti VirJéga(Ä AUt1errnljk; Egg Yolk \u0027lemon •Juice Garli0t Black Pepper doms xanthan Sodium Benzoate (preservative) \u0026 EDTA\u0027 protect flavor). Contains Milk Egg MSG R\u003crigerate After Opning Distrib from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\salad dressings\\20240514_130936.jpg"
    },
    {
        "slug":  "i-ngreujents-soybean-oil-sugar-water-tomato-paste-vinegar-salt-xantham-gum-sodiurn-benzoate-added-as-a-preservative-edta-added-to-drotect-flavor-distribjted-by-comers-edge",
        "title":  "\u0027i ngreujents• Soy\u0027bean Oil Sugar Water. Tomato Paste. Vinegar, Salt) Xantham Gum Sodiurn Benzoate added as a preservative, EDTA added to Drotect flavor. DistribJted by: Comer\u0027s Edge",
        "category":  "salad-dressings",
        "subcategory":  "Salad Dressings",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "salad-dressings"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/salad-dressings/i-ngreujents-soybean-oil-sugar-water-tomato-paste-vinegar-salt-xantham-gum-sodiurn-benzoate-added-as-a-preservative-edta-added-to-drotect-flavor-distribjted-by-comers-edge/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "\u0027i ngreujents• Soy\u0027bean Oil Sugar Water. Tomato Paste. Vinegar, Salt) Xantham Gum Sodiurn Benzoate added as a preservative, EDTA added to Drotect flavor. DistribJted by: Comer\u0027s Edge from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\salad dressings\\20240514_131544.jpg"
    },
    {
        "slug":  "buttetmilk-egg-lemon-juicq-onion-garlic-citric-spice-sodium-benzoate-preserva-tivej-edta-added-to-profegf-flavor-contains-milks-egg-refrvand-distrim",
        "title":  "BUttetmilk, egg Lemon Juicq Onion, Garlic Citric Spice, Sodium Benzoate (preserva- tivej, EDTA, added to profeGf?flaVor. Contains Milks Egg Refrv\u0026 Distrim",
        "category":  "salad-dressings",
        "subcategory":  "Salad Dressings",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "salad-dressings"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/salad-dressings/buttetmilk-egg-lemon-juicq-onion-garlic-citric-spice-sodium-benzoate-preserva-tivej-edta-added-to-profegf-flavor-contains-milks-egg-refrvand-distrim/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "BUttetmilk, egg Lemon Juicq Onion, Garlic Citric Spice, Sodium Benzoate (preserva- tivej, EDTA, added to profeGf?flaVor. Contains Milks Egg Refrv\u0026 Distrim from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\salad dressings\\20240814_122608.jpg"
    },
    {
        "slug":  "jngredieflts-soybean-oil-sugari-lemon-juice-from-concentrate-cidec-vinegari-water-salt-spice-parsley-oreganos-garlic-chives-basil-sodium-benzoate-as-a-preservatrve-xanthan-gum-lemon-oil-edta-added-to-protectflavor",
        "title":  "Jngredieflts• Soybean Oil Sugari Lemon Juice \u0027from concentrate CideC, Vinegari Water, Salt) Spice, parsley: Oreganos Garlic, Chives, Basil, Sodium Benzoate as a preservatrve, Xanthan Gum, Lemon Oil, EDTA added to protectflavor.",
        "category":  "salad-dressings",
        "subcategory":  "Salad Dressings",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "salad-dressings"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/salad-dressings/jngredieflts-soybean-oil-sugari-lemon-juice-from-concentrate-cidec-vinegari-water-salt-spice-parsley-oreganos-garlic-chives-basil-sodium-benzoate-as-a-preservatrve-xanthan-gum-lemon-oil-edta-added-to-protectflavor/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Jngredieflts• Soybean Oil Sugari Lemon Juice \u0027from concentrate CideC, Vinegari Water, Salt) Spice, parsley: Oreganos Garlic, Chives, Basil, Sodium Benzoate as a preservatrve, Xanthan Gum, Lemon Oil, EDTA added to protectflavor. from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\salad dressings\\20240814_123235.jpg"
    },
    {
        "slug":  "sweet-chili-sauce",
        "title":  "Sweet Chili Sauce",
        "category":  "sauces",
        "subcategory":  "Sauces",
        "price":  null,
        "size":  "16 oz (453g)",
        "type":  "product",
        "tags":  [
                     "sauces"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/sauces/sweet-chili-sauce/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Sweet Chili Sauce from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\sauces\\20240514_135750.jpg"
    },
    {
        "slug":  "geed-ent9-re-cayenne-e-pers-dlstitfed-vinega-wa-ensalt-season-ajle-sa-t-9-ices-dextrose-s-granujaited-erlfcj-granut-ted-0800-paprlkaj-p-r-eve-b-snczerate-as-preservative-and-splce-extract-after-ov-8ing",
        "title":  "geed ent9; Re cayenne e pers; dlstitfed vinega+;:: Wa ensalt; season aJlE sa t,Ä9 ices, dextrose s;granuJaited erlfcj granut ted 0800, paprlkaJ P r eve b*SnCzerate (as preservative) and splce extract. After(OVé8ing",
        "category":  "sauces",
        "subcategory":  "Sauces",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "sauces"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/sauces/geed-ent9-re-cayenne-e-pers-dlstitfed-vinega-wa-ensalt-season-ajle-sa-t-9-ices-dextrose-s-granujaited-erlfcj-granut-ted-0800-paprlkaj-p-r-eve-b-snczerate-as-preservative-and-splce-extract-after-ov-8ing/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "geed ent9; Re cayenne e pers; dlstitfed vinega+;:: Wa ensalt; season aJlE sa t,Ä9 ices, dextrose s;granuJaited erlfcj granut ted 0800, paprlkaJ P r eve b*SnCzerate (as preservative) and splce extract. After(OVé8ing from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\sauces\\20240514_140007.jpg"
    },
    {
        "slug":  "sizzling-steak-sauce",
        "title":  "Sizzling Steak Sauce",
        "category":  "sauces",
        "subcategory":  "Sauces",
        "price":  null,
        "size":  "10 oz (283g)",
        "type":  "product",
        "tags":  [
                     "sauces"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/sauces/sizzling-steak-sauce/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Sizzling Steak Sauce from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\sauces\\20240514_140209.jpg"
    },
    {
        "slug":  "dfstllied-lv-rvegat-water-steak-seasoning-brown-su-s-ices-oweem-oiassee-s-arch-cotor-aciet-acid-dehndrated-and-iouide-eotassvum-opbzte",
        "title":  "Dfstllied LVßrVegat%; water: steak seasoning brown su s Ices. oweem(\u0027ä oiassee, s arch; cotor\u003e aciet acid} dehNdrated and iouide Eotassvum•opbzte",
        "category":  "sauces",
        "subcategory":  "Sauces",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "sauces"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/sauces/dfstllied-lv-rvegat-water-steak-seasoning-brown-su-s-ices-oweem-oiassee-s-arch-cotor-aciet-acid-dehndrated-and-iouide-eotassvum-opbzte/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Dfstllied LVßrVegat%; water: steak seasoning brown su s Ices. oweem(\u0027ä oiassee, s arch; cotor\u003e aciet acid} dehNdrated and iouide Eotassvum•opbzte from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\sauces\\20240514_140237.jpg"
    },
    {
        "slug":  "cocktail-sauce",
        "title":  "Cocktail Sauce",
        "category":  "sauces",
        "subcategory":  "Sauces",
        "price":  null,
        "size":  "14 oz (397g)",
        "type":  "product",
        "tags":  [
                     "sauces"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/sauces/cocktail-sauce/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Cocktail Sauce from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\sauces\\20240619_143516.jpg"
    },
    {
        "slug":  "ing-i-eutents-toftlato-puree-sugar-distilled-vinegar-horseradish-cider-vinegar-salt-onion-mustard-seed-lemon-juice-spice-tur-meric-r-rigerate-after-opning",
        "title":  "Ing I-eutents. Toftlato Puree Sugar, Distilled Vinegar, Horseradish, Cider Vinegar; Salt, Onion, Mustard Seed, Lemon Juice, Spice, Tur- meric R\u003crigerate After Opning",
        "category":  "sauces",
        "subcategory":  "Sauces",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "sauces"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/sauces/ing-i-eutents-toftlato-puree-sugar-distilled-vinegar-horseradish-cider-vinegar-salt-onion-mustard-seed-lemon-juice-spice-tur-meric-r-rigerate-after-opning/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Ing I-eutents. Toftlato Puree Sugar, Distilled Vinegar, Horseradish, Cider Vinegar; Salt, Onion, Mustard Seed, Lemon Juice, Spice, Tur- meric R\u003crigerate After Opning from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\sauces\\20240619_143539.jpg"
    },
    {
        "slug":  "gred-en-o-a-z-etcnu-io-natgre-flavor-qvored-brow-one-yn-d-soo-osv-er-and",
        "title":  "gred en o aéz etcnuæ(io natgre flavor Qvored brow@ one-yn d sooå% osv er \u0026",
        "category":  "sauces",
        "subcategory":  "Sauces",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "sauces"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/sauces/gred-en-o-a-z-etcnu-io-natgre-flavor-qvored-brow-one-yn-d-soo-osv-er-and/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "gred en o aéz etcnuæ(io natgre flavor Qvored brow@ one-yn d sooå% osv er \u0026 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\sauces\\20240619_145525.jpg"
    },
    {
        "slug":  "salted-vodka-rib-glaze",
        "title":  "Salted Vodka Rib Glaze",
        "category":  "sauces",
        "subcategory":  "Sauces",
        "price":  null,
        "size":  "16 oz (454g)",
        "type":  "product",
        "tags":  [
                     "sauces"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/sauces/salted-vodka-rib-glaze/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Salted Vodka Rib Glaze from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\sauces\\20240619_145646.jpg"
    },
    {
        "slug":  "bacon-bourbon-bbq-sauce",
        "title":  "Bacon Bourbon BBQ Sauce",
        "category":  "sauces",
        "subcategory":  "Sauces",
        "price":  null,
        "size":  "16 oz (454g)",
        "type":  "product",
        "tags":  [
                     "sauces"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/sauces/bacon-bourbon-bbq-sauce/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Bacon Bourbon BBQ Sauce from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\sauces\\20240619_145814.jpg"
    },
    {
        "slug":  "trt-iedtents-vint4j81-it-cmato-puree-sugan-mustard-salt-egg-yolk-garlic-black-peppert-onion-spices-sodium-benzoate-preserative-l-edva-added-sto-protect-flavor-contains-fqg-refrv",
        "title":  "trtåiedtents. •Vint4J81\u0027;\u0027 it cmato Puree, Sugan Mustard, Salt, Egg Yolk) Garlic. BlacK Peppert Onion, Spices, Sodium Benzoate (preserative)l EDVA added sto protect flavor Contains Fqg Refrvæ",
        "category":  "sauces",
        "subcategory":  "Sauces",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "sauces"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/sauces/trt-iedtents-vint4j81-it-cmato-puree-sugan-mustard-salt-egg-yolk-garlic-black-peppert-onion-spices-sodium-benzoate-preserative-l-edva-added-sto-protect-flavor-contains-fqg-refrv/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "trtåiedtents. •Vint4J81\u0027;\u0027 it cmato Puree, Sugan Mustard, Salt, Egg Yolk) Garlic. BlacK Peppert Onion, Spices, Sodium Benzoate (preserative)l EDVA added sto protect flavor Contains Fqg Refrvæ from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\sauces\\20240619_150609.jpg"
    },
    {
        "slug":  "ituredlects-l-puree-sugar-vineqar-molasses-soybean-oil-chili-peppers-salt-black-pepper-mustard-seed-xanthan-gum-onion-and-garlic-powder-tumeric-spice-by-comers-edge",
        "title":  "ituredlects \u0027l Puree, Sugar, Vineqar Molasses Soybean Oil, Chili Peppers) Salt, Black Pepper Mustard Seed, Xanthan Gum, Onion \u0026 Garlic Powder, Tumeric, Spice by: Comer\u0027s Edge",
        "category":  "sauces",
        "subcategory":  "Sauces",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "sauces"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/sauces/ituredlects-l-puree-sugar-vineqar-molasses-soybean-oil-chili-peppers-salt-black-pepper-mustard-seed-xanthan-gum-onion-and-garlic-powder-tumeric-spice-by-comers-edge/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "ituredlects \u0027l Puree, Sugar, Vineqar Molasses Soybean Oil, Chili Peppers) Salt, Black Pepper Mustard Seed, Xanthan Gum, Onion \u0026 Garlic Powder, Tumeric, Spice by: Comer\u0027s Edge from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\sauces\\20240619_152026.jpg"
    },
    {
        "slug":  "opuvpc-jq-eet-sucolcljl",
        "title":  "OPUVPC jQ)eet SucolclJl",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/seasoning/opuvpc-jq-eet-sucolcljl/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "OPUVPC jQ)eet SucolclJl from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_152906.jpg"
    },
    {
        "slug":  "sweet-and-smoky-hot-rub-is-a-perfect-choice-for-slow-smoked-meats-adding-an-extra-kick-of-peppery-and-smoky-flavor-to-complement-its-sweet-undertones-perfect-for-pulled-pork-or-smoked-poultry-sprinkle-generously-before-cooking-and-enjoy-3981-atlanta-hwy-ste-9-loganville-ga-30052",
        "title":  "Sweet and Smoky Hot rub is a perfect choice for slow smoked meats, adding an extra kick of peppery and smoky flavor to complement its sweet undertones. Perfect for pulled pork or smoked poultry! Sprinkle generously before cooking and enjoy! 3981 Atlanta Hwy ste 9 Loganville, GA. 30052",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [

                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Sweet and Smoky Hot rub is a perfect choice for slow smoked meats, adding an extra kick of peppery and smoky flavor to complement its sweet undertones. Perfect for pulled pork or smoked poultry! Sprinkle generously before cooking and enjoy! 3981 Atlanta Hwy ste 9 Loganville, GA. 30052 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_153014.jpg"
    },
    {
        "slug":  "2094-nag-sweet",
        "title":  "2094 , nag\u0027 Sweet",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/seasoning/2094-nag-sweet/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "2094 , nag\u0027 Sweet from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_153035.jpg"
    },
    {
        "slug":  "sweet-and-smoky-mild-rub-is-a-perfect-choice-for-slow-smoked-meats-adding-an-extra-kick-of-paprika-and-smoky-flavor-to-complement-the-sweet-undertones-from-both-brown-and-cane-sugar-perfect-for-pulled-pork-or-smoked-poultry-sprinkle-generously-before-3981-atlanta-hwy-ste-9-loganville-ga-30052",
        "title":  "Sweet and Smoky Mild rub is a perfect choice for slow smoked meats, adding an extra kick of paprika and smoky flavor to complement the sweet undertones from both brown and cane sugar. Perfect for pulled pork or smoked poultry! Sprinkle generously before 3981 Atlanta Hwy ste 9 Loganville, GA. 30052",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [

                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Sweet and Smoky Mild rub is a perfect choice for slow smoked meats, adding an extra kick of paprika and smoky flavor to complement the sweet undertones from both brown and cane sugar. Perfect for pulled pork or smoked poultry! Sprinkle generously before 3981 Atlanta Hwy ste 9 Loganville, GA. 30052 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_153146.jpg"
    },
    {
        "slug":  "pits-05-2409",
        "title":  "PITS 05 2409",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/seasoning/pits-05-2409/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "PITS 05 2409 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_153208.jpg"
    },
    {
        "slug":  "texas-style-rub-is-an-authentic-blend-of-tex-mex-inspired-flavors-this-rub-is-a-perfect-for-fajitas-tacos-roasts-and-a-more-sprinkle-generously-before-cooking-and-enjoy-3981-atlanta-hwy-ste-9-loganville-ga-30052",
        "title":  "Texas style rub is an authentic blend of Tex-Mex inspired flavors. This rub is a perfect for fajitas, tacos, roasts, and a more! Sprinkle generously before cooking and enjoy! 3981 Atlanta Hwy ste 9 Loganville, GA. 30052",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/seasoning/texas-style-rub-is-an-authentic-blend-of-tex-mex-inspired-flavors-this-rub-is-a-perfect-for-fajitas-tacos-roasts-and-a-more-sprinkle-generously-before-cooking-and-enjoy-3981-atlanta-hwy-ste-9-loganville-ga-30052/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Texas style rub is an authentic blend of Tex-Mex inspired flavors. This rub is a perfect for fajitas, tacos, roasts, and a more! Sprinkle generously before cooking and enjoy! 3981 Atlanta Hwy ste 9 Loganville, GA. 30052 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_153307.jpg"
    },
    {
        "slug":  "l-hieken-and-pork",
        "title":  "l!hieken \u0026 Pork",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/seasoning/l-hieken-and-pork/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "l!hieken \u0026 Pork from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_153322.jpg"
    },
    {
        "slug":  "chicken-and-pork-mild-rub-is-perfect-for-grilling-up-pork-and-poultry-providing-a-sweet-and-balanced-flavor-profile-this-rub-makes-a-fantastic-blend-for-ribs-or-chicken-wings-sprinkle-generously-before-cooking-and-enjoy-3981-atlanta-hwy-ste-9-loganville-ga-30052",
        "title":  "Chicken and Pork Mild Rub is perfect for grilling up pork and poultry, providing a sweet and balanced flavor profile. This rub makes a fantastic blend for ribs or chicken wings! Sprinkle generously before cooking and enjoy! 3981 Atlanta Hwy ste 9 Loganville, GA. 30052",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [

                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Chicken and Pork Mild Rub is perfect for grilling up pork and poultry, providing a sweet and balanced flavor profile. This rub makes a fantastic blend for ribs or chicken wings! Sprinkle generously before cooking and enjoy! 3981 Atlanta Hwy ste 9 Loganville, GA. 30052 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_153421.jpg"
    },
    {
        "slug":  "yilicken-and-pork",
        "title":  "Yilicken \u0026 Pork",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/seasoning/yilicken-and-pork/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Yilicken \u0026 Pork from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_153437.jpg"
    },
    {
        "slug":  "0-chicken-and-pork-hot-rub-is-perfect-for-grilling-up-pork-and-poultry-providing-a-nice-kick-for-your-clucker-this-rub-makes-a-fantastic-blend-for-ribs-or-chicken-wings-sprinkle-generously-before-cooking-and-enjoy-3981-atlanta-hwy-ste-9-loganville-ga-30052",
        "title":  "0 Chicken and Pork Hot Rub is perfect for grilling up pork and poultry, providing a nice kick for your clucker. This rub makes a fantastic blend for ribs or chicken wings! Sprinkle generously before cooking and enjoy! 3981 Atlanta Hwy ste 9 Loganville, GA. 30052",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [

                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "0 Chicken and Pork Hot Rub is perfect for grilling up pork and poultry, providing a nice kick for your clucker. This rub makes a fantastic blend for ribs or chicken wings! Sprinkle generously before cooking and enjoy! 3981 Atlanta Hwy ste 9 Loganville, GA. 30052 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_153523.jpg"
    },
    {
        "slug":  "opupc-late-up-roney-bbq-i",
        "title":  "OPUP\u0027C ) late/up ( RONEY BBQ I",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/seasoning/opupc-late-up-roney-bbq-i/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "OPUP\u0027C ) late/up ( RONEY BBQ I from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_153537.jpg"
    },
    {
        "slug":  "honey-bbq-rub-is-a-super-sweet-rub-perfect-for-creating-nice-color-and-texture-on-your-slow-cooked-meats-infused-with-natural-honey-powder-this-rub-is-sure-to-provide-a-sweetness-and-rich-flavor-unlike-any-other-sprinkle-generously-before-cooking-and-enjoy-398-7-atlanta-hwy-ste-9-loganville-ga-30052",
        "title":  "Honey BBQ rub is a super sweet rub, perfect for creating nice color and texture on your slow-cooked meats. Infused with natural honey powder, this rub is sure to provide a sweetness and rich flavor unlike any other. Sprinkle generously before cooking and enjoy! 398 7 Atlanta Hwy ste 9 Loganville, GA. 30052",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [

                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Honey BBQ rub is a super sweet rub, perfect for creating nice color and texture on your slow-cooked meats. Infused with natural honey powder, this rub is sure to provide a sweetness and rich flavor unlike any other. Sprinkle generously before cooking and enjoy! 398 7 Atlanta Hwy ste 9 Loganville, GA. 30052 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_153635.jpg"
    },
    {
        "slug":  "opr-pc-ate-purpose-seas-illv",
        "title":  "OPRØP\u0027C ) ate/\" Purpose Seasø[illv",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/seasoning/opr-pc-ate-purpose-seas-illv/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "OPRØP\u0027C ) ate/\" Purpose Seasø[illv from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_153906.jpg"
    },
    {
        "slug":  "tatelp-steak-seasoning",
        "title":  "tateLp Steak Seasoning",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/seasoning/tatelp-steak-seasoning/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "tateLp Steak Seasoning from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_154018.jpg"
    },
    {
        "slug":  "steak-seasoning-is-a-simply-fantastic-blend-of-salt-pepper-and-garlic-sure-to-take-your-steaks-to-the-next-level-this-seasoning-has-zero-sugar-allowing-you-to-cook-your-steaks-at-high-temperatures-without-burning-the-crust-sprinkle-generously-before-cooking-and-enjoy-3987-atlanta-hwy-ste-9-loganville-ga-30052",
        "title":  "Steak Seasoning is a simply fantastic blend of salt pepper and garlic sure to take your steaks to the next level. This seasoning has zero sugar, allowing you to cook your steaks at high temperatures without burning the crust. Sprinkle generously before cooking and enjoy! 3987 Atlanta Hwy ste 9 Loganville, GA. 30052",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [

                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Steak Seasoning is a simply fantastic blend of salt pepper and garlic sure to take your steaks to the next level. This seasoning has zero sugar, allowing you to cook your steaks at high temperatures without burning the crust. Sprinkle generously before cooking and enjoy! 3987 Atlanta Hwy ste 9 Loganville, GA. 30052 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_154108.jpg"
    },
    {
        "slug":  "pork-ru",
        "title":  "PORK RU",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/seasoning/pork-ru/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "PORK RU from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_154126.jpg"
    },
    {
        "slug":  "our-pork-rub-is-a-sweet-option-for-slow-smoked-meats-infusing-your-food-with-a-rich-sweet-taste-that-you-wont-find-anywhere-else-sprinkle-generously-before-cooking-and-enjoy-3987-atlanta-hwy-ste-9-loganville-ga-30052",
        "title":  "Our Pork Rub is a sweet option for slow smoked meats, infusing your food with a rich sweet taste that you won\u0027t find anywhere else. Sprinkle generously before cooking and enjoy! 3987 Atlanta Hwy ste 9 Loganville, GA. 30052",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/seasoning/our-pork-rub-is-a-sweet-option-for-slow-smoked-meats-infusing-your-food-with-a-rich-sweet-taste-that-you-wont-find-anywhere-else-sprinkle-generously-before-cooking-and-enjoy-3987-atlanta-hwy-ste-9-loganville-ga-30052/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Our Pork Rub is a sweet option for slow smoked meats, infusing your food with a rich sweet taste that you won\u0027t find anywhere else. Sprinkle generously before cooking and enjoy! 3987 Atlanta Hwy ste 9 Loganville, GA. 30052 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_154213.jpg"
    },
    {
        "slug":  "beef-ble-d",
        "title":  "BEEF BLE D",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/seasoning/beef-ble-d/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "BEEF BLE D from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_154234.jpg"
    },
    {
        "slug":  "beef-blend-is-our-answer-to-beef-and-other-dark-meats-with-a-rich-black-peppery-base-and-red-pepper-to-enhance-the-taste-and-kick-this-rub-makes-unreal-steaks-burgers-briskets-and-roasts-sprinkle-generously-before-cooking-and-enjoy-3981-atlanta-hwy-ste-9-loganville-ga-30052",
        "title":  "Beef Blend is our answer to beef and other dark meats. With a rich black peppery base and red pepper to enhance the taste and kick, this rub makes unreal steaks, burgers, briskets, and roasts. Sprinkle generously before cooking and enjoy! 3981 Atlanta Hwy ste 9 Loganville, GA. 30052",
        "category":  "seasoning",
        "subcategory":  "Seasoning",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "seasoning"
                 ],
        "featured":  true,
        "images":  [

                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Beef Blend is our answer to beef and other dark meats. With a rich black peppery base and red pepper to enhance the taste and kick, this rub makes unreal steaks, burgers, briskets, and roasts. Sprinkle generously before cooking and enjoy! 3981 Atlanta Hwy ste 9 Loganville, GA. 30052 from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\seasoning\\20240619_154431.jpg"
    },
    {
        "slug":  "gredients-concentrat",
        "title":  "gredients concentraté",
        "category":  "syrup",
        "subcategory":  "Syrup",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "syrup"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/syrup/gredients-concentrat/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "gredients concentraté from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\syrup\\20240514_140801.jpg"
    },
    {
        "slug":  "hongred-ents-sugan-waten-pecan-colon-contains-nuts-pecans-ij4s3vi",
        "title":  "HOngred ents. Sugan Waten pecan( colon CONTAINS Nuts (Pecans)ÄiJ4S3Vi",
        "category":  "syrup",
        "subcategory":  "Syrup",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "syrup"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/syrup/hongred-ents-sugan-waten-pecan-colon-contains-nuts-pecans-ij4s3vi/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "HOngred ents. Sugan Waten pecan( colon CONTAINS Nuts (Pecans)ÄiJ4S3Vi from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\syrup\\20240514_140954.jpg"
    },
    {
        "slug":  "i-f-u-fresh-kra-v-ter-vinegar-salt-nafr-ural-flavors-turmeric-refr-eae",
        "title":  "I f u Fresh (.)kra V%ter. Vinegar, Salt, Nafr ural Flavors, Turmeric RefrÉeae",
        "category":  "veggies",
        "subcategory":  "Vegetables",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "veggies"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/veggies/i-f-u-fresh-kra-v-ter-vinegar-salt-nafr-ural-flavors-turmeric-refr-eae/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "I f u Fresh (.)kra V%ter. Vinegar, Salt, Nafr ural Flavors, Turmeric RefrÉeae from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\veggies\\20240521_120027.jpg"
    },
    {
        "slug":  "ingreajents-fresh-okra-water-vinegar-salt-natural-flavors-crushed-red-peppery-turmeric",
        "title":  "ingreajents Fresh Okra, Water, Vinegar, Salt, Natural Flavors, Crushed Red Peppery Turmeric",
        "category":  "veggies",
        "subcategory":  "Vegetables",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "veggies"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/veggies/ingreajents-fresh-okra-water-vinegar-salt-natural-flavors-crushed-red-peppery-turmeric/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "ingreajents Fresh Okra, Water, Vinegar, Salt, Natural Flavors, Crushed Red Peppery Turmeric from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\veggies\\20240521_120158.jpg"
    },
    {
        "slug":  "eingi-edieflts-green-beans-vinegar-garlic-red-pepper",
        "title":  "eIngi edieflts Green Beans, Vinegar, Garlic, Red Pepper;",
        "category":  "veggies",
        "subcategory":  "Vegetables",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "veggies"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/veggies/eingi-edieflts-green-beans-vinegar-garlic-red-pepper/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "eIngi edieflts Green Beans, Vinegar, Garlic, Red Pepper; from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\veggies\\20240521_120326.jpg"
    },
    {
        "slug":  "megg-v-sugaresa-o-bc-p-erg-eyed-5e-pefs-saf-f-ger-e",
        "title":  "Meggævæ%sugaresa O BC p erg—eyed 5eÅpeFs« saf f •ger e",
        "category":  "veggies",
        "subcategory":  "Vegetables",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "veggies"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/veggies/megg-v-sugaresa-o-bc-p-erg-eyed-5e-pefs-saf-f-ger-e/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "Meggævæ%sugaresa O BC p erg—eyed 5eÅpeFs« saf f •ger e from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\veggies\\20240521_124044.jpg"
    },
    {
        "slug":  "u-iu-rt-tt-atv",
        "title":  "• u•iu rt-•ß\u0027. ; ••ttö • atv.",
        "category":  "veggies",
        "subcategory":  "Vegetables",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "veggies"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/veggies/u-iu-rt-tt-atv/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "• u•iu rt-•ß\u0027. ; ••ttö • atv. from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\veggies\\20240521_124248.jpg"
    },
    {
        "slug":  "nugition",
        "title":  "NuGition",
        "category":  "veggies",
        "subcategory":  "Vegetables",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "veggies"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/veggies/nugition/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "NuGition from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\veggies\\20240521_124402.jpg"
    },
    {
        "slug":  "weedja-v-ea",
        "title":  "weed\u0027ja v*ßea",
        "category":  "veggies",
        "subcategory":  "Vegetables",
        "price":  null,
        "size":  "",
        "type":  "product",
        "tags":  [
                     "veggies"
                 ],
        "featured":  true,
        "images":  [
                       "assets/img/products/veggies/weedja-v-ea/01-front.jpg"
                   ],
        "ingredients":  "Ingredients coming soon.",
        "description":  "weed\u0027ja v*ßea from Katie Bug\u0027s Country Kitchen.",
        "sourceFile":  "C:\\Users\\otisd\\Dev\\katiebugs\\Katie Bug\u0027s\\veggies\\20240521_124843.jpg"
    }
];
  const existing = new Set(window.KB_PRODUCTS.map(product => product.category + "::" + product.slug));

  importedProducts.forEach(product => {
    const key = product.category + "::" + product.slug;
    if (!existing.has(key)) {
      window.KB_PRODUCTS.push(product);
    }
  });
})();
