let cart = [];

const productList = document.getElementById("product-list");
const cartContainer = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("total-price");
const countVal = document.getElementById("count-val");

function renderProducts() {
  productList.innerHTML = products
    .map((product) => {
      const isInCart = cart.find((item) => item.id === product.id);

      let btnText = "Add to Cart";
      let btnDisabled = false;

      if (!product.isAvailable) {
        btnText = "Out of Stock";
        btnDisabled = true;
      } else if (isInCart) {
        btnText = "Already in Cart";
        btnDisabled = true;
      }

      return `
            <div class="product-card ${!product.isAvailable ? "out-of-stock" : ""}">
                <div class="img">${product.emoji}</div>
                <h3>${product.name}</h3>
                <p>$${product.price}</p>
                <button 
                    onclick="addToCart(${product.id})" 
                    ${btnDisabled ? "disabled" : ""}>
                    ${btnText}
                </button>
            </div>
        `;
    })
    .join("");
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  if (product && product.isAvailable) {
    cart.push({ ...product, quantity: 1 });
    updateUI();
  }
}

function updateQuantity(id, change) {
  const item = cart.find((i) => i.id === id);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(id);
    } else {
      updateUI();
    }
  }
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateUI();
}

function clearCart() {
  cart = [];
  updateUI();
}

function updateUI() {
  renderCart();
  renderProducts();
}

function renderCart() {
  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    totalPriceEl.innerText = "0.00";
    countVal.innerText = "0";
    return;
  }

  let total = 0;
  let itemsCount = 0;

  cartContainer.innerHTML = cart
    .map((item) => {
      const subtotal = item.price * item.quantity;
      total += subtotal;
      itemsCount += item.quantity;
      return `
            <div class="cart-item">
                <span><strong>${item.name}</strong> ($${item.price})</span>
                <div class="cart-controls">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    <span>Subtotal: $${subtotal}</span>
                </div>
            </div>
        `;
    })
    .join("");

  totalPriceEl.innerText = total.toFixed(2);
  countVal.innerText = itemsCount;
}

document.getElementById("clear-cart").addEventListener("click", clearCart);
renderProducts();
renderCart();
