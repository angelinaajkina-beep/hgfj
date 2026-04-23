// Товары (полная копия из catalog.js с добавлением image)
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
    desc: "Полнорационный сухой корм с курицей для активных собак. Содержит все необходимые витамины и минералы для здоровья вашего питомца.",
    specs: "Вес: 2кг, Состав: курица, рис, кукуруза, витамины A, D, E",
    reviews: ["Отличный корм!", "Собака в восторге", "Рекомендую!"],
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
    desc: "Сбалансированный корм для кошек с чувствительным пищеварением. Поддерживает здоровье мочевыводящей системы.",
    specs: "Вес: 1.5кг, Состав: курица, рис, кукурузная мука, животные жиры",
    reviews: ["Отличное качество", "Кошка довольна", "Шерсть блестит"],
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
    desc: "Беззерновой корм для щенков всех пород. Богат белком для правильного роста и развития.",
    specs: "Вес: 2кг, Состав: курица свежая, индейка, сельдь, яйца",
    reviews: ["Лучший корм!", "Щенок растет здоровым", "Отличный состав"],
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
    desc: "Для кошек после стерилизации, контроль веса. Поддерживает здоровье мочевыводящей системы.",
    specs: "Вес: 1.5кг, Состав: курица, кукуруза, пшеница, животные жиры",
    reviews: ["Хороший состав", "Рекомендую", "Кошка ест с удовольствием"],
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
    desc: "Прочный канат для активных игр с собакой. Помогает чистить зубы и массировать десны.",
    specs: "Длина: 35см, Материал: натуральный хлопок",
    reviews: ["Любимая игрушка!", "Прочная", "Собака в восторге"],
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
    desc: "Развивает интеллект, прячет лакомства внутри. Собака будет занята часами в поисках угощения.",
    specs: "Материал: безопасный пластик, 3 уровня сложности",
    reviews: ["Очень интересно", "Собака занята часами", "Рекомендую"],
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
    desc: "Резиновый мяч со звуком для активных игр. Издает забавные звуки при сжатии.",
    specs: "Диаметр: 6см, Материал: натуральный каучук",
    reviews: ["Веселая игрушка", "Собака в восторге", "Любимый мяч"],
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
    desc: "Компактная когтеточка с домиком для кошек. Место для сна и игр в одном флаконе.",
    specs: "Размер: 45x45x50 см, Материал: ДСП, сизаль, плюш",
    reviews: ["Кошка счастлива", "Качественно", "Отличная вещь"],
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
    desc: "Мягкая лежанка с бортиками для комфортного сна. Съемный чехол легко стирается.",
    specs: "Размер: M, 60x50см, Материал: велюр, пенополиуретан",
    reviews: ["Удобная", "Собака спит с удовольствием", "Мягкая"],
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
    desc: "Удобная шлейка для прогулок, светоотражающие вставки для безопасности в темное время суток.",
    specs: "Размеры: S, M, L, Материал: нейлон",
    reviews: ["Отличная шлейка", "Регулируется", "Светоотражатели работают"],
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
    desc: "Натуральные жевательные палочки для чистки зубов. Без искусственных добавок и красителей.",
    specs: "Упаковка: 100г, Состав: говядина, рис, глицерин",
    reviews: ["Собака обожает", "Чистит зубы", "Натуральный состав"],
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
    desc: "Биотин+Омега-3, улучшает качество шерсти и кожи. Подходит для собак и кошек.",
    specs: "60 таблеток, Состав: биотин, омега-3, цинк, витамин E",
    reviews: ["Шерсть блестит!", "Хороший состав", "Результат виден"],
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
        '<p style="text-align:center;">Корзина пуста 🛒</p>';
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
                }" style="color:#e67e22; background:none; border:none; cursor:pointer;"></button>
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

// Загрузка и отображение товара
function loadProduct() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get("id"));

  const product = products.find((p) => p.id === productId);
  const container = document.getElementById("productContainer");

  if (!product) {
    container.innerHTML = '<div class="loader">Товар не найден</div>';
    return;
  }

  // Звезды рейтинга
  const fullStars = Math.floor(product.rating);
  const halfStar = product.rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;
  const ratingStars =
    "★".repeat(fullStars) + (halfStar ? "½" : "") + "☆".repeat(emptyStars);

  // Фото товара
  const imageHtml =
    product.image && product.image !== ""
      ? `<img src="${product.image}" alt="${product.name}" class="product-detail-img" onerror="this.onerror=null; this.src='https://placehold.co/400x400?text=${product.imgIcon}';">`
      : `<span style="font-size:6rem;">${product.imgIcon}</span>`;

  container.innerHTML = `
    <div class="product-detail-page">
      <div class="product-detail">
        <div class="detail-images">
          ${imageHtml}
        </div>
        <div class="detail-info">
          <h1>${product.name}</h1>
          <div class="product-category">${product.category}</div>
          <div class="rating">${ratingStars} (${product.rating})</div>
          <div class="price-block">
            <span class="current-price">${product.price} ₽</span>
            ${
              product.oldPrice
                ? `<span class="old-price">${product.oldPrice} ₽</span>`
                : ""
            }
          </div>
          <p class="product-description">${product.desc}</p>
          <div class="specs">
            <strong>📋 Характеристики:</strong>
            <p>${product.specs}</p>
          </div>
          <button class="btn-primary" id="addToCartBtn">
            Добавить в корзину
          </button>
        </div>
      </div>
      <div class="review-list">
        <h3>Отзывы покупателей (${product.reviews.length})</h3>
        ${product.reviews
          .map(
            (r, index) => `
            <div class="review-item">
              <div class="review-avatar">👤</div>
              <div class="review-content">
                <strong>Покупатель ${index + 1}</strong>
                <p>${r}</p>
              </div>
            </div>
          `
          )
          .join("")}
        <div class="add-review">
          <textarea id="newReview" rows="3" placeholder="Оставьте свой отзыв..."></textarea>
          <button id="submitReview" class="btn-secondary">✉️ Отправить отзыв</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("addToCartBtn").addEventListener("click", () => {
    addToCart(product);
  });

  document.getElementById("submitReview").addEventListener("click", () => {
    const reviewText = document.getElementById("newReview").value.trim();
    if (reviewText) {
      product.reviews.push(reviewText);
      loadProduct();
    } else {
      alert("Напишите отзыв!");
    }
  });
}

// Инициализация корзины и модальных окон
function initCart() {
  const cartIcon = document.getElementById("cartIcon");
  const cartModal = document.getElementById("cartModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const clearCartBtn = document.getElementById("clearCartBtn");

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
}

// Запуск
document.addEventListener("DOMContentLoaded", () => {
  const stored = localStorage.getItem("zveropolis_cart");
  if (stored) cart = JSON.parse(stored);
  updateCartUI();
  initCart();
  loadProduct();
});