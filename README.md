# Katie Bug's Country Kitchen

Static storefront mockup for Katie Bug's Country Kitchen.

## Pages included

- Home
- Shop All
- Jams & Jellies
- Pickles & Relishes
- Dressings & Sauces
- Baking Mixes
- Gift Sets
- Product Detail Template
- About Us
- Recipes
- Our Store
- Contact

## How to preview

Open `index.html` in your browser.

## Important Shopify planning note

Do not manually create 2,000 HTML product pages.

Use:

- Shopify Products for individual items
- Shopify Collections for categories
- Shopify product images for each item
- Shopify product handles for clean URLs
- Shopify CSV import/export for bulk catalog work
- Shopify Storefront API later for live product data, cart, and checkout

## Recommended image organization before Shopify import

Use a clean structure like this:

assets/img/raw-product-photos/
  jams-jellies/
    strawberry-jam/
      01-front.jpg
      02-back-label.jpg
      03-lifestyle.jpg
    blackberry-jam/
      01-front.jpg
      02-back-label.jpg
      03-lifestyle.jpg
  pickles-relishes/
    dill-pickles/
      01-front.jpg
      02-back-label.jpg
      03-lifestyle.jpg
  dressings-sauces/
    vidalia-onion-dressing/
      01-front.jpg
      02-back-label.jpg
      03-lifestyle.jpg

## Product naming rules

Use simple lowercase handles:

- strawberry-jam
- blackberry-jam
- dill-pickles
- bread-butter-pickles
- vidalia-onion-dressing

The handle should match the future Shopify product handle.

## Next build phase

1. Replace placeholder icons with real product photos.
2. Build a product CSV template.
3. Import products into Shopify.
4. Connect this front end to Shopify Storefront API.
5. Replace local mock data with live Shopify product data.
