// Корзина
let cart = [];

function saveCart() {
    localStorage.setItem('zveropolis_cart', JSON.stringify(cart));
    updateCartUI();
}

function loadCart() {
    const stored = localStorage.getItem('zveropolis_cart');
    if (stored) cart = JSON.parse(stored);
    updateCartUI();
}

function updateCartUI() {
    const count = cart.reduce((sum, i) => sum + i.quantity, 0);
    const cartCountElem = document.getElementById('cartCount');
    if (cartCountElem) cartCountElem.innerText = count;
    
    const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const cartTotalElem = document.getElementById('cartTotal');
    if (cartTotalElem) cartTotalElem.innerText = total;
    
    const container = document.getElementById('cartItemsList');
    if (container) {
        if (cart.length === 0) {
            container.innerHTML = '<p style="text-align:center;">Корзина пуста 🛒</p>';
            return;
        }
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <span><strong>${item.name}</strong> x${item.quantity}</span>
                <span>${item.price * item.quantity} ₽</span>
                <button class="removeItemBtn" data-id="${item.id}" style="background:none; border:none; cursor:pointer; color:#e67e22;">🗑️</button>
            </div>
        `).join('');
        
        document.querySelectorAll('.removeItemBtn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.dataset.id);
                cart = cart.filter(i => i.id !== id);
                saveCart();
            });
        });
    }
}

function addToCart(product) {
    const existing = cart.find(i => i.id === product.id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ 
            id: product.id, 
            name: product.name, 
            price: product.price, 
            quantity: 1
        });
    }
    saveCart();
    alert(`✅ ${product.name} добавлен в корзину!`);
}

document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    
    const cartIcon = document.getElementById('cartIcon');
    const cartModal = document.getElementById('cartModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const clearCartBtn = document.getElementById('clearCartBtn');
    
    if (cartIcon && cartModal) {
        cartIcon.addEventListener('click', () => {
            updateCartUI();
            cartModal.style.display = 'flex';
        });
    }
    
    if (closeModalBtn && cartModal) {
        closeModalBtn.addEventListener('click', () => cartModal.style.display = 'none');
    }
    
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            cart = [];
            saveCart();
        });
    }
    
    window.addEventListener('click', (e) => {
        if (cartModal && e.target === cartModal) cartModal.style.display = 'none';
    });
});