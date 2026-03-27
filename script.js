// ----------------------------
// BLUE STORE SHOPPING WEBSITE
// ----------------------------

const CART_KEY = "blueStoreCart";

// LOAD CART
function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

// SAVE CART
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// UPDATE CART COUNT
function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((total, item) => total + item.quantity, 0);

  const cartCounts = document.querySelectorAll(".cart-count");
  cartCounts.forEach((el) => {
    el.textContent = count;
  });
}

// ADD PRODUCT TO CART
function addToCart(productName, price, image) {
  let cart = getCart();

  const existingProduct = cart.find((item) => item.name === productName);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({
      name: productName,
      price: price,
      image: image,
      quantity: 1,
    });
  }

  saveCart(cart);
  updateCartCount();
  alert(productName + " added to cart!");
}

// SETUP ADD TO CART BUTTONS
function setupAddToCartButtons() {
  const buttons = document.querySelectorAll(".small-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      if (!button.closest(".cart-page")) {
        e.preventDefault();

        const productCard = button.closest(".col-4");
        if (!productCard) return;

        const name = productCard.querySelector("h4").textContent;
        const priceText = productCard
          .querySelector("p")
          .textContent.replace("$", "");
        const price = parseFloat(priceText);
        const image = productCard.querySelector("img").getAttribute("src");

        addToCart(name, price, image);
      }
    });
  });
}

// DISPLAY CART ITEMS
function displayCartItems() {
  const cartTable = document.querySelector(".cart-page table");
  const totalPriceBox = document.querySelector(".total-price table");

  if (!cartTable || !totalPriceBox) return;

  const cart = getCart();

  cartTable.innerHTML = `
    <tr>
      <th>Product</th>
      <th>Quantity</th>
      <th>Subtotal</th>
    </tr>
  `;

  let subtotal = 0;

  cart.forEach((item, index) => {
    const itemSubtotal = item.price * item.quantity;
    subtotal += itemSubtotal;

    cartTable.innerHTML += `
      <tr>
        <td>
          <div class="cart-info">
            <img src="${item.image}" alt="${item.name}" />
            <div>
              <p>${item.name}</p>
              <small>Price: $${item.price.toFixed(2)}</small>
              <br />
              <a href="#" class="remove-item" data-index="${index}">Remove</a>
            </div>
          </div>
        </td>
        <td><input type="number" min="1" value="${item.quantity}" class="quantity-input" data-index="${index}" /></td>
        <td>$${itemSubtotal.toFixed(2)}</td>
      </tr>
    `;
  });

  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  totalPriceBox.innerHTML = `
    <tr>
      <td>Subtotal</td>
      <td>$${subtotal.toFixed(2)}</td>
    </tr>
    <tr>
      <td>Tax (10%)</td>
      <td>$${tax.toFixed(2)}</td>
    </tr>
    <tr>
      <td>Total</td>
      <td>$${total.toFixed(2)}</td>
    </tr>
  `;

  setupRemoveButtons();
  setupQuantityInputs();
}

// REMOVE ITEM
function setupRemoveButtons() {
  const removeButtons = document.querySelectorAll(".remove-item");

  removeButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();

      let cart = getCart();
      const index = button.dataset.index;

      cart.splice(index, 1);
      saveCart(cart);
      displayCartItems();
      updateCartCount();
    });
  });
}

// UPDATE QUANTITY
function setupQuantityInputs() {
  const quantityInputs = document.querySelectorAll(".quantity-input");

  quantityInputs.forEach((input) => {
    input.addEventListener("change", function () {
      let cart = getCart();
      const index = input.dataset.index;
      const newQuantity = parseInt(input.value);

      if (newQuantity < 1 || isNaN(newQuantity)) {
        input.value = 1;
        cart[index].quantity = 1;
      } else {
        cart[index].quantity = newQuantity;
      }

      saveCart(cart);
      displayCartItems();
      updateCartCount();
    });
  });
}

// SEARCH PRODUCTS
function setupSearch() {
  const searchInputs = document.querySelectorAll(".search-box input");

  searchInputs.forEach((searchInput) => {
    searchInput.addEventListener("keyup", function () {
      const filter = searchInput.value.toLowerCase();
      const products = document.querySelectorAll(".col-4");

      products.forEach((product) => {
        const productName =
          product.querySelector("h4")?.textContent.toLowerCase() || "";

        if (productName.includes(filter)) {
          product.style.display = "block";
        } else {
          product.style.display = "none";
        }
      });
    });
  });
}

// ACCOUNT FORM VALIDATION
function setupAccountForms() {
  const forms = document.querySelectorAll(".form-container form");

  if (forms.length === 0) return;

  // LOGIN FORM
  forms[0].addEventListener("submit", function (e) {
    e.preventDefault();

    const username = forms[0].querySelector('input[type="text"]').value.trim();
    const password = forms[0]
      .querySelector('input[type="password"]')
      .value.trim();

    if (username === "" || password === "") {
      alert("Please fill in all login fields.");
    } else {
      alert("Login successful (demo only)!");
      forms[0].reset();
    }
  });

  // REGISTER FORM
  if (forms[1]) {
    forms[1].addEventListener("submit", function (e) {
      e.preventDefault();

      const username = forms[1]
        .querySelector('input[type="text"]')
        .value.trim();
      const email = forms[1].querySelector('input[type="email"]').value.trim();
      const password = forms[1]
        .querySelector('input[type="password"]')
        .value.trim();

      if (username === "" || email === "" || password === "") {
        alert("Please fill in all registration fields.");
      } else {
        alert("Registration successful (demo only)!");
        forms[1].reset();
      }
    });
  }
}

// RUN ALL
document.addEventListener("DOMContentLoaded", function () {
  updateCartCount();
  setupAddToCartButtons();
  displayCartItems();
  setupSearch();
  setupAccountForms();
});
