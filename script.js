const announcement = document.querySelector(".announcement");
const closeAnnouncement = document.querySelector(".announcement-close");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
const cartDrawer = document.querySelector(".cart-drawer");
const overlay = document.querySelector(".overlay");
const cartItems = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const subtotal = document.querySelector(".subtotal");
let cart = [];

closeAnnouncement.addEventListener("click", () => {
  announcement.style.display = "none";
  nav.style.top = "82px";
});

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
}

document.querySelector('[data-action="cart"]').addEventListener("click", openCart);
document.querySelector(".drawer-close").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", () => {
    cart.push({ name: button.dataset.name, price: Number(button.dataset.price) });
    renderCart();
    openCart();
  });
});

function renderCart() {
  cartCount.textContent = String(cart.length);
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your bag is empty.</p>';
  } else {
    cartItems.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <div><p>${item.name}</p><small>Qty: 1</small></div>
        <strong>$${item.price}</strong>
      </div>
    `).join("");
  }
  subtotal.textContent = `$${cart.reduce((total, item) => total + item.price, 0)}`;
}

document.querySelectorAll(".product-filter button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".product-filter button.active").classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "All" && card.dataset.category !== filter);
    });
  });
});

document.querySelectorAll(".category-strip a").forEach((link) => {
  link.addEventListener("click", () => {
    const category = link.dataset.category;
    const filter = category === "T-Shirts" ? "All" : category;
    const matchingButton = [...document.querySelectorAll(".product-filter button")]
      .find((button) => button.dataset.filter === filter);
    if (matchingButton) matchingButton.click();
  });
});

document.querySelector(".newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector("input");
  document.querySelector(".form-message").textContent = "You're on the list. Welcome to BMD.";
  input.value = "";
});
