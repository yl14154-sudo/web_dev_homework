var products = [
  {
    id: 1,
    name: "Ribbed Glass Tumblers",
    category: "Drinkware",
    detail: "13 oz · Set of 4",
    price: 15.99,
    image: "assets/citrus-tumblers.png",
    alt: "Ribbed tumblers with citrus drinks",
    stock: 12,
    quantity: 1
  },
  {
    id: 2,
    name: "Lidded Glass Tumblers",
    category: "Drinkware",
    detail: "20 oz · Set of 4",
    price: 24.99,
    image: "assets/jewel-tumblers.png",
    alt: "Textured tumblers with wooden lids and straws",
    stock: 8,
    quantity: 1
  },
  {
    id: 3,
    name: "Vintage Ribbed Glassware",
    category: "Drinkware",
    detail: "12 oz + 14 oz · Set of 8",
    price: 32.99,
    image: "assets/tumbler-coffee.png",
    alt: "Ribbed glassware for everyday drinks",
    stock: 6,
    quantity: 1
  },
  {
    id: 4,
    name: "Strawberry Silicone Mold",
    category: "Kitchen",
    detail: "Strawberry-shaped cavities",
    price: 6.99,
    image: "assets/strawberry-mold.png",
    alt: "Pink silicone strawberry mold",
    stock: 8,
    quantity: 1
  }
];

var cart = JSON.parse(localStorage.getItem("aufxkooCart")) || [];
var activeFilter = "All";
var productGrid = document.querySelector("#productGrid");

for (var i = 0; i < products.length; i++) {
  for (var j = 0; j < cart.length; j++) {
    if (products[i].id === cart[j].id) products[i].stock = Math.max(0, products[i].stock - cart[j].quantity);
  }
}

function makeProductCard(product) {
  var price = "$" + product.price.toFixed(2);
  var disabled = product.stock === 0 ? "disabled" : "";
  return '<article class="product-card">' +
    '<div class="product-image"><img src="' + product.image + '" alt="' + product.alt + '">' +
    '<span class="product-category">' + product.category + '</span></div>' +
    '<div class="product-info"><div class="product-title-row">' +
    '<h3 class="product-title">' + product.name + '</h3>' +
    '<span class="product-price">' + price + '</span></div>' +
    '<p class="product-detail">' + product.detail + '</p>' +
    '<div class="quantity-control">' +
    '<button type="button" data-step="minus" data-id="' + product.id + '" aria-label="Decrease quantity">−</button>' +
    '<span id="quantity-' + product.id + '">' + product.quantity + '</span>' +
    '<button type="button" data-step="plus" data-id="' + product.id + '" aria-label="Increase quantity">+</button></div>' +
    '<button class="button button-dark add-button" type="button" data-add="' + product.id + '" ' + disabled + '>Add to bag</button>' +
    '</div></article>';
}

function showProducts() {
  var query = document.querySelector("#searchInput").value.toLowerCase();
  var visibleProducts = [];
  var i;
  for (i = 0; i < products.length; i++) {
    var words = (products[i].name + " " + products[i].category + " " + products[i].detail).toLowerCase();
    if ((activeFilter === "All" || products[i].category === activeFilter) && words.indexOf(query) !== -1) visibleProducts.push(products[i]);
  }
  productGrid.innerHTML = "";
  if (visibleProducts.length === 0) productGrid.innerHTML = '<p class="no-results">No products found. Try another search.</p>';
  for (i = 0; i < visibleProducts.length; i++) productGrid.innerHTML += makeProductCard(visibleProducts[i]);
}

function saveCart() {
  localStorage.setItem("aufxkooCart", JSON.stringify(cart));
}

function updateCart() {
  var count = 0;
  var subtotal = 0;
  var html = "";
  var i;
  for (i = 0; i < cart.length; i++) {
    count += cart[i].quantity;
    subtotal += cart[i].price * cart[i].quantity;
    html += '<div class="cart-line"><span>' + cart[i].name + '</span>' +
      '<span class="cart-line-controls">' +
      '<button type="button" data-cart-action="minus" data-id="' + cart[i].id + '" aria-label="Decrease quantity">−</button>' +
      cart[i].quantity +
      '<button type="button" data-cart-action="plus" data-id="' + cart[i].id + '" aria-label="Increase quantity">+</button>' +
      '<strong>$' + (cart[i].price * cart[i].quantity).toFixed(2) + '</strong>' +
      '</span></div>';
  }
  document.querySelector("#cartCount").textContent = count;
  document.querySelector("#panelCount").textContent = "(" + count + ")";
  document.querySelector("#cartSubtotal").textContent = "$" + subtotal.toFixed(2);
  document.querySelector("#cartItems").innerHTML = html || '<p class="empty-cart">Your bag is empty.</p>';
}

function addToCart(product) {
  if (!product || product.stock < 1) return;
  var quantity = product.quantity || 1;
  if (quantity > product.stock) quantity = product.stock;
  var found = false;
  var i;
  for (i = 0; i < cart.length; i++) {
    if (cart[i].id === product.id) {
      cart[i].quantity += quantity;
      found = true;
    }
  }
  if (!found) cart.push({ id: product.id, name: product.name, price: product.price, quantity: quantity });
  product.stock -= quantity;
  product.quantity = 1;
  saveCart();
  updateCart();
  showProducts();
  openCart();
}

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

function setupEvents() {
  document.querySelector("#mobileMenuButton").addEventListener("click", function () {
    var nav = document.querySelector("#mainNav");
    nav.classList.toggle("open");
    this.setAttribute("aria-expanded", nav.classList.contains("open"));
  });
  document.querySelector("#searchForm").addEventListener("submit", function (event) {
    event.preventDefault();
    document.querySelector("#shop").scrollIntoView();
  });
  document.querySelector("#searchInput").addEventListener("input", showProducts);
  document.querySelector("#productGrid").addEventListener("click", function (event) {
    var id = Number(event.target.getAttribute("data-add"));
    if (event.target.hasAttribute("data-step")) id = Number(event.target.getAttribute("data-id"));
    var i;
    for (i = 0; i < products.length; i++) {
      if (products[i].id === id) {
        if (event.target.hasAttribute("data-add")) addToCart(products[i]);
        if (event.target.hasAttribute("data-step")) changeProductQuantity(event, products[i]);
      }
    }
  });
  var filterButtons = document.querySelectorAll(".filter-button");
  var i;
  for (i = 0; i < filterButtons.length; i++) filterButtons[i].addEventListener("click", function () {
    activeFilter = this.getAttribute("data-filter");
    var buttons = document.querySelectorAll(".filter-button");
    var j;
    for (j = 0; j < buttons.length; j++) buttons[j].classList.remove("active");
    this.classList.add("active");
    showProducts();
  });
  document.querySelector("#cartButton").addEventListener("click", openCart);
  function closeCart() {
    document.querySelector("#cartPanel").classList.remove("open");
    document.querySelector("#cartShade").classList.remove("open");
    document.querySelector("#cartPanel").setAttribute("aria-hidden", "true");
    document.querySelector("#cartButton").setAttribute("aria-expanded", "false");
  }
  document.querySelector("#closeCart").addEventListener("click", closeCart);
  document.querySelector("#cartShade").addEventListener("click", closeCart);
  document.querySelector("#cartItems").addEventListener("click", changeCart);
  var navLinks = document.querySelectorAll("#mainNav a");
  for (i = 0; i < navLinks.length; i++) navLinks[i].addEventListener("click", function () {
    document.querySelector("#mainNav").classList.remove("open");
    document.querySelector("#mobileMenuButton").setAttribute("aria-expanded", "false");
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeCart();
    }
  });
  document.querySelector("#contactForm").addEventListener("submit", function (event) {
    event.preventDefault();
    document.querySelector("#contactMessage").textContent = "Thanks for your message. This demo form does not send email.";
    this.reset();
  });
}

function setupAnimations() {
  if (!window.gsap) return;
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  gsap.from(".home-hero .hero-copy", { opacity: 0, y: 18, duration: 0.7 });
  gsap.from(".home-hero .hero-photo", { opacity: 0, y: 18, duration: 0.7, delay: 0.15 });
  gsap.from(".story-section", { opacity: 0, y: 18, duration: 0.6, scrollTrigger: { trigger: ".story-section", start: "top 85%" } });
}

setupEvents();
showProducts();
updateCart();
setupAnimations();
