// STORAGE KEY
const CART_KEY = "hc_cart";

// GET CART
function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

// SAVE CART
function setCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// ADD TO CART
function addToCart(item) {
  let cart = getCart();

  const existing = cart.find(i => i.id === item.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1
    });
  }

  setCart(cart);
  alert("Item added to cart 🛒");
}

// REMOVE ITEM
function removeFromCart(id) {
  let cart = getCart().filter(i => i.id !== id);
  setCart(cart);
  renderCart();
}

// RENDER CART
function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  if (!cartItems) return;

  const cart = getCart();
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML =
      "<tr><td colspan='5'>Your cart is empty</td></tr>";
    cartTotal.textContent = 0;
    return;
  }

  let total = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    cartItems.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>₹${item.price}</td>
        <td>${item.quantity}</td>
        <td>₹${itemTotal}</td>
        <td>
          <button onclick="removeFromCart('${item.id}')">
            Remove
          </button>
        </td>
      </tr>
    `;
  });

  cartTotal.textContent = total;
}

// PAYMENT DEMO
function proceedToPayment() {
  const cart = getCart();

  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  alert("Payment Successful 🎉 (Demo)");
  localStorage.removeItem(CART_KEY);
  renderCart();
}

// AUTO LOAD
document.addEventListener("DOMContentLoaded", renderCart);