// Glowing JavaScript
// Slider: move between the three original collection images.
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;
function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach(function(slide, i) { slide.hidden = i !== currentSlide; });
    document.getElementById('slide-number').textContent = (currentSlide + 1) + ' / ' + slides.length;
}
if (slides.length) {
    document.getElementById('prev').addEventListener('click', function() { showSlide(currentSlide - 1); });
    document.getElementById('next').addEventListener('click', function() { showSlide(currentSlide + 1); });
}
// Show/hide passwords without storing any credentials.
document.querySelectorAll('.toggle-password').forEach(function(button) {
    button.addEventListener('click', function() {
        const field = document.getElementById(button.dataset.target);
        field.type = field.type === 'password' ? 'text' : 'password';
        button.textContent = field.type === 'password' ? 'Show' : 'Hide';
    });
});
// Product category filter.
const category = document.getElementById('category');
if (category) {
    category.addEventListener('change', function() {
        document.querySelectorAll('.product').forEach(function(product) {
            product.hidden = category.value !== 'all' && product.dataset.category !== category.value;
        });
    });
}
const catalog = [{"id": "1", "name": "Hydrating cleanser", "price": 12.9, "image": "images/product-featured-83.jpg", "category": "Skincare"}, {"id": "2", "name": "Daily face cleanser", "price": 9.9, "image": "images/product-featured-84.jpg", "category": "Skincare"}, {"id": "3", "name": "CeraVe cleanser", "price": 15.9, "image": "images/product-featured-85.jpg", "category": "Skincare"}, {"id": "4", "name": "Foaming cleanser", "price": 14.9, "image": "images/product-featured-86.jpg", "category": "Skincare"}, {"id": "5", "name": "Golden fragrance", "price": 24.9, "image": "images/product-featured-87.jpg", "category": "Fragrance"}, {"id": "6", "name": "Perfume oil", "price": 19.9, "image": "images/product-featured-88.jpg", "category": "Fragrance"}, {"id": "7", "name": "Face cream", "price": 8.9, "image": "images/product-featured-89.jpg", "category": "Skincare"}, {"id": "8", "name": "Refreshing toner", "price": 11.9, "image": "images/product-featured-90.jpg", "category": "Skincare"}, {"id": "9", "name": "Moisturizing cream", "price": 18.9, "image": "images/product-featured-91.jpg", "category": "Skincare"}, {"id": "10", "name": "Hydrating gel", "price": 16.9, "image": "images/product-featured-92.jpg", "category": "Skincare"}, {"id": "11", "name": "Facial serum", "price": 17.9, "image": "images/product-featured-93.jpg", "category": "Skincare"}, {"id": "12", "name": "Lip balm", "price": 5.9, "image": "images/product-featured-94.jpg", "category": "Makeup"}, {"id": "13", "name": "Sugar lip treatment", "price": 13.9, "image": "images/product-featured-96.jpg", "category": "Makeup"}, {"id": "14", "name": "Facial oil", "price": 16.9, "image": "images/product-featured-98.jpg", "category": "Skincare"}, {"id": "15", "name": "Hair oil", "price": 22.9, "image": "images/product-featured-101.jpg", "category": "Haircare"}, {"id": "16", "name": "Brightening serum", "price": 15.9, "image": "images/product-featured-102.jpg", "category": "Skincare"}];

function money(n) { return '€'+n.toFixed(2); }
function card(p) { return `<article class="product"><a href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"><h3>${p.name}</h3></a><p class="price">${money(p.price)}</p><button class="add" data-id="${p.id}">Add to Bag</button></article>`; }
const params=new URLSearchParams(location.search);
const results=document.getElementById('search-results'); if(results){const q=params.get('q')||'';document.getElementById('search-label').textContent='Search by: '+q;results.innerHTML=catalog.filter(p=>(p.name+' '+p.category).toLowerCase().includes(q.toLowerCase())).map(card).join('')||'<p>No matching products.</p>';}
const cats=document.getElementById('category-results'); if(cats){const q=params.get('category');cats.innerHTML=catalog.filter(p=>!q||p.category===q).map(card).join('');}
// Forms validate locally only; no real account is created.
document.querySelectorAll('.demo-form:not(#checkout-form)').forEach(function(form) {
    form.addEventListener('submit', function(event) {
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
        message.textContent = 'Form validated successfully. Demo only; no data was saved.';
        form.reset();
        form.querySelectorAll('.toggle-password').forEach(function(button) {
            document.getElementById(button.dataset.target).type = 'password';
            button.textContent = 'Show';
        });
    });
});