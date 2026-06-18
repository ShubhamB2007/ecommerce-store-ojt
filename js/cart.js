/* =========================================================
   WC26 STORE — cart.js
   Shared cart logic used on EVERY page (navbar badge needs it
   too). The cart is stored in localStorage as a simple array
   of objects: [{ id: 1, qty: 2 }, { id: 4, qty: 1 }]

   We only store the product id + quantity here. The actual
   product info (name, price, image...) always comes from the
   PRODUCTS array in data.js, so data.js must be loaded BEFORE
   this file on every page.
   ========================================================= */

const CART_KEY = "wc26_cart";

// Get the cart array from localStorage (or an empty array if none yet)
function getCart() {
  const cartData = localStorage.getItem(CART_KEY);
  return cartData ? JSON.parse(cartData) : [];
}

// Save the cart array back into localStorage
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Add a product to the cart (or increase its quantity if it's already in there)
function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.qty += qty;
  } else {
    cart.push({ id: productId, qty: qty });
  }

  saveCart(cart);
  updateCartBadge();
}

// Remove a product completely from the cart
function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  updateCartBadge();
}

// Change the quantity of a product already in the cart
function updateCartQty(productId, newQty) {
  const cart = getCart();
  const item = cart.find(item => item.id === productId);

  if (item) {
    if (newQty < 1) {
      removeFromCart(productId);
      return;
    }
    item.qty = newQty;
    saveCart(cart);
  }
  updateCartBadge();
}

// 👉 Empty the entire cart (used during checkout)
function clearCart() {
  localStorage.removeItem(CART_KEY); // Deep cleans the localStorage key
  updateCartBadge();
}

// How many total items are in the cart (sum of quantities)
function getCartCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.qty, 0);
}

// Total price of everything in the cart
function getCartTotal() {
  const cart = getCart();
  let total = 0;

  cart.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (product) {
      total += product.price * item.qty;
    }
  });

  return total;
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (badge) {
    badge.textContent = getCartCount();
  }
}

// 👉 Alias mapper function so cart.html can call either naming style safely
function updateNavCartCount() {
  updateCartBadge();
}

// 🚀 ADD THIS GLOBAL CHECKOUT HANDLER AT THE BOTTOM OF CART.JS
window.handleCheckout = function() {
  // 1. Check if the cart is already empty before proceeding
  const cart = getCart();
  if (cart.length === 0) {
    alert("Your cart is already empty!");
    return;
  }

  // 2. Alert the user
  alert("🎉 Thank you for your purchase! Your order has been placed successfully.");
  
  // 3. Clear the cart using your existing function
  clearCart();

  // 4. If we are on the cart page, re-render it so the screen updates immediately
  if (typeof renderCartPage === 'function') {
    renderCartPage();
  }
};

// Run this on every page load so the badge is always correct
document.addEventListener("DOMContentLoaded", updateCartBadge);