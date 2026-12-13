// Glowing JavaScript
// Slider: move between the three original collection images.
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;
function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach(function (slide, i) {
    slide.hidden = i !== currentSlide;
  });
  document.getElementById('slide-number').textContent =
    currentSlide + 1 + ' / ' + slides.length;
}
if (slides.length) {
  document.getElementById('prev').addEventListener('click', function () {
    showSlide(currentSlide - 1);
  });
  document.getElementById('next').addEventListener('click', function () {
    showSlide(currentSlide + 1);
  });
}
// Show/hide passwords without storing any credentials.
document.querySelectorAll('.toggle-password').forEach(function (button) {
  button.addEventListener('click', function () {
    const field = document.getElementById(button.dataset.target);
    field.type = field.type === 'password' ? 'text' : 'password';
    button.textContent = field.type === 'password' ? 'Show' : 'Hide';
  });
});
// Product category filter.
const category = document.getElementById('category');
if (category) {
  category.addEventListener('change', function () {
    document.querySelectorAll('.product').forEach(function (product) {
      product.hidden =
        category.value !== 'all' && product.dataset.category !== category.value;
    });
  });
}
const catalog = [
  {
    id: '1',
    name: 'Hydrating cleanser',
    price: 12.9,
    image: 'images/product-featured-83.jpg',
    category: 'Skincare',
  },
  {
    id: '2',
    name: 'Daily face cleanser',
    price: 9.9,
    image: 'images/product-featured-84.jpg',
    category: 'Skincare',
  },
  {
    id: '3',
    name: 'CeraVe cleanser',
    price: 15.9,
    image: 'images/product-featured-85.jpg',
    category: 'Skincare',
  },
  {
    id: '4',
    name: 'Foaming cleanser',
    price: 14.9,
    image: 'images/product-featured-86.jpg',
    category: 'Skincare',
  },
  {
    id: '5',
    name: 'Golden fragrance',
    price: 24.9,
    image: 'images/product-featured-87.jpg',
    category: 'Fragrance',
  },
  {
    id: '6',
    name: 'Perfume oil',
    price: 19.9,
    image: 'images/product-featured-88.jpg',
    category: 'Fragrance',
  },
  {
    id: '7',
    name: 'Face cream',
    price: 8.9,
    image: 'images/product-featured-89.jpg',
    category: 'Skincare',
  },
  {
    id: '8',
    name: 'Refreshing toner',
    price: 11.9,
    image: 'images/product-featured-90.jpg',
    category: 'Skincare',
  },
  {
    id: '9',
    name: 'Moisturizing cream',
    price: 18.9,
    image: 'images/product-featured-91.jpg',
    category: 'Skincare',
  },
  {
    id: '10',
    name: 'Hydrating gel',
    price: 16.9,
    image: 'images/product-featured-92.jpg',
    category: 'Skincare',
  },
  {
    id: '11',
    name: 'Facial serum',
    price: 17.9,
    image: 'images/product-featured-93.jpg',
    category: 'Skincare',
  },
  {
    id: '12',
    name: 'Lip balm',
    price: 5.9,
    image: 'images/product-featured-94.jpg',
    category: 'Makeup',
  },
  {
    id: '13',
    name: 'Sugar lip treatment',
    price: 13.9,
    image: 'images/product-featured-96.jpg',
    category: 'Makeup',
  },
  {
    id: '14',
    name: 'Facial oil',
    price: 16.9,
    image: 'images/product-featured-98.jpg',
    category: 'Skincare',
  },
  {
    id: '15',
    name: 'Hair oil',
    price: 22.9,
    image: 'images/product-featured-101.jpg',
    category: 'Haircare',
  },
  {
    id: '16',
    name: 'Brightening serum',
    price: 15.9,
    image: 'images/product-featured-102.jpg',
    category: 'Skincare',
  },
];

function money(n) {
  return '€' + n.toFixed(2);
}
function card(p) {
  return `<article class="product"><a href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"><h3>${p.name}</h3></a><p class="price">${money(p.price)}</p><button class="add" data-id="${p.id}">Add to Bag</button></article>`;
}
const params = new URLSearchParams(location.search);
const results = document.getElementById('search-results');
if (results) {
  const q = params.get('q') || '';
  document.getElementById('search-label').textContent = 'Search by: ' + q;
  results.innerHTML =
    catalog
      .filter((p) =>
        (p.name + ' ' + p.category).toLowerCase().includes(q.toLowerCase())
      )
      .map(card)
      .join('') || '<p>No matching products.</p>';
}
const cats = document.getElementById('category-results');
if (cats) {
  const q = params.get('category');
  cats.innerHTML = catalog
    .filter((p) => !q || p.category === q)
    .map(card)
    .join('');
}
// Forms validate locally only; no real account is created.
document
  .querySelectorAll('.demo-form:not(#checkout-form)')
  .forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const message = form.querySelector('.form-message');
      if (!message) return;
      const confirm = form.querySelector('#confirm');
      if (confirm && confirm.value !== form.querySelector('#password').value) {
        message.textContent = 'Passwords do not match.';
        message.classList.add('error');
        return;
      }
      message.classList.remove('error');
      message.textContent =
        'Form validated successfully. Demo only; no data was saved.';
      form.reset();
      form.querySelectorAll('.toggle-password').forEach(function (button) {
        document.getElementById(button.dataset.target).type = 'password';
        button.textContent = 'Show';
      });
    });
  });

// Product details and related products.
const detail = document.getElementById('product-detail');
if (detail) {
  const p = catalog.find((p) => p.id === params.get('id'));
  detail.innerHTML = p
    ? `<article class="about"><img src="${p.image}" alt="${p.name}"><div><h2>${p.name}</h2><p>${p.category}</p><p>${money(p.price)}</p><button class="add" data-id="${p.id}">Add to Bag</button></div></article>`
    : '<p>Product not found.</p>';
  document.getElementById('related').innerHTML =
    catalog
      .filter((x) => p && x.id !== p.id && x.category === p.category)
      .map(card)
      .join('') || '<p>No related products available.</p>';
}

// Shopping cart and local storage.
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch (e) {
    return fallback;
  }
}
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
}
let bag = read('glowing-cart-v2', {});
function updateCount() {
  const count = document.getElementById('cart-count');
  if (count) count.textContent = Object.values(bag).reduce((a, b) => a + b, 0);
}
function add(id) {
  if (!catalog.some((p) => p.id === id)) return;
  bag[id] = (bag[id] || 0) + 1;
  save('glowing-cart-v2', bag);
  updateCount();
}
function total() {
  return catalog.reduce((sum, p) => sum + p.price * (bag[p.id] || 0), 0);
}
function renderCart() {
  const el = document.getElementById('cart-items');
  if (!el) return;
  const items = catalog.filter((p) => bag[p.id]);
  el.innerHTML = items.length
    ? items
        .map(
          (p) =>
            `<article class="cart-line"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${money(p.price)} × ${bag[p.id]} = ${money(p.price * bag[p.id])}</p><button data-change="-1" data-id="${p.id}" aria-label="Decrease quantity">−</button> <button data-change="1" data-id="${p.id}" aria-label="Increase quantity">+</button> <button data-remove="${p.id}">Remove</button></div></article>`
        )
        .join('') + `<h2>Total: ${money(total())}</h2>`
    : '<p>Cart is empty. Add products to view them here.</p>';
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.classList.contains('add')) {
    const a = b.closest('.product');
    const p =
      a &&
      catalog.find(
        (p) => a.querySelector('img')?.getAttribute('src') === p.image
      );
    const id = b.dataset.id || p?.id;
    if (!id) return;
    add(id);
    b.textContent = 'Added to Bag';
  }
  if (b.dataset.change) {
    const id = b.dataset.id;
    bag[id] = Math.max(0, (bag[id] || 0) + Number(b.dataset.change));
    if (!bag[id]) delete bag[id];
    save('glowing-cart-v2', bag);
    updateCount();
    renderCart();
  }
  if (b.dataset.remove) {
    delete bag[b.dataset.remove];
    save('glowing-cart-v2', bag);
    updateCount();
    renderCart();
  }
});

// Demo checkout and order history.
const checkout = document.getElementById('checkout-form');
if (checkout) {
  document.getElementById('checkout-items').textContent =
    'Order total: ' + money(total());
  checkout.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!total()) {
      document.getElementById('checkout-message').textContent =
        'Your bag is empty.';
      return;
    }
    const orders = read('glowing-orders', []);
    orders.push({
      date: new Date().toLocaleDateString(),
      total: total(),
      items: Object.values(bag).reduce((a, b) => a + b, 0),
    });
    save('glowing-orders', orders);
    bag = {};
    save('glowing-cart-v2', bag);
    location.href = 'payment_success.html';
  });
}
const historyElement = document.getElementById('order-history');
if (historyElement) {
  const orders = read('glowing-orders', []);
  historyElement.innerHTML =
    orders
      .map(
        (o) => `<p>${o.date} — ${o.items} items — ${money(o.total)} (demo)</p>`
      )
      .join('') || '<p>No demo orders yet.</p>';
}

updateCount();
renderCart();
