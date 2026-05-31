// Splash screen
const splash = document.getElementById("splash");
const splashBox = document.querySelector(".splash-box");

splashBox.addEventListener("click", () => {
  splash.style.opacity = "0";
  splash.style.pointerEvents = "none";

  setTimeout(() => {
    splash.style.display = "none";
  }, 800);
});

// Active navbar links on click
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});

// Product filter
const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-item");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    products.forEach(product => {
      const category = product.getAttribute("data-category");

      if (filter === "all" || category === filter) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  });
});

// Product details
const detailsButtons = document.querySelectorAll(".details-btn");

const detailName = document.getElementById("detailName");
const detailDesc = document.getElementById("detailDesc");
const detailClub = document.getElementById("detailClub");
const detailPrice = document.getElementById("detailPrice");

detailsButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    detailName.textContent = btn.dataset.name;
    detailDesc.textContent = btn.dataset.desc;
    detailClub.textContent = btn.dataset.club;
    detailPrice.textContent = btn.dataset.price;
  });
});

// Cart counter
let cartCount = 0;
const cartCountElement = document.getElementById("cartCount");
const addCartButtons = document.querySelectorAll(".add-cart");

addCartButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    cartCount++;
    cartCountElement.textContent = cartCount;
    btn.textContent = "Added";
    setTimeout(() => {
      btn.textContent = "Add Cart";
    }, 900);
  });
});

// Reveal on scroll
const revealElements = document.querySelectorAll(".service-card, .product-card, .details-box, .about-box, .review-card, .contact-form, .orders-panel");

revealElements.forEach(el => el.classList.add("reveal"));

function revealOnScroll() {
  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const trigger = window.innerHeight / 1.15;

    if (top < trigger) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Contact CRUD with localStorage
let orders = JSON.parse(localStorage.getItem("footballOrders")) || [];
let editIndex = null;

const orderForm = document.getElementById("orderForm");
const customerName = document.getElementById("customerName");
const customerEmail = document.getElementById("customerEmail");
const customerProduct = document.getElementById("customerProduct");
const customerMessage = document.getElementById("customerMessage");
const searchOrder = document.getElementById("searchOrder");
const ordersList = document.getElementById("ordersList");

orderForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const order = {
    name: customerName.value.trim(),
    email: customerEmail.value.trim(),
    product: customerProduct.value.trim(),
    message: customerMessage.value.trim()
  };

  if (editIndex === null) {
    orders.push(order);
  } else {
    orders[editIndex] = order;
    editIndex = null;
  }

  saveOrders();
  renderOrders();
  orderForm.reset();
});

searchOrder.addEventListener("input", renderOrders);

function saveOrders() {
  localStorage.setItem("footballOrders", JSON.stringify(orders));
}

function renderOrders() {
  ordersList.innerHTML = "";

  const searchValue = searchOrder.value.toLowerCase();

  orders.forEach((order, index) => {
    const text = `${order.name} ${order.email} ${order.product} ${order.message}`.toLowerCase();

    if (!text.includes(searchValue)) return;

    const li = document.createElement("li");

    li.innerHTML = `
      <div>
        <strong>${order.name}</strong><br>
        <span>${order.email}</span><br>
        <small>${order.product}</small><br>
        <small>${order.message}</small>
      </div>

      <div class="order-actions">
        <button class="edit-btn" onclick="editOrder(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteOrder(${index})">Delete</button>
      </div>
    `;

    ordersList.appendChild(li);
  });
}

function editOrder(index) {
  customerName.value = orders[index].name;
  customerEmail.value = orders[index].email;
  customerProduct.value = orders[index].product;
  customerMessage.value = orders[index].message;
  editIndex = index;

  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

function deleteOrder(index) {
  orders.splice(index, 1);
  saveOrders();
  renderOrders();
}

renderOrders();
