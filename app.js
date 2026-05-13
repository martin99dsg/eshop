/* ============================================================
   DRIP STUDIO — App Logic
   ============================================================ */

// ─── Product Data ──────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    name: "Urban Oversized Tee",
    category: "streetwear",
    price: 49,
    oldPrice: null,
    badge: "new",
    rating: 4.9,
    reviews: 128,
    sizes: ["XS","S","M","L","XL"],
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    desc: "Prémiové bavlnené tričko s oversized strihom. Ideálne pre každodenný streetwear look. 100% organická bavlna, gramáž 220 g/m²."
  },
  {
    id: 2,
    name: "Silk Slip Dress",
    category: "women",
    price: 89,
    oldPrice: 130,
    badge: "sale",
    rating: 4.8,
    reviews: 94,
    sizes: ["XS","S","M","L"],
    img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&q=80",
    desc: "Elegantné saténové šaty s jemným leskom. Perfektné na večerné príležitosti aj romantické rande."
  },
  {
    id: 3,
    name: "Cargo Pants Pro",
    category: "men",
    price: 79,
    oldPrice: null,
    badge: null,
    rating: 4.7,
    reviews: 210,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80",
    desc: "Funkčné cargo nohavice s mnohými vreckmi. Moderný strih vhodný do mesta aj prírody."
  },
  {
    id: 4,
    name: "Crop Blazer Noir",
    category: "women",
    price: 115,
    oldPrice: 160,
    badge: "sale",
    rating: 4.9,
    reviews: 67,
    sizes: ["XS","S","M","L"],
    img: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600&q=80",
    desc: "Čierny sako s cropped strihom. Kombinuj s vysokými nohavicami alebo sukňou pre dokonalý business casual look."
  },
  {
    id: 5,
    name: "Vintage Denim Jacket",
    category: "streetwear",
    price: 95,
    oldPrice: null,
    badge: "limited",
    rating: 5.0,
    reviews: 43,
    sizes: ["S","M","L","XL"],
    img: "https://images.unsplash.com/photo-1551537882-77dae2b3f91f?w=600&q=80",
    desc: "Limitovaná edícia vintage džínsovej bundy s ručne šitými detailmi. Každý kúsok je unikát."
  },
  {
    id: 6,
    name: "Logo Hoodie Premium",
    category: "men",
    price: 65,
    oldPrice: null,
    badge: "new",
    rating: 4.8,
    reviews: 189,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80",
    desc: "Prémiová mikina s kapucňou, 320g french terry. Brushovaná vnútorná strana pre maximálny komfort."
  },
  {
    id: 7,
    name: "Mini Pleated Skirt",
    category: "women",
    price: 55,
    oldPrice: 75,
    badge: "sale",
    rating: 4.6,
    reviews: 112,
    sizes: ["XS","S","M","L"],
    img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80",
    desc: "Skladaná mini sukňa v prepracovanom štýle Y2K. Dostupná v 5 farbách."
  },
  {
    id: 8,
    name: "Linen Shirt Relaxed",
    category: "men",
    price: 59,
    oldPrice: null,
    badge: null,
    rating: 4.7,
    reviews: 78,
    sizes: ["S","M","L","XL"],
    img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80",
    desc: "Vzdušná ľanová košeľa s relaxed strihom. Ideálna do tepla — priedušná a pohodlná."
  },
  {
    id: 9,
    name: "Bucket Hat Corduroy",
    category: "accessories",
    price: 28,
    oldPrice: null,
    badge: "new",
    rating: 4.5,
    reviews: 56,
    sizes: ["S/M","L/XL"],
    img: "https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?w=600&q=80",
    desc: "Trendy menčestrový klobúk bucket hat. Dokončí každý streetwear look."
  },
  {
    id: 10,
    name: "Ribbed Tank Top",
    category: "women",
    price: 32,
    oldPrice: 45,
    badge: "sale",
    rating: 4.8,
    reviews: 231,
    sizes: ["XS","S","M","L","XL"],
    img: "https://images.unsplash.com/photo-1485462537746-965f33f4f4d1?w=600&q=80",
    desc: "Elastický rebrovaný top z jemnej zmesi bavlny a elastanu. Basicový základ každého šatníka."
  },
  {
    id: 11,
    name: "Track Pants Luxe",
    category: "streetwear",
    price: 72,
    oldPrice: null,
    badge: null,
    rating: 4.7,
    reviews: 88,
    sizes: ["S","M","L","XL"],
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
    desc: "Luxusné tepláky s hodvábnym povrchom. Sportivo chic — nositeľné aj mimo telocvičňu."
  },
  {
    id: 12,
    name: "Chain Necklace Set",
    category: "accessories",
    price: 38,
    oldPrice: 55,
    badge: "sale",
    rating: 4.9,
    reviews: 145,
    sizes: ["ONE SIZE"],
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80",
    desc: "Set troch retiazok z chirurgickej ocele. Zlatá, strieborná a ružové zlato — kombinovateľné podľa nálady."
  }
];

// ─── State ─────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('dripCart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('dripWishlist') || '[]');
let activeCategory = 'all';
let searchQuery = '';
let sortMode = 'default';
let visibleCount = 8;

// ─── DOM References ─────────────────────────────────────────
const productsGrid   = document.getElementById('productsGrid');
const cartBadge      = document.getElementById('cartBadge');
const cartCount      = document.getElementById('cartCount');
const cartItems      = document.getElementById('cartItems');
const cartEmpty      = document.getElementById('cartEmpty');
const cartFooter     = document.getElementById('cartFooter');
const cartTotal      = document.getElementById('cartTotal');
const cartSidebar    = document.getElementById('cartSidebar');
const cartOverlay    = document.getElementById('cartOverlay');
const toast          = document.getElementById('toast');
const modalOverlay   = document.getElementById('modalOverlay');
const modalInner     = document.getElementById('modalInner');
const themeToggle    = document.getElementById('themeToggle');
const searchToggle   = document.getElementById('searchToggle');
const searchBar      = document.getElementById('searchBar');
const searchInput    = document.getElementById('searchInput');
const searchClose    = document.getElementById('searchClose');
const sortSelect     = document.getElementById('sortSelect');
const loadMoreBtn    = document.getElementById('loadMoreBtn');
const hamburger      = document.getElementById('hamburger');
const navLinks       = document.getElementById('navLinks');

// ─── Theme ──────────────────────────────────────────────────
const savedTheme = localStorage.getItem('dripTheme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('dripTheme', next);
});

// ─── Navbar scroll ──────────────────────────────────────────
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  navbar.style.boxShadow = window.scrollY > 50 ? '0 4px 30px rgba(0,0,0,0.12)' : '';
});

// ─── Mobile Nav ─────────────────────────────────────────────
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('mobile-open');
});

// ─── Search ─────────────────────────────────────────────────
searchToggle.addEventListener('click', () => {
  searchBar.classList.add('open');
  searchInput.focus();
});
searchClose.addEventListener('click', () => {
  searchBar.classList.remove('open');
  searchInput.value = '';
  searchQuery = '';
  renderProducts();
});
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.toLowerCase().trim();
  visibleCount = 8;
  renderProducts();
});

// ─── Category Filter ────────────────────────────────────────
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    activeCategory = card.dataset.cat;
    visibleCount = 8;
    renderProducts();
  });
});
// Set "all" active by default
document.querySelector('[data-cat="all"]').classList.add('active');

// ─── Sort ───────────────────────────────────────────────────
sortSelect.addEventListener('change', (e) => {
  sortMode = e.target.value;
  renderProducts();
});

// ─── Load More ──────────────────────────────────────────────
loadMoreBtn.addEventListener('click', () => {
  visibleCount += 4;
  renderProducts();
});

// ─── Render Products ────────────────────────────────────────
function getFilteredProducts() {
  let filtered = [...PRODUCTS];
  if (activeCategory !== 'all') {
    if (activeCategory === 'sale') {
      filtered = filtered.filter(p => p.badge === 'sale');
    } else {
      filtered = filtered.filter(p => p.category === activeCategory);
    }
  }
  if (searchQuery) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(searchQuery) ||
      p.category.toLowerCase().includes(searchQuery)
    );
  }
  switch (sortMode) {
    case 'price-asc':  filtered.sort((a, b) => a.price - b.price); break;
    case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
    case 'name':       filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
  }
  return filtered;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  const toShow   = filtered.slice(0, visibleCount);

  productsGrid.innerHTML = '';

  if (toShow.length === 0) {
    productsGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--fg-3);padding:3rem">Žiadne produkty nenájdené 😔</p>';
    loadMoreBtn.style.display = 'none';
    return;
  }

  toShow.forEach((product, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${(i % 4) * 0.08}s`;

    const inWish = wishlist.includes(product.id);
    const badgeHtml = product.badge
      ? `<div class="product-badge badge-${product.badge}">${
          product.badge === 'new' ? 'Nové' : product.badge === 'sale' ? 'Výpredaj' : 'Limitované'
        }</div>`
      : '';

    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${product.img}" alt="${product.name}" loading="lazy" />
        ${badgeHtml}
        <div class="product-actions">
          <button class="product-action-btn wishlist-btn" data-id="${product.id}" title="Wishlist">
            ${inWish ? '❤️' : '🤍'}
          </button>
          <button class="product-action-btn quick-view-btn" data-id="${product.id}" title="Rýchly náhľad">
            👁️
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-cat">${getCatLabel(product.category)}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-rating">
          <span class="stars">${getStars(product.rating)}</span>
          <span>${product.rating} (${product.reviews})</span>
        </div>
        <div class="product-price-row">
          <div>
            <div class="product-price">${product.price} €</div>
            ${product.oldPrice ? `<div class="product-price-old">${product.oldPrice} €</div>` : ''}
          </div>
          <button class="btn-add-cart" data-id="${product.id}">+ Košík</button>
        </div>
        <div class="product-sizes">
          ${product.sizes.slice(0, 4).map(s => `<span class="size-dot">${s}</span>`).join('')}
        </div>
      </div>
    `;

    // Events
    card.querySelector('.btn-add-cart').addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(product.id);
    });
    card.querySelector('.wishlist-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWishlist(product.id, e.currentTarget);
    });
    card.querySelector('.quick-view-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(product.id);
    });
    card.addEventListener('click', () => openModal(product.id));

    productsGrid.appendChild(card);
  });

  loadMoreBtn.style.display = visibleCount >= filtered.length ? 'none' : 'inline-flex';
}

function getCatLabel(cat) {
  const map = { men: 'Muži', women: 'Ženy', streetwear: 'Streetwear', accessories: 'Doplnky' };
  return map[cat] || cat;
}
function getStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
}

// ─── Cart ───────────────────────────────────────────────────
function addToCart(productId, size = null) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: productId, qty: 1, size: size || product.sizes[0] });
  }
  saveCart();
  updateCartUI();
  showToast(`✓ ${product.name} pridaný do košíka`);
  animateCartBadge();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  updateCartUI();
  renderCartItems();
}

function saveCart() {
  localStorage.setItem('dripCart', JSON.stringify(cart));
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  cartBadge.textContent = totalQty;
  cartCount.textContent = `(${totalQty})`;

  if (totalQty === 0) {
    cartFooter.style.display = 'none';
    if (cartEmpty) cartEmpty.style.display = 'flex';
  } else {
    cartFooter.style.display = 'flex';
    if (cartEmpty) cartEmpty.style.display = 'none';
    const total = cart.reduce((sum, i) => {
      const p = PRODUCTS.find(p => p.id === i.id);
      return sum + (p ? p.price * i.qty : 0);
    }, 0);
    cartTotal.textContent = `${total} €`;
  }
}

function renderCartItems() {
  const existingItems = cartItems.querySelectorAll('.cart-item');
  existingItems.forEach(el => el.remove());

  if (cart.length === 0) {
    if (cartEmpty) cartEmpty.style.display = 'flex';
    return;
  }
  if (cartEmpty) cartEmpty.style.display = 'none';

  cart.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (!product) return;

    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <img src="${product.img}" alt="${product.name}" class="cart-item-img" />
      <div>
        <div class="cart-item-name">${product.name}</div>
        <div class="cart-item-price">${product.price * item.qty} €</div>
        <div class="cart-item-qty">
          <button class="qty-btn" data-id="${product.id}" data-delta="-1">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" data-id="${product.id}" data-delta="1">+</button>
        </div>
      </div>
      <button class="cart-item-remove" data-id="${product.id}">✕</button>
    `;
    el.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => changeQty(Number(btn.dataset.id), Number(btn.dataset.delta)));
    });
    el.querySelector('.cart-item-remove').addEventListener('click', () => removeFromCart(Number(el.querySelector('.cart-item-remove').dataset.id)));
    cartItems.appendChild(el);
  });
}

// Cart toggle
document.getElementById('cartToggle').addEventListener('click', () => {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
  renderCartItems();
});
document.getElementById('cartClose').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
}

// Checkout & Clear
document.getElementById('checkoutBtn').addEventListener('click', () => {
  showToast('🎉 Ďakujeme za objednávku! Pripravujeme ju pre teba.');
  cart = [];
  saveCart();
  updateCartUI();
  renderCartItems();
  closeCart();
});
document.getElementById('clearCartBtn').addEventListener('click', () => {
  cart = [];
  saveCart();
  updateCartUI();
  renderCartItems();
  showToast('Košík bol vyprázdnený');
});

function animateCartBadge() {
  cartBadge.style.transform = 'scale(1.5)';
  setTimeout(() => { cartBadge.style.transform = 'scale(1)'; }, 300);
}

// ─── Wishlist ───────────────────────────────────────────────
function toggleWishlist(productId, btn) {
  const idx = wishlist.indexOf(productId);
  if (idx === -1) {
    wishlist.push(productId);
    btn.textContent = '❤️';
    showToast('❤️ Pridané do wishlistu');
  } else {
    wishlist.splice(idx, 1);
    btn.textContent = '🤍';
    showToast('Odstránené z wishlistu');
  }
  localStorage.setItem('dripWishlist', JSON.stringify(wishlist));
}

// ─── Product Modal ──────────────────────────────────────────
function openModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  let selectedSize = product.sizes[0];

  modalInner.innerHTML = `
    <img src="${product.img}" alt="${product.name}" class="modal-img" />
    <div class="modal-details">
      <div class="modal-cat">${getCatLabel(product.category)}</div>
      <h2 class="modal-name">${product.name}</h2>
      <div class="modal-price">
        ${product.price} €
        ${product.oldPrice ? `<small style="font-size:1rem;color:var(--fg-3);text-decoration:line-through;font-weight:400;-webkit-text-fill-color:var(--fg-3)">${product.oldPrice} €</small>` : ''}
      </div>
      <div class="product-rating" style="font-size:0.9rem">
        <span class="stars">${getStars(product.rating)}</span>
        <span>${product.rating} · ${product.reviews} recenzií</span>
      </div>
      <p class="modal-desc">${product.desc}</p>
      <div class="modal-sizes">
        <strong>Veľkosť:</strong>
        <div class="modal-size-btns">
          ${product.sizes.map(s => `
            <button class="size-btn ${s === selectedSize ? 'selected' : ''}" data-size="${s}">${s}</button>
          `).join('')}
        </div>
      </div>
      <button class="btn-primary modal-add-btn" id="modalAddBtn">
        + Pridať do košíka
      </button>
    </div>
  `;

  // Size selection
  modalInner.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      modalInner.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedSize = btn.dataset.size;
    });
  });

  modalInner.querySelector('#modalAddBtn').addEventListener('click', () => {
    addToCart(product.id, selectedSize);
    closeModal();
  });

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeCart();
  }
});

// ─── Toast ──────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ─── Forms ──────────────────────────────────────────────────
document.getElementById('nlForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('🎉 Úspešne si sa prihlásil na newsletter!');
  e.target.reset();
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('✉️ Správa odoslaná! Ozveme sa ti čoskoro.');
  e.target.reset();
});

// ─── Scroll Animations ──────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

function observeSections() {
  document.querySelectorAll('.about-inner, .newsletter-inner, .contact-grid, .promo-inner, .cat-grid').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// ─── Init ───────────────────────────────────────────────────
renderProducts();
updateCartUI();
observeSections();
