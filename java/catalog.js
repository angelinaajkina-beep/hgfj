// Товары для каталога - 12 штук
const products = [
  {
    id: 1,
    name: "Корм Purina ONE для собак",
    price: 1250,
    oldPrice: 1500,
    imgIcon: "🍖",
    image: "img/purina-one.jpg",
    category: "Корм",
    rating: 4.8,
    desc: "Полнорационный сухой корм с курицей для активных собак.",
    specs: "Вес 2кг, без зерна",
    reviews: ["Отличный корм!", "Собака в восторге"],
  },
  {
    id: 2,
    name: "Корм Royal Canin для кошек",
    price: 1890,
    oldPrice: 2200,
    imgIcon: "🐟",
    image: "img/orig.webp",
    category: "Корм",
    rating: 4.9,
    desc: "Сбалансированный корм для кошек с чувствительным пищеварением.",
    specs: "Вес 1.5кг",
    reviews: ["Отличное качество", "Кошка довольна"],
  },
  {
    id: 3,
    name: "Корм Acana для щенков",
    price: 2450,
    oldPrice: 2900,
    imgIcon: "🐕",
    image: "img/acana.webp",
    category: "Корм",
    rating: 4.9,
    desc: "Беззерновой корм для щенков всех пород.",
    specs: "Вес 2кг",
    reviews: ["Лучший корм!", "Щенок растет здоровым"],
  },
  {
    id: 4,
    name: "Корм Hill's для стерилизованных",
    price: 2100,
    oldPrice: null,
    imgIcon: "🐈",
    image: "img/hills.jpg",
    category: "Корм",
    rating: 4.7,
    desc: "Для кошек после стерилизации, контроль веса.",
    specs: "Вес 1.5кг",
    reviews: ["Хороший состав", "Рекомендую"],
  },
  {
    id: 5,
    name: "Игрушка-канатик",
    price: 450,
    oldPrice: null,
    imgIcon: "🧶",
    image: "img/kanatik.webp",
    category: "Игрушка",
    rating: 4.5,
    desc: "Прочный канат для активных игр с собакой.",
    specs: "Длина 35см, хлопок",
    reviews: ["Любимая игрушка!", "Прочная"],
  },
  {
    id: 6,
    name: "Игрушка-головоломка",
    price: 890,
    oldPrice: 1200,
    imgIcon: "🧩",
    image: "img/golovolomka.jpeg",
    category: "Игрушка",
    rating: 4.7,
    desc: "Развивает интеллект, прячет лакомства внутри.",
    specs: "Пластик, 3 уровня сложности",
    reviews: ["Очень интересно", "Собака занята часами"],
  },
  {
    id: 7,
    name: "Мяч пищалка",
    price: 320,
    oldPrice: null,
    imgIcon: "⚽",
    image: "img/ball.jpg",
    category: "Игрушка",
    rating: 4.4,
    desc: "Резиновый мяч со звуком для активных игр.",
    specs: "Диаметр 6см",
    reviews: ["Веселая игрушка", "Собака в восторге"],
  },
  {
    id: 8,
    name: "Когтеточка-домик",
    price: 2890,
    oldPrice: 3500,
    imgIcon: "🏠",
    image: "img/kogtetochka.jpg",
    category: "Аксессуар",
    rating: 4.9,
    desc: "Компактная когтеточка с домиком для кошек.",
    specs: "45x45x50 см",
    reviews: ["Кошка счастлива", "Качественно"],
  },
  {
    id: 9,
    name: "Лежанка для собак",
    price: 1890,
    oldPrice: 2500,
    imgIcon: "🛏️",
    image: "img/lezhanka.jpg",
    category: "Аксессуар",
    rating: 4.6,
    desc: "Мягкая лежанка с бортиками для комфортного сна.",
    specs: "Размер M, 60x50см",
    reviews: ["Удобная", "Собака спит с удовольствием"],
  },
  {
    id: 10,
    name: "Шлейка с светоотражателями",
    price: 790,
    oldPrice: 990,
    imgIcon: "🦺",
    image: "img/shleyka.webp",
    category: "Аксессуар",
    rating: 4.8,
    desc: "Удобная шлейка для прогулок, светоотражающие вставки.",
    specs: "Размеры S, M, L",
    reviews: ["Отличная шлейка", "Регулируется"],
  },
  {
    id: 11,
    name: "Лакомства жевательные",
    price: 350,
    oldPrice: null,
    imgIcon: "🍖",
    image: "img/lakomstvo.webp",
    category: "Лакомство",
    rating: 4.7,
    desc: "Натуральные жевательные палочки для чистки зубов.",
    specs: "Упаковка 100г",
    reviews: ["Собака обожает", "Чистит зубы"],
  },
  {
    id: 12,
    name: "Витамины для шерсти",
    price: 620,
    oldPrice: 790,
    imgIcon: "💊",
    image: "img/vitaminy.jpg",
    category: "Здоровье",
    rating: 4.7,
    desc: "Биотин+Омега-3, улучшает качество шерсти и кожи.",
    specs: "60 таблеток",
    reviews: ["Шерсть блестит!", "Хороший состав"],
  },
];

// Корзина
let cart = JSON.parse(localStorage.getItem("zveropolis_cart")) || [];

function saveCart() {
  localStorage.setItem("zveropolis_cart", JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.quantity, 0);
  const cartCountElem = document.getElementById("cartCount");
  if (cartCountElem) cartCountElem.innerText = count;

  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const cartTotalElem = document.getElementById("cartTotal");
  if (cartTotalElem) cartTotalElem.innerText = total;

  const container = document.getElementById("cartItemsList");
  if (container) {
    if (cart.length === 0) {
      container.innerHTML =
        '<p style="text-align:center;">Корзина пуста</p>';
      return;
    }
    container.innerHTML = cart
      .map(
        (item) => `
            <div class="cart-item">
                <span><strong>${item.name}</strong> x${item.quantity}</span>
                <span>${item.price * item.quantity} ₽</span>
                <button class="removeItemBtn" data-id="${
                  item.id
                }" style="color:#e67e22; background:none; border:none; cursor:pointer;">🗑️</button>
            </div>
        `
      )
      .join("");

    document.querySelectorAll(".removeItemBtn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        cart = cart.filter((i) => i.id !== id);
        saveCart();
      });
    });
  }
}

function addToCart(product) {
  const existing = cart.find((i) => i.id === product.id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
    });
  }
  saveCart();
  alert(`✅ ${product.name} добавлен в корзину!`);
}

// Переход на страницу товара
function goToProductPage(productId) {
  window.location.href = `product.html?id=${productId}`;
}

// Рендер каталога (ИСПРАВЛЕНО - теперь с фото!)
function renderCatalog() {
  console.log("renderCatalog запущен");

  let filteredProducts = [...products];

  // Фильтр по категории
  const categoryFilter = document.getElementById("categoryFilter");
  if (categoryFilter && categoryFilter.value !== "all") {
    filteredProducts = filteredProducts.filter(
      (p) => p.category === categoryFilter.value
    );
  }

  // Фильтр по цене
  const priceFilter = document.getElementById("priceFilter");
  if (priceFilter) {
    const maxPrice = parseInt(priceFilter.value);
    filteredProducts = filteredProducts.filter((p) => p.price <= maxPrice);
  }

  // Поиск
  const searchInput = document.getElementById("searchInput");
  if (searchInput && searchInput.value) {
    const searchTerm = searchInput.value.toLowerCase();
    filteredProducts = filteredProducts.filter((p) =>
      p.name.toLowerCase().includes(searchTerm)
    );
  }

  // Сортировка
  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    const sortBy = sortSelect.value;
    switch (sortBy) {
      case "price-asc":
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "popular":
        filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
    }
  }

  // Счетчик
  const countElem = document.getElementById("productsCount");
  if (countElem) {
    countElem.innerHTML = `Показано ${filteredProducts.length} из ${products.length} товаров`;
  }

  // Сетка
  const grid = document.getElementById("catalogGrid");
  if (!grid) {
    console.error("catalogGrid не найден!");
    return;
  }

  if (filteredProducts.length === 0) {
    grid.innerHTML = '<div class="no-results">😔 Товаров не найдено</div>';
    return;
  }

  // ========== ГЛАВНОЕ ИСПРАВЛЕНИЕ ТУТ ==========
  // Теперь показываем ФОТО, а не эмодзи!
  let html = "";
  for (let i = 0; i < filteredProducts.length; i++) {
    const p = filteredProducts[i];
    const stars =
      "★".repeat(Math.floor(p.rating)) + "☆".repeat(5 - Math.floor(p.rating));
    
    // Определяем путь к фото (если есть) или показываем эмодзи
    let imageHtml = '';
    if (p.image && p.image !== '') {
      imageHtml = `<img src="${p.image}" alt="${p.name}" class="product-img-real" onerror="this.onerror=null; this.parentElement.innerHTML='<i class=\'fas fa-paw\'></i> ${p.imgIcon}';">`;
    } else {
      imageHtml = `<i class="fas fa-paw"></i> ${p.imgIcon}`;
    }
    
    html += `
      <div class="product-card" data-id="${p.id}">
        <div class="product-img">
          ${imageHtml}
        </div>
        <div class="product-info">
          <h4>${p.name}</h4>
          <div class="product-category">${p.category}</div>
          <div class="price">
            ${p.price}₽ 
            ${p.oldPrice ? `<span class="old-price">${p.oldPrice}₽</span>` : ""}
          </div>
          <div class="rating">${stars} (${p.rating})</div>
          <button class="add-to-cart-btn" data-id="${p.id}">В корзину</button>
          
        </div>
      </div>
    `;
  }
  grid.innerHTML = html;

  // Клик по карточке товара (переход на страницу)
  document.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (
        !e.target.classList.contains("add-to-cart-btn") &&
        !e.target.classList.contains("view-product-btn")
      ) {
        const id = parseInt(card.dataset.id);
        goToProductPage(id);
      }
    });
  });

  // Кнопка "В корзину"
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      const product = products.find((p) => p.id === id);
      if (product) addToCart(product);
    });
  });

  // Кнопка "Подробнее"
  document.querySelectorAll(".view-product-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      goToProductPage(id);
    });
  });
}

// Инициализация
function init() {
  console.log("init запущен");

  const categoryFilter = document.getElementById("categoryFilter");
  const priceFilter = document.getElementById("priceFilter");
  const priceValue = document.getElementById("priceValue");
  const sortSelect = document.getElementById("sortSelect");
  const searchInput = document.getElementById("searchInput");
  const cartIcon = document.getElementById("cartIcon");
  const cartModal = document.getElementById("cartModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const clearCartBtn = document.getElementById("clearCartBtn");

  if (categoryFilter) categoryFilter.addEventListener("change", renderCatalog);
  if (priceFilter) {
    priceFilter.addEventListener("input", () => {
      if (priceValue) priceValue.innerText = priceFilter.value;
      renderCatalog();
    });
  }
  if (sortSelect) sortSelect.addEventListener("change", renderCatalog);
  if (searchInput) searchInput.addEventListener("input", renderCatalog);

  if (cartIcon && cartModal) {
    cartIcon.addEventListener("click", () => {
      updateCartUI();
      cartModal.style.display = "flex";
    });
  }
  if (closeModalBtn && cartModal)
    closeModalBtn.addEventListener(
      "click",
      () => (cartModal.style.display = "none")
    );
  if (clearCartBtn)
    clearCartBtn.addEventListener("click", () => {
      cart = [];
      saveCart();
    });

  window.addEventListener("click", (e) => {
    if (cartModal && e.target === cartModal) cartModal.style.display = "none";
  });

  const stored = localStorage.getItem("zveropolis_cart");
  if (stored) cart = JSON.parse(stored);
  updateCartUI();
  renderCatalog();
}

document.addEventListener("DOMContentLoaded", init);