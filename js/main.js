// Получаем модальное окно по id.
const orderDialog = document.getElementById('order-dialog');

// Получаем все кнопки заказа в карточках товаров.
const orderButtons = document.querySelectorAll('.product-card__button');

// Получаем кнопку закрытия модального окна.
const closeDialogButton = document.getElementById('close-order-dialog');

// Получаем скрытое поле, в которое будет записан выбранный товар.
const selectedProductInput = document.getElementById('order-form');

// Перебираем все кнопки «Заказать».
orderButtons.forEach((button) => {
  button.addEventListener('click', () => {
    // Получаем название товара из data-атрибута.
    const productName = button.dataset.product;

    // Записываем название товара в скрытое поле формы.
    selectedProductInput.value = productName;

    // Открываем модальное окно.
    orderDialog.showModal();
  });
});

// Закрываем модальное окно по кнопке «Закрыть».
closeDialogButton.addEventListener('click', () => {
  orderDialog.close();
});

// Получаем форму заявки.
const orderForm = document.getElementById('order-form');

// Получаем сообщение об успешной отправке.
const successMessage = document.getElementById('success-message');

// Обрабатываем отправку формы.
orderForm.addEventListener('submit', (event) => {
  // Отменяем стандартную отправку формы,
  // потому что backend пока не подключён.
  event.preventDefault();

  // Сбрасываем предыдущие признаки ошибок.
  const formElements = Array.from(orderForm.elements);

  formElements.forEach((element) => {
    if (element.willValidate) {
      element.removeAttribute('aria-invalid');
    }
  });

  // Проверяем встроенные HTML-ограничения формы.
  if (!orderForm.checkValidity()) {
    formElements.forEach((element) => {
      if (element.willValidate && !element.checkValidity()) {
        element.setAttribute('aria-invalid', 'true');
      }
    });

    // Показываем стандартные сообщения браузера.
    orderForm.reportValidity();
    return;
  }

  // Показываем сообщение об успешной отправке.
  successMessage.hidden = false;

  // Очищаем форму.
  orderForm.reset();

  // Закрываем модальное окно.
  orderDialog.close();
});

// console.log('Файл main.js подключён');
// console.log(product);
// console.table(product);

// function formatPrice(price) {
//   return `${price} руб.`;
// }

// console.log(formatPrice(product.price));


// function calculateDiscount(price, discountPercent) {
//   return price * discountPercent / 100;
// }

// const discountValue = calculateDiscount(product.price, product.discountPercent);

// console.log(discountValue);

// function calculateFinalPrice(price, discountPercent) {
//   const discountValue = calculateDiscount(price, discountPercent);
//   return price - discountValue;
// }

// const finalPrice = calculateFinalPrice(product.price, product.discountPercent);

// console.log(finalPrice);

// function getProductStatus(product) {
//   if (product.isAvailable) {
//     return 'В наличии';
//   }

//   return 'Нет в наличии';
// }

// console.log(getProductStatus(product));

// function createProductSummary(product) {
//   const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
//   const status = getProductStatus(product);

//   return `${product.title}: ${formatPrice(finalPrice)}. Статус: ${status}.`;
// }

// const productSummary = createProductSummary(product);

// console.log(productSummary);


const messageElement = document.querySelector('.js-message');
const productOutputElement = document.querySelector('.product-output');

if (messageElement) {
  messageElement.textContent = 'Массив товаров и функции обработки данных подключены.';
}

if (productOutputElement) {
  productOutputElement.textContent = [
    `Всего товаров: ${products.length}`,
    `Товаров в наличии: ${countAvailableProducts(products)}`,
    `Средняя цена: ${calculateAveragePrice(products)} руб.`,
    `Результатов поиска "ко": ${searchProducts(products, 'ко').length}`
  ].join('\n');
}


console.log('Файл main.js подключён');
console.log(products);
console.table(products);

function getProductTitles(products) {
  return products.map((product) => product.title);
}

const productTitles = getProductTitles(products);

console.log(productTitles);

function getAvailableProducts(products) {
  return products.filter((product) => product.isAvailable);
}

const availableProducts = getAvailableProducts(products);

console.table(availableProducts);

function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery === '') {
    return products;
  }

  return products.filter((product) => {
    return product.title.toLowerCase().includes(normalizedQuery);
  });
}

const searchResult = searchProducts(products, 'кофе');

console.table(searchResult);

function filterProductsByCategory(products, category) {
  if (category === 'all') {
    return products;
  }

  return products.filter((product) => {
    return product.category === category;
  });
}

const kitchenProducts = filterProductsByCategory(products, 'kitchen');

console.table(kitchenProducts);

function sortProductsByPrice(products, direction = 'asc') {
  const productsCopy = [...products];

  if (direction === 'desc') {
    return productsCopy.sort((a, b) => b.price - a.price);
  }

  return productsCopy.sort((a, b) => a.price - b.price);
}

const productsSortedByPrice = sortProductsByPrice(products, 'asc');

console.table(productsSortedByPrice);

console.table(sortProductsByPrice(products, 'desc'));

function findProductById(products, id) {
  return products.find((product) => product.id === id);
}

const selectedProduct = findProductById(products, 3);

if (selectedProduct) {
  console.log(`Найден товар: ${selectedProduct.title}`);
} else {
  console.log('Товар не найден');
}

function calculateTotalPrice(products) {
  return products.reduce((sum, product) => {
    return sum + product.price;
  }, 0);
}

const totalPrice = calculateTotalPrice(products);

console.log(totalPrice);

function countAvailableProducts(products) {
  return products.filter((product) => product.isAvailable).length;
}

const availableCount = countAvailableProducts(products);

console.log(availableCount);

function calculateAveragePrice(products) {
  if (products.length === 0) {
    return 0;
  }

  const totalPrice = calculateTotalPrice(products);
  return Math.round(totalPrice / products.length);
}

const averagePrice = calculateAveragePrice(products);

console.log(averagePrice);


function getPreparedProducts(products, query, category, sortDirection) {
  let result = [...products];

  result = searchProducts(result, query);
  result = filterProductsByCategory(result, category);
  result = sortProductsByPrice(result, sortDirection);

  return result;
}

const preparedProducts = getPreparedProducts(products, 'ко', 'kitchen', 'asc');

console.table(preparedProducts);


