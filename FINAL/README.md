# AUFXKOO Independent Storefront

## Project

This project turns AUFXKOO, a home and kitchen brand that sells on Amazon, into a simple independent storefront concept for U.S. shoppers. It lets visitors browse drinkware and a silicone mold, search and filter products, adjust quantities, and add items to a shopping bag.

The site is a front-end class project. The shopping bag works in the browser, but checkout is not connected to real payments. The contact form displays a confirmation message and does not send email.

## Links

- Live site: [AUFXKOO Storefront](https://yl14154-sudo.github.io/web_dev_homework/FINAL/)
- Design documentation: [AUFXKOO Figma wireframes](https://www.figma.com/design/hk0nzBbyhrvDakPgOwQjiw/AUFXKOO-Ecommerce-Wireframes)
- Presentation: [AUFXKOO project presentation](https://docs.google.com/presentation/d/1ytd1KiMKO3T8It4pcmXi5WMtABb-HwSaT1gp7631NBw/edit)

## Process

I started with the AUFXKOO wireframes, brand direction, and product images. I built the page structure in HTML, then used CSS for the warm visual style, product cards, navigation, shopping bag panel, and responsive layout. In JavaScript, I stored product details in an array of objects and used the DOM to display and filter the products. I added search, category filters, quantity controls, and a shopping bag saved with `localStorage`. Small GSAP animations add movement to the hero and story sections. I then put the site and its image files in the `FINAL` folder and published it with GitHub Pages.

## Source Code: Quantity and Shopping Bag

This is the code I explain in my presentation. It handles quantity buttons on product cards, opens the shopping bag, and updates quantities inside the bag.

```js
function changeProductQuantity(event, product) {
  var action = event.target.getAttribute("data-step");
  if (!action) return;
  if (action === "plus" && product.quantity < product.stock) product.quantity += 1;
  if (action === "minus" && product.quantity > 1) product.quantity -= 1;
  document.querySelector("#quantity-" + product.id).textContent = product.quantity;
}

function openCart() {
  document.querySelector("#cartPanel").classList.add("open");
  document.querySelector("#cartShade").classList.add("open");
  document.querySelector("#cartPanel").setAttribute("aria-hidden", "false");
  document.querySelector("#cartButton").setAttribute("aria-expanded", "true");
}

function changeCart(event) {
  var action = event.target.getAttribute("data-cart-action");
  if (!action) return;
  var id = Number(event.target.getAttribute("data-id"));
  var product;
  var i;
  for (i = 0; i < products.length; i++) if (products[i].id === id) product = products[i];
  for (i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      if (action === "plus" && product.stock > 0) {
        cart[i].quantity += 1;
        product.stock -= 1;
      }
      if (action === "minus") {
        cart[i].quantity -= 1;
        product.stock += 1;
      }
    }
  }
  var remaining = [];
  for (i = 0; i < cart.length; i++) if (cart[i].quantity > 0) remaining.push(cart[i]);
  cart = remaining;
  saveCart();
  updateCart();
  showProducts();
}
```

`changeProductQuantity()` reads which button was clicked and changes the selected product's quantity, while preventing it from going below one or above the available stock. `openCart()` adds the `open` class so the bag panel and its background shade appear. `changeCart()` finds the product by its ID, changes the bag quantity, returns stock when an item is removed, and rebuilds the cart without items whose quantity reached zero. It then saves the cart and refreshes the page displays.

## Issues

At first, clicking “Add to bag” updated the bag count, but the bag panel stayed closed. I fixed this by calling `openCart()` after adding the product and updating the cart. I also had to keep the product quantity, available stock, and bag quantity in sync when a visitor used the plus and minus buttons.

## What I Learned

- Structuring a page with HTML and linking separate CSS and JavaScript files.
- Using CSS variables, the box model, Flexbox, Grid, and media queries to style a responsive storefront.
- Storing products as JavaScript objects in an array and displaying them with DOM methods.
- Responding to clicks and text input with event listeners, and using product IDs to update the right item.
- Saving and restoring shopping bag data with `localStorage`.

## Next Steps

With more time and tools, I would add fuller product specifications and more product photos, connect a backend for real inventory, and build a secure checkout so customers can complete purchases.
