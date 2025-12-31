// Product Data
const products = [
    { id: 1, name: 'Linen Shirt', price: 45, category: 'shirts', img: 'https://static.vecteezy.com/system/resources/previews/066/813/600/large_2x/white-linen-stand-collar-shirt-hanging-near-window-photo.jpg' },
    { id: 2, name: 'Urban Jacket', price: 90, category: 'jackets', img: 'https://images.unsplash.com/photo-1727516299214-c4d54704b045?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 3, name: 'Cotton Chinos', price: 55, category: 'pants', img: 'https://media.istockphoto.com/id/174863775/photo/folded-pants.jpg?s=612x612&w=0&k=20&c=n9jg4TefXWCEQDML8Ei-yPOzo1FkgPQjtovqSvpT31g=' },
    { id: 4, name: 'Denim Jacket', price: 85, category: 'jackets', img: 'https://media.istockphoto.com/id/475570206/photo/denim-jacket.jpg?s=612x612&w=0&k=20&c=-RlIxj6nOvJYyIMu_GS8MYUzRLw3IEVwDXen-x5JSKY=' },
    { id: 5, name: 'Suede Boots', price: 120, category: 'accessories', img: 'https://media.istockphoto.com/id/1033491216/photo/black-suede-boots-for-men.jpg?s=170667a&w=0&k=20&c=YeVJ2WIkMHA3Ll-LdeU3tD6stfnrvUXJJ_O9A-DKc_o=' },
    { id: 6, name: 'Classic Tee', price: 25, category: 'shirts', img: 'https://media.istockphoto.com/id/1059621530/photo/grey-heathered-shortsleeve-cotton-tshirt-on-invisible-mannequin-isolated.jpg?s=612x612&w=0&k=20&c=sLGoe0y3SitgmNLnqh3mNi-YIpoodum4gpD8qYr4CcI=' },
    { id: 7, name: 'Wool Scarf', price: 35, category: 'accessories', img: 'https://media.istockphoto.com/id/1194813935/photo/knitted-classic-blue-scarf-texture.jpg?s=612x612&w=0&k=20&c=lkRlN8e6KEJUu2GDuZ9QG-Yt2MNo2qvG_Ytrq9jsA0U=' },
    { id: 8, name: 'Leather Belt', price: 40, category: 'accessories', img: 'https://media.istockphoto.com/id/523818848/photo/brown-leather-belt.jpg?s=612x612&w=0&k=20&c=DxKzRhgSVBl05Jtky4CrR9vf46twZRIZZhN5vXERPls=' }
];

// App State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCategory = 'all';

// DOM Elements
const cartCountBadge = document.getElementById('cart-count');
const productGrid = document.getElementById('product-grid');
const cartContainer = document.getElementById('cart-container');
const cartSummary = document.getElementById('cart-summary');
const emptyCartMsg = document.getElementById('empty-cart-msg');
const cartTotalPrice = document.getElementById('cart-total-price');
const contactForm = document.getElementById('contact-form');
const checkoutForm = document.getElementById('checkout-form');
const toastInfo = document.getElementById('toast');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();

    if (productGrid) renderShop(); // Initial render with 'all'
    if (cartContainer) renderCart();
    if (contactForm) attachContactListener();
    if (checkoutForm) attachCheckoutListener();
});

// Logic Functions

function updateCartCount() {
    if (cartCountBadge) {
        cartCountBadge.textContent = cart.length;
    }
}

function formatPrice(price) {
    return '$' + price.toFixed(2);
}

// --- SHOP PAGE ---
function renderShop() {
    // Filter products
    const filtered = currentCategory === 'all'
        ? products
        : products.filter(p => p.category === currentCategory);

    productGrid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${formatPrice(p.price)}</p>
            <button class="btn-add" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join('');
}

// Global scope for HTML onclick access
window.filterShop = function (category) {
    currentCategory = category;

    // Update Active Button State
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase() === category || (category === 'all' && btn.innerText === 'All')) {
            btn.classList.add('active');
        }
    });

    renderShop();
};

window.addToCart = function (id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    cart.push(product);
    saveCart();
    showToast('Added to Cart!');
};

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function showToast(msg) {
    if (!toastInfo) return;
    toastInfo.textContent = msg;
    toastInfo.className = 'show';
    setTimeout(() => { toastInfo.className = toastInfo.className.replace('show', ''); }, 3000);
}

// --- CART PAGE ---
function renderCart() {
    if (cart.length === 0) {
        cartContainer.style.display = 'none';
        cartSummary.style.display = 'none';
        emptyCartMsg.style.display = 'block';
        return;
    }

    cartContainer.style.display = 'block';
    emptyCartMsg.style.display = 'none';
    cartSummary.style.display = 'block';

    const tableHeader = `
        <table class="cart-table">
            <thead>
                <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
    `;

    const rows = cart.map((item, index) => `
        <tr>
            <td style="display: flex; align-items: center; gap: 15px;">
                <img src="${item.img}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;">
                ${item.name}
            </td>
            <td>${formatPrice(item.price)}</td>
            <td><button class="remove-btn" onclick="removeFromCart(${index})">Remove</button></td>
        </tr>
    `).join('');

    const tableFooter = `</tbody></table>`;

    cartContainer.innerHTML = tableHeader + rows + tableFooter;

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotalPrice.textContent = formatPrice(total);
}

window.removeFromCart = function (index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
};

// --- CONTACT FORM ---
function attachContactListener() {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (res.ok) {
                alert('Message Sent and Saved to Database!');
                contactForm.reset();
            } else {
                alert('Error sending message.');
            }
        } catch (err) {
            console.error(err);
            alert('Server error.');
        }
    });
}

// --- CHECKOUT FORM ---
window.togglePayment = function (method) {
    const cardDetails = document.getElementById('card-details');
    const cardInputs = cardDetails.querySelectorAll('input');

    if (method === 'cod') {
        cardDetails.classList.add('hidden');
        cardInputs.forEach(input => input.required = false);
    } else {
        cardDetails.classList.remove('hidden');
        cardInputs.forEach(input => input.required = true);
    }
};

function attachCheckoutListener() {
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('fullname').value;
        const processingOverlay = document.getElementById('processing-overlay');

        // Show Processing
        if (processingOverlay) processingOverlay.style.display = 'flex';

        setTimeout(() => {
            cart = [];
            saveCart();
            localStorage.setItem('lastOrderName', name);
            window.location.href = 'confirmation.html';
        }, 2000);
    });
}
