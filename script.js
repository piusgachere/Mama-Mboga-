/* ══════════════════════════════════════════
   Mama Mboga – JavaScript
   File: script.js
   Linked from: index.html
══════════════════════════════════════════ */

// ── CART STATE ──────────────────────────
const cart = {};
let deliveryCost = 0;

// ── ADD ITEM TO CART ─────────────────────
function addToCart(name, price) {
  if (cart[name]) {
    cart[name].qty++;
  } else {
    cart[name] = { price: price, qty: 1 };
  }
  renderCart();
  showToast(name + " added to cart!");
}

// ── RENDER CART SUMMARY ──────────────────
function renderCart() {
  const container = document.getElementById("cartItems");
  const keys = Object.keys(cart);

  if (keys.length === 0) {
    container.innerHTML =
      '<div style="color:rgba(255,255,255,0.4);font-size:0.9rem;text-align:center;padding:20px 0;">No items yet. Click + on vegetables to add them.</div>';
    document.getElementById("subtotal").textContent = "KES 0";
    document.getElementById("totalPrice").textContent = "KES 0";
    return;
  }

  let subtotal = 0;
  let html = "";

  keys.forEach(function (name) {
    const item = cart[name];
    const lineTotal = item.price * item.qty;
    subtotal += lineTotal;
    html +=
      '<div class="summary-item">' +
      "<span>" +
      name +
      " &times; " +
      item.qty +
      "</span>" +
      "<span>KES " +
      lineTotal +
      "</span>" +
      "</div>";
  });

  container.innerHTML = html;
  document.getElementById("subtotal").textContent = "KES " + subtotal;

  const grandTotal = subtotal + deliveryCost;
  document.getElementById("totalPrice").textContent = "KES " + grandTotal;
}

// ── UPDATE DELIVERY FEE ──────────────────
function updateDelivery() {
  const val = document.getElementById("zone").value;
  deliveryCost = val ? parseInt(val, 10) : 0;
  document.getElementById("deliveryFee").textContent = val
    ? "KES " + val
    : "KES —";
  renderCart();
}

// ── FILTER VEGETABLES BY CATEGORY ────────
function filterVeg(btn, cat) {
  // Remove active class from all tabs
  document.querySelectorAll(".filter-tab").forEach(function (b) {
    b.classList.remove("active");
  });
  // Set active on clicked tab
  btn.classList.add("active");

  // Show/hide vegetable cards
  document.querySelectorAll(".veg-item").forEach(function (item) {
    if (cat === "all" || item.dataset.cat === cat) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

// ── PLACE ORDER ──────────────────────────
function placeOrder() {
  const name = document.getElementById("fname").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const zone = document.getElementById("zone").value;
  const payment = document.getElementById("payment").value;

  // Validate required fields
  if (!name || !phone || !address || !zone || !payment) {
    const toast = document.getElementById("toast");
    toast.style.background = "#b71c1c";
    showToast("Please fill in all required fields!");
    setTimeout(function () {
      toast.style.background = "";
    }, 3000);
    return;
  }

  // Success
  showToast("Order placed! We will call you shortly 🎉");

  // Clear form fields after a short delay
  setTimeout(function () {
    document.getElementById("fname").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("address").value = "";
    document.getElementById("vegOrder").value = "";
  }, 2000);
}

// ── SHOW TOAST NOTIFICATION ───────────────
function showToast(msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toastMsg").textContent = msg;
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 3200);
}

// ── SCROLL TO ORDER SECTION ───────────────
function scrollToOrder() {
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}
