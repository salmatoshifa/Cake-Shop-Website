// ================= CART SETUP =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartList = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("total");

// ================= ADD TO CART =================
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM loaded, setting up cart...");
  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      console.log("Add to cart clicked for:", btn.dataset.name);
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price);

      const existingItem = cart.find(item => item.name === name);

      if (existingItem) {
        existingItem.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      saveCart();
      renderCart();
    });
  });

  // Checkout button event
  const checkoutBtn = document.getElementById("checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
      }
      window.location.href = "payment.html";
    });
  }

  // ================= LOAD CART ON REFRESH =================
  renderCart();
});

// ================= RENDER CART =================
function renderCart() {
  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ₹${item.price} × ${item.qty}
      <button onclick="increaseQty(${index})">+</button>
      <button onclick="decreaseQty(${index})">−</button>
      <button onclick="removeItem(${index})">❌</button>
    `;
    cartList.appendChild(li);
  });

  totalPriceEl.textContent = total;
}

// ================= CART ACTIONS =================
function increaseQty(index) {
  cart[index].qty++;
  saveCart();
  renderCart();
}

function decreaseQty(index) {
  if (cart[index].qty > 1) {
    cart[index].qty--;
  } else {
    cart.splice(index, 1);
  }
  saveCart();
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

// ================= SAVE CART =================
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Checkout button event
document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  window.location.href = "payment.html";
});

// Payment page functionality
if (window.location.pathname.includes("payment.html")) {
  const paymentCartItems = document.getElementById("payment-cart-items");
  const paymentTotal = document.getElementById("payment-total");

  function renderPaymentCart() {
    paymentCartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
      total += item.price * item.qty;
      const li = document.createElement("li");
      li.textContent = `${item.name} - ₹${item.price} × ${item.qty}`;
      paymentCartItems.appendChild(li);
    });

    paymentTotal.textContent = total;
  }

  renderPaymentCart();

  document.getElementById("pay-btn").addEventListener("click", () => {
    const cardNumber = document.getElementById("card-number").value;
    const expiry = document.getElementById("expiry").value;
    const cvv = document.getElementById("cvv").value;
    const cardName = document.getElementById("card-name").value;

    if (!cardNumber || !expiry || !cvv || !cardName) {
      alert("Please fill in all payment details.");
      return;
    }

    // Simulate payment processing
    alert("Processing payment...");
    setTimeout(() => {
      alert("Payment successful!");
      cart = [];
      localStorage.setItem("cart", JSON.stringify(cart));
      window.location.href = "order-success.html";
    }, 2000);
  });
}

// ================= LOAD CART ON REFRESH =================
renderCart();
