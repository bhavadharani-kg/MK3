const products = [
  {
    id: 1,
    name: "Elegant Purple Dress",
    category: "Women",
    price: 2499,
    oldPrice: 3299,
    badge: "NEW",
    description: "Elegant statement dress for special occasions.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 2,
    name: "Classic Streetwear Look",
    category: "Men",
    price: 1899,
    oldPrice: 2499,
    badge: "TRENDING",
    description: "Contemporary streetwear-inspired fashion.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 3,
    name: "Premium Casual Outfit",
    category: "Women",
    price: 1999,
    oldPrice: 2799,
    badge: "POPULAR",
    description: "A modern outfit for everyday styling.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 4,
    name: "Urban Fashion Jacket",
    category: "Men",
    price: 2799,
    oldPrice: 3599,
    badge: "NEW",
    description: "A versatile jacket for a bold look.",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 5,
    name: "Statement Sneakers",
    category: "Footwear",
    price: 2199,
    oldPrice: 2999,
    badge: "BESTSELLER",
    description: "Everyday sneakers with a modern design.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 6,
    name: "Minimalist Watch",
    category: "Accessories",
    price: 1599,
    oldPrice: 2199,
    badge: "LIMITED",
    description: "A clean and timeless accessory.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 7,
    name: "Luxury Fashion Look",
    category: "Women",
    price: 3299,
    oldPrice: 4199,
    badge: "PREMIUM",
    description: "A sophisticated look for your collection.",
    image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 8,
    name: "Modern Menswear",
    category: "Men",
    price: 2399,
    oldPrice: 3199,
    badge: "TRENDING",
    description: "A modern wardrobe essential.",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 9,
    name: "Designer Handbag",
    category: "Accessories",
    price: 2899,
    oldPrice: 3799,
    badge: "NEW",
    description: "A stylish accessory for everyday use.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 10,
    name: "Classic White Sneakers",
    category: "Footwear",
    price: 1799,
    oldPrice: 2399,
    badge: "POPULAR",
    description: "Versatile footwear for different outfits.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 11,
    name: "Fashion Collection Look",
    category: "Women",
    price: 2599,
    oldPrice: 3399,
    badge: "NEW",
    description: "Contemporary fashion with a refined finish.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 12,
    name: "Premium Casual Shoes",
    category: "Footwear",
    price: 1999,
    oldPrice: 2699,
    badge: "TRENDING",
    description: "Comfortable footwear with a modern look.",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=85"
  }
];

// Saved shopping information
let cart = JSON.parse(localStorage.getItem("mk3Cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("mk3Wishlist")) || [];
let activeCategory = "All";
let searchTerm = "";
let selectedProduct = null;

const $ = (selector) => document.querySelector(selector);

const productGrid = $("#productGrid");
const cartPanel = $("#cartPanel");
const wishlistPanel = $("#wishlistPanel");
const overlay = $("#overlay");

function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function saveData() {
  localStorage.setItem("mk3Cart", JSON.stringify(cart));
  localStorage.setItem("mk3Wishlist", JSON.stringify(wishlist));
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function updateHeaderCounts() {
  $("#cartCount").textContent =
    cart.reduce((total, item) => total + item.quantity, 0);

  $("#wishCount").textContent = wishlist.length;
}

function renderProducts() {
  let filtered = products.filter(product => {
    const categoryMatch =
      activeCategory === "All" ||
      product.category === activeCategory;

    const searchMatch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm);

    return categoryMatch && searchMatch;
  });

  const sort = $("#sortSelect").value;

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  if (sort === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  $("#resultCount").textContent =
    `${filtered.length} products available`;

  if (filtered.length === 0) {
    productGrid.innerHTML =
      '<p class="empty-message">No products found. Try another search.</p>';
    return;
  }

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img
          class="product-image"
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        <span class="product-badge">${product.badge}</span>

        <button
          class="wish-btn ${wishlist.includes(product.id) ? "selected" : ""}"
          onclick="toggleWishlist(${product.id})"
          aria-label="Add to wishlist"
        >
          ${wishlist.includes(product.id) ? "♥" : "♡"}
        </button>

        <button
          class="quick-btn"
          onclick="openProduct(${product.id})"
        >
          QUICK VIEW
        </button>
      </div>

      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>

        <span class="price">${money(product.price)}</span>
        <span class="old-price">${money(product.oldPrice)}</span>

        <button
          class="add-btn"
          onclick="addToCart(${product.id})"
        >
          ADD TO BAG +
        </button>
      </div>
    </article>
  `).join("");
}

function addToCart(id, size = "M") {
  const existing = cart.find(
    item => item.id === id && item.size === size
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id,
      size,
      quantity: 1
    });
  }

  saveData();
  updateHeaderCounts();
  renderCart();
  showToast("Added to your MK3 shopping bag!");
}

function changeQuantity(id, size, change) {
  const item = cart.find(
    item => item.id === id && item.size === size
  );

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(
      entry => !(entry.id === id && entry.size === size)
    );
  }

  saveData();
  updateHeaderCounts();
  renderCart();
}

function removeCartItem(id, size) {
  cart = cart.filter(
    item => !(item.id === id && item.size === size)
  );

  saveData();
  updateHeaderCounts();
  renderCart();
  showToast("Item removed from bag");
}

function getSubtotal() {
  return cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);
    return total + product.price * item.quantity;
  }, 0);
}

function renderCart() {
  const container = $("#cartItems");

  if (cart.length === 0) {
    container.innerHTML =
      '<p class="empty-message">Your shopping bag is empty.</p>';
  } else {
    container.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);

      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}">

          <div class="cart-item-info">
            <h3>${product.name}</h3>
            <p>${money(product.price)}</p>
            <small>Size: ${item.size}</small>

            <div class="quantity-control">
              <button onclick="changeQuantity(${item.id}, '${item.size}', -1)">−</button>
              <span>${item.quantity}</span>
              <button onclick="changeQuantity(${item.id}, '${item.size}', 1)">+</button>
            </div>

            <button
              class="remove-btn"
              onclick="removeCartItem(${item.id}, '${item.size}')"
            >
              REMOVE
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  const subtotal = getSubtotal();
  const delivery = subtotal === 0 || subtotal >= 1999 ? 0 : 99;

  $("#cartSubtotal").textContent = money(subtotal);
  $("#deliveryCharge").textContent =
    delivery === 0 && subtotal > 0 ? "FREE" : money(delivery);

  $("#cartTotal").textContent = money(subtotal + delivery);
}

function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast("Removed from wishlist");
  } else {
    wishlist.push(id);
    showToast("Added to wishlist");
  }

  saveData();
  updateHeaderCounts();
  renderProducts();
  renderWishlist();
}

function renderWishlist() {
  const container = $("#wishlistItems");

  if (wishlist.length === 0) {
    container.innerHTML =
      '<p class="empty-message">Your wishlist is empty.</p>';
    return;
  }

  container.innerHTML = wishlist.map(id => {
    const product = products.find(p => p.id === id);

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">
        <div class="cart-item-info">
          <h3>${product.name}</h3>
          <p>${money(product.price)}</p>
          <button class="remove-btn" onclick="toggleWishlist(${id})">
            REMOVE
          </button>
          <button class="remove-btn" onclick="addToCart(${id})">
            ADD TO BAG
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function openProduct(id) {
  selectedProduct = products.find(p => p.id === id);

  $("#productModalContent").innerHTML = `
    <div class="product-modal-layout">
      <img src="${selectedProduct.image}" alt="${selectedProduct.name}">

      <div>
        <span class="product-category">${selectedProduct.category}</span>
        <h2>${selectedProduct.name}</h2>

        <strong class="price">${money(selectedProduct.price)}</strong>

        <p>${selectedProduct.description}</p>

        <label for="productSize">Choose size</label>
        <select id="productSize">
          <option value="S">S</option>
          <option value="M" selected>M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
        </select>

        <button class="primary-btn full-btn" id="modalAddButton">
          ADD TO SHOPPING BAG
        </button>
      </div>
    </div>
  `;

  $("#productModal").classList.add("open");
  overlay.classList.add("show");

  $("#modalAddButton").addEventListener("click", () => {
    const size = $("#productSize").value;
    addToCart(selectedProduct.id, size);
    closeAll();
  });
}

function openPanel(panel) {
  closeAll();
  panel.classList.add("open");
  overlay.classList.add("show");
}

function closeAll() {
  document.querySelectorAll(
    ".side-panel, .modal"
  ).forEach(element => element.classList.remove("open"));

  overlay.classList.remove("show");
}

function showCheckout() {
  if (cart.length === 0) {
    showToast("Your shopping bag is empty");
    return;
  }

  const subtotal = getSubtotal();
  const delivery = subtotal >= 1999 ? 0 : 99;

  $("#checkoutSummary").innerHTML = `
    ${cart.map(item => {
      const product = products.find(p => p.id === item.id);

      return `
        <div class="checkout-row">
          <span>${product.name} × ${item.quantity}</span>
          <strong>${money(product.price * item.quantity)}</strong>
        </div>
      `;
    }).join("")}

    <div class="checkout-row">
      <span>Subtotal</span>
      <strong>${money(subtotal)}</strong>
    </div>

    <div class="checkout-row">
      <span>Delivery</span>
      <strong>${delivery === 0 ? "FREE" : money(delivery)}</strong>
    </div>

    <div class="checkout-row">
      <strong>Total</strong>
      <strong>${money(subtotal + delivery)}</strong>
    </div>
  `;

  closeAll();
  $("#checkoutModal").classList.add("open");
  overlay.classList.add("show");
}

// Fashion style suggestion demo
const styleIdeas = {
  Everyday: "Try a comfortable casual outfit with clean sneakers and minimal accessories.",
  College: "Try relaxed jeans, a stylish top or shirt, comfortable footwear and a simple backpack.",
  Party: "Choose a statement outfit with coordinated footwear and elegant accessories.",
  Work: "Try a smart, structured outfit with neutral colours and classic footwear.",
  Celebration: "Explore an elegant occasion outfit with coordinated accessories."
};

$("#generateStyle").addEventListener("click", () => {
  const occasion = $("#occasionSelect").value;

  $("#styleResult").innerHTML = `
    <strong>Your ${occasion} style idea</strong>
    <p>${styleIdeas[occasion]}</p>
    <p>Explore the MK3 collection to find your look.</p>
  `;
});

// Category filters
$("#filters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");

  if (!button) return;

  activeCategory = button.dataset.filter;

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");
  renderProducts();
});

// Category cards
document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    activeCategory = link.dataset.categoryLink;

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.toggle(
        "active",
        btn.dataset.filter === activeCategory
      );
    });

    renderProducts();
  });
});

// Search
$("#searchToggle").addEventListener("click", () => {
  $("#searchPanel").classList.toggle("open");
  $("#searchInput").focus();
});

function performSearch() {
  searchTerm = $("#searchInput").value.trim().toLowerCase();
  activeCategory = "All";

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === "All");
  });

  renderProducts();
  $("#shop").scrollIntoView({ behavior: "smooth" });
}

$("#searchButton").addEventListener("click", performSearch);

$("#searchInput").addEventListener("keydown", event => {
  if (event.key === "Enter") performSearch();
});

$("#sortSelect").addEventListener("change", renderProducts);

// Header panels
$("#cartToggle").addEventListener("click", () => {
  renderCart();
  openPanel(cartPanel);
});

$("#wishlistToggle").addEventListener("click", () => {
  renderWishlist();
  openPanel(wishlistPanel);
});

$("#openStudio").addEventListener("click", () => {
  $("#studioModal").classList.add("open");
  overlay.classList.add("show");
});

$("#checkoutButton").addEventListener("click", showCheckout);

$("#menuToggle").addEventListener("click", () => {
  $("#nav").classList.toggle("open");
});

// Close buttons
document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", closeAll);
});

overlay.addEventListener("click", closeAll);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeAll();
});

// Newsletter demo
$("#newsletterForm").addEventListener("submit", event => {
  event.preventDefault();

  const email = $("#newsletterEmail").value.trim();

  if (!email) return;

  $("#newsletterMessage").textContent =
    "Thank you for joining the MK3 community!";

  $("#newsletterForm").reset();
});

// Initial page setup
updateHeaderCounts();
renderProducts();
renderCart();
renderWishlist();