// Ждём полной загрузки страницы
document.addEventListener("DOMContentLoaded", function() {
    console.log("Скрипт загружен!");

    // ============ БУРГЕР-МЕНЮ ============
    const burgerMenu = document.getElementById('burgerMenu');
    const navLinks = document.getElementById('navLinks');
    
    if (burgerMenu && navLinks) {
        burgerMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            console.log("Бургер меню клик");
        });
    }

    // ============ ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ ============
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        // Проверяем сохранённую тему
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
        }
        
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');
            if (document.body.classList.contains('dark-theme')) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
            console.log("Тема переключена");
        });
    }
 // Применяем сохранённую тему при загрузке страницы
    (function() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
        }
    })();
    // ============ АККОРДЕОН ДЛЯ FAQ ============
    const accordionItems = document.querySelectorAll('.accordion-item');
    console.log("Найдено аккордеонов:", accordionItems.length);
    
    accordionItems.forEach(function(item) {
        const header = item.querySelector('.accordion-header');
        if (header) {
            header.addEventListener('click', function() {
                item.classList.toggle('active');
                console.log("Аккордеон клик");
            });
        }
    });

   

    // ============ ОБРАТНАЯ СВЯЗЬ ============
    const sendBtn = document.getElementById("sendFeedbackBtn");
    if (sendBtn) {
        sendBtn.addEventListener("click", function() {
            const name = document.getElementById("fbName")?.value.trim() || "";
            const msg = document.getElementById("fbMessage")?.value.trim() || "";
            const resultDiv = document.getElementById("fbResult");

            if (name && msg) {
                if (resultDiv) {
                    resultDiv.innerHTML = '<span style="color:green;">✅ Спасибо! Мы ответим в ближайшее время.</span>';
                }
                // Очищаем поля
                if (document.getElementById("fbName")) document.getElementById("fbName").value = "";
                if (document.getElementById("fbPhone")) document.getElementById("fbPhone").value = "";
                if (document.getElementById("fbEmail")) document.getElementById("fbEmail").value = "";
                if (document.getElementById("fbSubject")) document.getElementById("fbSubject").value = "";
                if (document.getElementById("fbMessage")) document.getElementById("fbMessage").value = "";

                setTimeout(function() {
                    if (resultDiv) resultDiv.innerHTML = "";
                }, 5000);
            } else {
                if (resultDiv) {
                    resultDiv.innerHTML = '<span style="color:#d97a2b;">❌ Заполните имя и сообщение</span>';
                }
                setTimeout(function() {
                    if (resultDiv) resultDiv.innerHTML = "";
                }, 3000);
            }
        });
    }

    // ============ СЛАЙДЕР ОТЗЫВОВ ============
    initReviewsSlider();
});

// Функция слайдера
function initReviewsSlider() {
    const slider = document.getElementById('reviewsSlider');
    const prevBtn = document.getElementById('prevReview');
    const nextBtn = document.getElementById('nextReview');
    const dotsContainer = document.getElementById('sliderDots');
    
    if (!slider) {
        console.log("Слайдер не найден");
        return;
    }
    
    let currentIndex = 0;
    let slidesToShow = 3;
    const slides = document.querySelectorAll('.review-card');
    const totalSlides = slides.length;
    
    if (totalSlides === 0) return;
    
    function updateSlidesToShow() {
        if (window.innerWidth <= 768) slidesToShow = 1;
        else if (window.innerWidth <= 1024) slidesToShow = 2;
        else slidesToShow = 3;
        
        const containerWidth = slider.parentElement?.offsetWidth || 800;
        const slideWidth = (containerWidth - 30) / slidesToShow;
        slides.forEach(function(slide) {
            slide.style.flex = '0 0 ' + slideWidth + 'px';
            slide.style.minWidth = slideWidth + 'px';
        });
        
        updateSlider();
        createDots();
    }
    
    function updateSlider() {
        const slideWidth = (slides[0]?.offsetWidth || 300) + 30;
        slider.style.transform = 'translateX(' + (-currentIndex * slideWidth) + 'px)';
        updateDots();
    }
    
    function createDots() {
        if (!dotsContainer) return;
        const dotsCount = Math.ceil(totalSlides / slidesToShow);
        dotsContainer.innerHTML = '';
        for (let i = 0; i < dotsCount; i++) {
            const dot = document.createElement('div');
            dot.classList.add('slider-dot');
            if (i === Math.floor(currentIndex / slidesToShow)) dot.classList.add('active');
            dot.addEventListener('click', function() {
                currentIndex = i * slidesToShow;
                const maxIndex = totalSlides - slidesToShow;
                if (currentIndex > maxIndex) currentIndex = maxIndex;
                if (currentIndex < 0) currentIndex = 0;
                updateSlider();
            });
            dotsContainer.appendChild(dot);
        }
    }
    
    function updateDots() {
        const dots = document.querySelectorAll('.slider-dot');
        const activePage = Math.floor(currentIndex / slidesToShow);
        dots.forEach(function(dot, idx) {
            if (idx === activePage) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    function nextSlide() {
        const maxIndex = totalSlides - slidesToShow;
        if (currentIndex < maxIndex) currentIndex++;
        else currentIndex = 0;
        updateSlider();
    }
    
    function prevSlide() {
        const maxIndex = totalSlides - slidesToShow;
        if (currentIndex > 0) currentIndex--;
        else currentIndex = maxIndex;
        updateSlider();
    }
    
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    window.addEventListener('resize', function() {
        updateSlidesToShow();
    });
    
    updateSlidesToShow();
    console.log("Слайдер инициализирован");
}
 // ============ ТАБЫ ============
  initTabs();
  // ТАБЫ
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));
      
      btn.classList.add('active');
      const activePane = document.getElementById(`tab-${tabId}`);
      if (activePane) activePane.classList.add('active');
    });
  });
}
// ============ ВЫПАДАЮЩЕЕ МЕНЮ ДЛЯ МОБИЛЬНЫХ ============
function initMobileDropdown() {
    const dropdown = document.querySelector('.dropdown');
    if (!dropdown) return;
    
    const dropdownLink = dropdown.querySelector('> a');
    if (!dropdownLink) return;
    
    // Только для мобильных устройств
    if (window.innerWidth <= 768) {
        dropdownLink.addEventListener('click', (e) => {
            e.preventDefault();
            dropdown.classList.toggle('active');
        });
    }
    
    // При изменении размера окна
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            dropdown.classList.remove('active');
        } else {
            dropdownLink.removeEventListener('click', () => {});
            dropdownLink.addEventListener('click', (e) => {
                e.preventDefault();
                dropdown.classList.toggle('active');
            });
        }
    });
}

// Добавьте вызов этой функции в DOMContentLoaded:
// initMobileDropdown();
// Функция для отображения корзины с улучшенным дизайном
function displayCart() {
    const cart = getCart();
    const cartItemsList = document.getElementById('cartItemsList');
    const cartTotalSpan = document.getElementById('cartTotal');
    const cartItemsCountSpan = document.getElementById('cartItemsCount');
    const cartCountBadge = document.getElementById('cartCount');
    
    let total = 0;
    let itemCount = 0;
    
    if (!cartItemsList) return;
    
    if (cart.length === 0) {
        cartItemsList.innerHTML = `
            <div class="empty-cart-message">
                <i class="fas fa-paw"></i>
                <p>Ваша корзина пуста</p>
                <span>Добавьте товары из каталога</span>
            </div>
        `;
        if (cartTotalSpan) cartTotalSpan.textContent = '0';
        if (cartItemsCountSpan) cartItemsCountSpan.textContent = '0';
        if (cartCountBadge) cartCountBadge.textContent = '0';
        return;
    }
    
    let html = '';
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        itemCount += item.quantity;
        
        html += `
            <div class="cart-item" data-index="${index}">
                <div class="cart-item-image">
                    ${item.image ? `<img src="${item.image}" alt="${item.name}">` : '<i class="fas fa-box"></i>'}
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
                </div>
                <div class="cart-item-actions">
                    <button class="quantity-btn dec-quantity" data-index="${index}">-</button>
                    <span class="cart-item-quantity">${item.quantity}</span>
                    <button class="quantity-btn inc-quantity" data-index="${index}">+</button>
                </div>
                <div class="cart-item-total">${itemTotal.toLocaleString()} ₽</div>
                <button class="remove-item" data-index="${index}">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
    });
    
    cartItemsList.innerHTML = html;
    if (cartTotalSpan) cartTotalSpan.textContent = total.toLocaleString();
    if (cartItemsCountSpan) cartItemsCountSpan.textContent = itemCount;
    if (cartCountBadge) cartCountBadge.textContent = itemCount;
    
    // Добавляем обработчики для кнопок
    document.querySelectorAll('.dec-quantity').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(btn.dataset.index);
            decreaseQuantity(index);
        });
    });
    
    document.querySelectorAll('.inc-quantity').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(btn.dataset.index);
            increaseQuantity(index);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(btn.dataset.index);
            removeFromCart(index);
        });
    });
}

// Функции для управления количеством
function decreaseQuantity(index) {
    let cart = getCart();
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }
    saveCart(cart);
    displayCart();
    updateCartCount();
}

function increaseQuantity(index) {
    let cart = getCart();
    cart[index].quantity++;
    saveCart(cart);
    displayCart();
    updateCartCount();
}

function removeFromCart(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    displayCart();
    updateCartCount();
}

function clearCart() {
    if (confirm('Вы уверены, что хотите очистить корзину?')) {
        saveCart([]);
        displayCart();
        updateCartCount();
        showNotification('Корзина очищена', 'success');
    }
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    if (cartCount) cartCount.textContent = count;
}

function showNotification(message, type = 'info') {
    // Создаем уведомление
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4caf50' : '#2196f3'};
        color: white;
        padding: 12px 24px;
        border-radius: 50px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 1001;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Добавляем стили для уведомлений в CSS
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyles);

// Инициализация модального окна
document.addEventListener('DOMContentLoaded', () => {
    const cartIcon = document.getElementById('cartIcon');
    const cartModal = document.getElementById('cartModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const clearCartBtn = document.getElementById('clearCartBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (cartIcon) {
        cartIcon.addEventListener('click', () => {
            displayCart();
            if (cartModal) cartModal.style.display = 'flex';
        });
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            if (cartModal) cartModal.style.display = 'none';
        });
    }
    
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const cart = getCart();
            if (cart.length === 0) {
                showNotification('Корзина пуста!', 'info');
                return;
            }
            showNotification('Оформление заказа - скоро появится!', 'info');
        });
    }
    
    // Закрытие по клику вне окна
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            if (cartModal) cartModal.style.display = 'none';
        }
    });
    
    updateCartCount();
});