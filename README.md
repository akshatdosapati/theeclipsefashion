# Eclipse Fashion Website
Responsive multi-page ecommerce front-end built with HTML, CSS and vanilla JavaScript.

## Pages
Home, Shop, Collections, Product detail, Bag/Cart, About, Contact, Shipping and Returns.

## Language balance
HTML owns page structure/content; CSS owns visual design, responsive layouts and animation; JavaScript owns product data, filtering, search, hover/parallax interactions and demo cart state.

## Preview
Open `index.html` or run with VS Code Live Server. Keep the folder structure intact when deploying to GitHub Pages.

## Before launch
- Replace sample catalogue entries in `products.js` with real SKU names, prices, descriptions, sizes and individual product photos.
- Campaign/lookbook images supplied earlier are included in `assets`; some are composites, used as editorial placeholders rather than isolated product shots.
- Replace `hello@theeclipsefashion.com` in `main.js` with the working support email.
- Verify shipping, COD and returns wording and review Indian consumer law compliance.
- Cart uses localStorage for demo purposes only. It does not process payments, create orders, calculate shipping or send customer data to a server. Connect a secure backend and payment gateway before accepting real orders.
- Fonts load from Google Fonts; system fallbacks are included.


## Latest interaction updates
- Home hero is now an overlapping editorial postcard collage inspired by the supplied Olya Black screenshot. Cards drift at different depths with pointer movement and lift/scale on hover.
- The collage cards and collection panels link to individual product pages.
- Quick-add now routes to the product page so customers must select a size before adding to bag.
- Cart checkout offers Instagram DM or email order enquiry. Update `ECLIPSE_ORDER_CONFIG` near the top of the order handoff section in `main.js` with the real Instagram profile URL and customer-support email.
- The custom cursor only hides the native cursor after it has initialized, and returns the native cursor when the pointer leaves the browser window. It is disabled on touch screens and when reduced motion is requested.
- This is still an order-enquiry flow, not an online payment gateway or automatic order management system.


## Latest requested updates
- Homepage category grid now links to Hoodies, Oversized Tees and Sweatshirts via the existing shop category filters.
- Removed the "Built for the rush" hero headline while retaining the Explore Collection CTA and scroll-down prompt.
- Custom cursor and scroll progress elements are present on every HTML page.
- Checkout is email-only and sends the order summary to fashion.eclipse.co@gmail.com; Instagram is no longer an order-placement option.
- Instagram profile link is included in the footer across the site: https://www.instagram.com/eclipse.clothing.co/
- About Us and Contact Us pages are included as `about.html` and `contact.html`.


## Actual product catalogue added
- 6 hoodies at ₹1,400 each.
- 3 sweatshirts at ₹999 each.
- Oversized tees remain marked Coming Soon.
- Product pages use the exact uploaded product photos supplied in this conversation; no generated or stock substitutes are used.
- The F1 Waffle-Knit Raglan Tee currently has one supplied product image, so its gallery displays that single image until a second view is provided.
- Size options currently shown are S, M, L and XL as a temporary standard set; confirm exact available sizes before accepting orders.
