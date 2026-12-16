document.addEventListener("DOMContentLoaded", () => {
  // Cart state array
  const cart = [];

  const cartBadge = document.getElementById("cartBadge");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotal = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBody = document.getElementById("cartToastBody");
  const cartToast = new bootstrap.Toast(toastEl, { delay: 2500 });

  // Render cart items and update navbar badge + modal total
  function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartBadge.textContent = totalCount;
    cartTotal.textContent = `RM ${totalPrice.toFixed(2)}`;

    if (cart.length === 0) {
      cartItemsList.innerHTML =
        '<li class="list-group-item text-muted text-center py-4">Your cart is currently empty.</li>';
      return;
    }

    cartItemsList.innerHTML = cart
      .map(
        (item) => `
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <span class="fw-semibold">${item.name}</span>
            <small class="d-block text-muted">RM ${item.price.toFixed(2)} &times; ${item.qty}</small>
          </div>
          <span class="fw-bold">RM ${(item.price * item.qty).toFixed(2)}</span>
        </li>`
      )
      .join("");
  }

  // Attach click handlers to all "Add to Cart" buttons
  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price"));

      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      updateCartUI();

      // Show confirmation toast
      toastBody.textContent = `Added "${name}" to your cart.`;
      cartToast.show();
    });
  });

  // Clear Cart button in modal
  clearCartBtn.addEventListener("click", () => {
    cart.length = 0;
    updateCartUI();
  });

  // Checkout button confirmation toast
  checkoutBtn.addEventListener("click", () => {
    if (cart.length > 0) {
      toastBody.textContent = "Order placed! Thank you for shopping at TechZone.";
      cart.length = 0;
      updateCartUI();
      cartToast.show();
    }
  });

  // Update active navigation link on click & collapse mobile navbar
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navCollapse = document.getElementById("menu");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");

      if (navCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  // Contact form Bootstrap validation
  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.checkValidity()) {
      event.stopPropagation();
      contactForm.classList.add("was-validated");
    } else {
      contactForm.classList.remove("was-validated");
      contactForm.reset();
      contactSuccess.classList.remove("d-none");
    }
  });
});