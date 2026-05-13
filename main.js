import { products, categories } from './src/data/products.js';

// State Management
let cart = [];
let currentPage = 'menu';

// Elements
const mainContent = document.getElementById('main-content');
const orderItemsContainer = document.getElementById('order-items');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const totalEl = document.getElementById('total');
const sidebarLinks = document.querySelectorAll('.sidebar-links li');

// Initialize
function init() {
  renderPage(currentPage);
  setupEventListeners();
}

// Navigation Logic
function renderPage(page) {
  currentPage = page;
  
  // Update Active Link
  sidebarLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });

  switch(page) {
    case 'menu':
      renderMenu();
      break;
    case 'reservation':
      renderReservation();
      break;
    case 'tables':
      renderTableSelection();
      break;
    case 'atmosphere':
      renderAtmosphere();
      break;
    default:
      mainContent.innerHTML = `<h1 class="serif">Page Not Found</h1>`;
  }
}

// Menu Rendering
function renderMenu() {
  mainContent.innerHTML = `
    <header class="content-header">
      <div class="header-info">
        <h1 class="serif">Muka Coffee</h1>
        <p class="text-secondary">Freshly brewed happiness in every cup.</p>
      </div>
      <div class="search-bar">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        <input type="text" placeholder="Search menu..." id="menu-search">
      </div>
    </header>

    <div class="category-filters">
      ${categories.map(cat => `
        <button class="filter-btn ${cat.id === 'all' ? 'active' : ''}" data-category="${cat.id}">
          ${cat.name}
        </button>
      `).join('')}
    </div>

    <div class="product-grid" id="product-grid">
      ${products.map(product => renderProductCard(product)).join('')}
    </div>
  `;

  // Search Logic
  document.getElementById('menu-search').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
      const name = card.querySelector('h3').innerText.toLowerCase();
      card.style.display = name.includes(term) ? 'block' : 'none';
    });
  });

  // Filter Listeners
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const category = e.target.dataset.category;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      filterProducts(category);
    });
  });

  // Add to Cart Listeners
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const productId = parseInt(e.currentTarget.dataset.id);
      addToCart(productId);
    });
  });
}

function renderProductCard(product) {
  return `
    <div class="product-card" data-category="${product.category}">
      <div class="product-info">
        <div class="product-header">
          <div>
            <h3 class="serif">${product.name}</h3>
            <p class="text-secondary" style="font-size: 0.8rem; margin-top: 0.2rem;">${product.description}</p>
          </div>
          <div class="product-actions">
            <span class="price">IDR ${(product.price / 1000).toFixed(0)}K</span>
            <button class="add-to-cart-btn" data-id="${product.id}">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function filterProducts(category) {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    if (category === 'all' || card.dataset.category === category) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// Cart Logic
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartUI();
}

function updateCartUI() {
  if (cart.length === 0) {
    orderItemsContainer.innerHTML = `
      <div class="empty-cart">
        <p class="text-secondary">Your order is empty</p>
      </div>
    `;
  } else {
    orderItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="item-info">
          <span class="item-name">${item.name}</span>
          <span class="item-price text-gold">IDR ${(item.price * item.quantity / 1000).toFixed(0)}K</span>
        </div>
        <div class="item-quantity">
          <button onclick="changeQuantity(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity(${item.id}, 1)">+</button>
        </div>
      </div>
    `).join('');
  }

  calculateTotals();
}

// Global function for onclick
window.changeQuantity = (productId, delta) => {
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.id !== productId);
    }
    updateCartUI();
  }
};

function calculateTotals() {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  subtotalEl.innerText = `IDR ${(subtotal / 1000).toFixed(0)}K`;
  taxEl.innerText = `IDR ${(tax / 1000).toFixed(0)}K`;
  totalEl.innerText = `IDR ${(total / 1000).toFixed(0)}K`;
}

function renderAtmosphere() {
  mainContent.innerHTML = `
    <h1 class="serif">Our Atmosphere</h1>
    <p class="text-secondary">Experience the cozy vibes of Muka Coffee.</p>
    <div class="gallery-grid">
      <div class="gallery-item large" style="background-image: url('/assets/atmosphere.jpg')"></div>
      <div class="gallery-item" style="background-image: url('/assets/atmosphere1.jpg')"></div>
    </div>
  `;
}

function setupEventListeners() {
  sidebarLinks.forEach(link => {
    link.addEventListener('click', () => renderPage(link.dataset.page));
  });
}

init();
