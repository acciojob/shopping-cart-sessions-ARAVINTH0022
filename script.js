const products = [
  { id: 1, name: "Product 1", price: 10 },
  { id: 2, name: "Product 2", price: 20 },
  { id: 3, name: "Product 3", price: 30 },
  { id: 4, name: "Product 4", price: 40 },
  { id: 5, name: "Product 5", price: 50 },
];

document.addEventListener("DOMContentLoaded", () => {
  const productList = document.getElementById("product-list");
  const cartList = document.getElementById("cart-list");
  const clearCartBtn = document.getElementById("clear-cart-btn");

  // Retrieve cart from sessionStorage or initialize empty array
  let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

  // Render products
  function renderProducts() {
    productList.innerHTML = "";
    products.forEach((product) => {
      const li = document.createElement("li");
      li.innerHTML = `${product.name} - $${product.price} <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>`;
      productList.appendChild(li);
    });

    // Add event listeners to "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
    addToCartButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        const productId = parseInt(e.target.getAttribute("data-id"));
        const selectedProduct = products.find((p) => p.id === productId);
        if (selectedProduct) {
          cart.push(selectedProduct);
          updateCart();
        }
      });
    });
  }

  // Render cart items
  function renderCart() {
    cartList.innerHTML = "";
    cart.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `${item.name} - $${item.price}`;
      cartList.appendChild(li);
    });
  }

  // Update sessionStorage and re-render cart
  function updateCart() {
    sessionStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  }

  // Clear cart event
  clearCartBtn.addEventListener("click", () => {
    cart = [];
    sessionStorage.removeItem("cart");
    renderCart();
  });

  // Initial render
  renderProducts();
  renderCart();
});