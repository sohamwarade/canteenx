// ========================================
// MENU DATA
// ========================================
const MENU = [
  { id: 1, name: 'Veg Burger', desc: 'Crispy aloo patty with fresh veggies, cheese, and tangy sauce.', price: 60, cat: 'snacks', emoji: '🍔', tag: 'Popular' },
  { id: 2, name: 'Paneer Wrap', desc: 'Grilled paneer with onions, capsicum, and mint chutney in a soft wrap.', price: 80, cat: 'snacks', emoji: '🌯', tag: '' },
  { id: 3, name: 'Samosa (2 pcs)', desc: 'Golden fried samosas stuffed with spiced potato filling.', price: 25, cat: 'snacks', emoji: '🥟', tag: 'Value' },
  { id: 4, name: 'French Fries', desc: 'Crispy golden fries seasoned with masala and served with ketchup.', price: 50, cat: 'snacks', emoji: '🍟', tag: '' },
  { id: 5, name: 'Vada Pav', desc: 'Mumbai-style spiced potato vada in a soft bun with chutneys.', price: 20, cat: 'snacks', emoji: '🥙', tag: 'Popular' },
  { id: 6, name: 'Pav Bhaji', desc: 'Rich, buttery mixed vegetable curry served with toasted pav buns.', price: 70, cat: 'meals', emoji: '🍛', tag: '' },
  { id: 7, name: 'Veg Thali', desc: 'Complete meal with dal, sabzi, roti, rice, salad, and sweet.', price: 120, cat: 'meals', emoji: '🍱', tag: 'Best Seller' },
  { id: 8, name: 'Chole Bhature', desc: 'Spicy chickpea curry with fluffy deep-fried bhature bread.', price: 90, cat: 'meals', emoji: '🫓', tag: '' },
  { id: 9, name: 'Veg Biryani', desc: 'Fragrant basmati rice with mixed vegetables and aromatic spices.', price: 100, cat: 'meals', emoji: '🍚', tag: 'Popular' },
  { id: 10, name: 'Masala Dosa', desc: 'Crispy crepe filled with spiced potato, served with sambar and chutney.', price: 70, cat: 'meals', emoji: '🥞', tag: '' },
  { id: 11, name: 'Cold Coffee', desc: 'Creamy iced coffee blended with milk and a hint of chocolate.', price: 50, cat: 'drinks', emoji: '☕', tag: 'Popular' },
  { id: 12, name: 'Mango Lassi', desc: 'Thick and creamy yogurt drink blended with fresh mango pulp.', price: 45, cat: 'drinks', emoji: '🥭', tag: '' },
  { id: 13, name: 'Fresh Lime Soda', desc: 'Refreshing lemon soda — sweet, salty, or mixed. Your choice!', price: 30, cat: 'drinks', emoji: '🍋', tag: '' },
  { id: 14, name: 'Masala Chai', desc: 'Hot spiced tea made with fresh ginger, cardamom, and milk.', price: 15, cat: 'drinks', emoji: '🍵', tag: 'Value' },
  { id: 15, name: 'Gulab Jamun (2 pcs)', desc: 'Soft, spongy milk dumplings soaked in rose-flavored sugar syrup.', price: 35, cat: 'desserts', emoji: '🟤', tag: '' },
  { id: 16, name: 'Chocolate Brownie', desc: 'Rich, fudgy chocolate brownie topped with chocolate sauce.', price: 60, cat: 'desserts', emoji: '🍫', tag: 'Popular' },
  { id: 17, name: 'Ice Cream Sundae', desc: 'Vanilla ice cream with chocolate syrup, nuts, and cherry on top.', price: 55, cat: 'desserts', emoji: '🍨', tag: '' },
  { id: 18, name: 'Rasgulla (2 pcs)', desc: 'Soft, spongy cottage cheese balls in light sugar syrup.', price: 30, cat: 'desserts', emoji: '⚪', tag: '' },
];

// ========================================
// STATE
// ========================================
let cart = [];
let currentFilter = 'all';

// ========================================
// DOM
// ========================================
const menuGrid = document.getElementById('menuGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartBadge = document.getElementById('cartBadge');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const totalPriceEl = document.getElementById('totalPrice');
const orderModal = document.getElementById('orderModal');
const orderIdEl = document.getElementById('orderId');

// ========================================
// RENDER MENU
// ========================================
function renderMenu() {
  menuGrid.innerHTML = '';

  const items = currentFilter === 'all' ? MENU : MENU.filter(i => i.cat === currentFilter);

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.style.animation = 'cardIn 0.4s ease-out';

    const inCart = cart.find(c => c.id === item.id);

    card.innerHTML = `
      <div class="menu-card-img">
        ${item.tag ? `<span class="card-tag">${item.tag}</span>` : ''}
        ${item.emoji}
      </div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p class="card-desc">${item.desc}</p>
        <div class="card-bottom">
          <span class="card-price">₹${item.price}</span>
          <button class="btn-add-cart ${inCart ? 'added' : ''}" data-id="${item.id}">
            ${inCart ? '✓ Added' : '+ Add'}
          </button>
        </div>
      </div>
    `;

    menuGrid.appendChild(card);
  });

  // Add click listeners
  menuGrid.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      addToCart(id);
    });
  });
}

// ========================================
// CART LOGIC
// ========================================
function addToCart(id) {
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    const item = MENU.find(i => i.id === id);
    cart.push({ ...item, qty: 1 });
  }
  updateCart();
  renderMenu();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCart();
  renderMenu();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  updateCart();
}

function updateCart() {
  // Badge
  const totalItems = cart.reduce((s, c) => s + c.qty, 0);
  cartBadge.textContent = totalItems;
  cartBadge.style.transform = totalItems > 0 ? 'scale(1.2)' : 'scale(1)';
  setTimeout(() => cartBadge.style.transform = 'scale(1)', 200);

  // Render cart items
  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="cart-empty"><span>🛒</span><p>Your cart is empty</p></div>';
    cartFooter.style.display = 'none';
    return;
  }

  cartFooter.style.display = 'block';
  cartItems.innerHTML = '';

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span class="item-price">₹${item.price * item.qty}</span>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
      </div>
      <button class="cart-item-remove" data-id="${item.id}">&times;</button>
    `;
    cartItems.appendChild(div);
  });

  // Listeners
  cartItems.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      changeQty(parseInt(btn.dataset.id), parseInt(btn.dataset.delta));
    });
  });

  cartItems.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFromCart(parseInt(btn.dataset.id));
    });
  });

  // Totals
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  subtotalEl.textContent = '₹' + subtotal;
  taxEl.textContent = '₹' + tax;
  totalPriceEl.textContent = '₹' + total;
}

// ========================================
// CART TOGGLE
// ========================================
document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// ========================================
// FILTERS
// ========================================
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.cat;
    renderMenu();
  });
});

// ========================================
// PLACE ORDER
// ========================================
document.getElementById('placeOrder').addEventListener('click', () => {
  if (cart.length === 0) return;

  const orderId = Math.floor(1000 + Math.random() * 9000);
  orderIdEl.textContent = orderId;

  closeCart();
  orderModal.classList.add('open');

  cart = [];
  updateCart();
  renderMenu();
});

document.getElementById('modalClose').addEventListener('click', () => {
  orderModal.classList.remove('open');
});

// Card animation keyframe
const style = document.createElement('style');
style.textContent = `@keyframes cardIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`;
document.head.appendChild(style);

// Init
renderMenu();
updateCart();
