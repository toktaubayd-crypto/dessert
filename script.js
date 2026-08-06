const STORAGE_PRODUCTS = 'dessertPlanner_products';
const STORAGE_DESSERTS = 'dessertPlanner_desserts';
const STORAGE_CALENDAR = 'dessertPlanner_calendar';
const MAX_PHOTO_WIDTH = 640;
const JPEG_QUALITY = 0.72;

const MONTH_NAMES = [
  'на январь', 'на февраль', 'на март', 'на апрель', 'на май', 'на июнь',
  'на июль', 'на август', 'на сентябрь', 'на октябрь', 'на ноябрь', 'на декабрь',
];

const MONTH_TITLES = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

const WEEKDAY_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

// Built-in recipe library — original compilation, typical calorie values per 100 g.
const RECIPES = [
  { id: 'brownie', name: 'Шоколадный брауни', emoji: '🍫', ingredients: [
    { name: 'Мука', grams: 100, caloriesPer100g: 364 },
    { name: 'Сахар', grams: 150, caloriesPer100g: 387 },
    { name: 'Яйцо', grams: 100, caloriesPer100g: 155 },
    { name: 'Сливочное масло', grams: 100, caloriesPer100g: 717 },
    { name: 'Какао', grams: 50, caloriesPer100g: 228 },
    { name: 'Шоколад', grams: 50, caloriesPer100g: 546 },
  ]},
  { id: 'shortbread', name: 'Песочное печенье', emoji: '🍪', ingredients: [
    { name: 'Мука', grams: 200, caloriesPer100g: 364 },
    { name: 'Сахар', grams: 100, caloriesPer100g: 387 },
    { name: 'Сливочное масло', grams: 100, caloriesPer100g: 717 },
    { name: 'Яйцо', grams: 50, caloriesPer100g: 155 },
  ]},
  { id: 'oat-cookies', name: 'Овсяное печенье с изюмом', emoji: '🍪', ingredients: [
    { name: 'Овсянка', grams: 150, caloriesPer100g: 389 },
    { name: 'Сахар', grams: 80, caloriesPer100g: 387 },
    { name: 'Сливочное масло', grams: 80, caloriesPer100g: 717 },
    { name: 'Яйцо', grams: 50, caloriesPer100g: 155 },
    { name: 'Изюм', grams: 50, caloriesPer100g: 299 },
  ]},
  { id: 'cheese-casserole', name: 'Творожная запеканка', emoji: '🍮', ingredients: [
    { name: 'Творог', grams: 400, caloriesPer100g: 121 },
    { name: 'Яйцо', grams: 100, caloriesPer100g: 155 },
    { name: 'Сахар', grams: 80, caloriesPer100g: 387 },
    { name: 'Крахмал', grams: 30, caloriesPer100g: 381 },
    { name: 'Сметана', grams: 50, caloriesPer100g: 206 },
  ]},
  { id: 'pancakes', name: 'Блины', emoji: '🥞', ingredients: [
    { name: 'Мука', grams: 200, caloriesPer100g: 364 },
    { name: 'Молоко', grams: 300, caloriesPer100g: 60 },
    { name: 'Яйцо', grams: 100, caloriesPer100g: 155 },
    { name: 'Сахар', grams: 30, caloriesPer100g: 387 },
    { name: 'Сливочное масло', grams: 20, caloriesPer100g: 717 },
  ]},
  { id: 'apple-pie', name: 'Шарлотка с яблоками', emoji: '🥧', ingredients: [
    { name: 'Яблоко', grams: 400, caloriesPer100g: 52 },
    { name: 'Мука', grams: 150, caloriesPer100g: 364 },
    { name: 'Сахар', grams: 150, caloriesPer100g: 387 },
    { name: 'Яйцо', grams: 150, caloriesPer100g: 155 },
  ]},
  { id: 'honey-cake', name: 'Медовик', emoji: '🍰', ingredients: [
    { name: 'Мука', grams: 300, caloriesPer100g: 364 },
    { name: 'Мёд', grams: 100, caloriesPer100g: 304 },
    { name: 'Сахар', grams: 150, caloriesPer100g: 387 },
    { name: 'Яйцо', grams: 100, caloriesPer100g: 155 },
    { name: 'Сметана', grams: 400, caloriesPer100g: 206 },
  ]},
  { id: 'curd-cream', name: 'Творожно-сливочный десерт', emoji: '🍨', ingredients: [
    { name: 'Творог', grams: 250, caloriesPer100g: 121 },
    { name: 'Сливки', grams: 200, caloriesPer100g: 337 },
    { name: 'Сахар', grams: 100, caloriesPer100g: 387 },
    { name: 'Какао', grams: 20, caloriesPer100g: 228 },
  ]},
  { id: 'banana-bread', name: 'Банановый хлеб', emoji: '🍌', ingredients: [
    { name: 'Банан', grams: 300, caloriesPer100g: 89 },
    { name: 'Мука', grams: 200, caloriesPer100g: 364 },
    { name: 'Сахар', grams: 100, caloriesPer100g: 387 },
    { name: 'Сливочное масло', grams: 80, caloriesPer100g: 717 },
    { name: 'Яйцо', grams: 100, caloriesPer100g: 155 },
  ]},
  { id: 'choco-mousse', name: 'Шоколадный мусс', emoji: '🍫', ingredients: [
    { name: 'Шоколад', grams: 150, caloriesPer100g: 546 },
    { name: 'Сливки', grams: 200, caloriesPer100g: 337 },
    { name: 'Яйцо', grams: 100, caloriesPer100g: 155 },
    { name: 'Сахар', grams: 30, caloriesPer100g: 387 },
  ]},
  { id: 'yogurt-banana', name: 'Йогуртовый десерт с бананом', emoji: '🍯', ingredients: [
    { name: 'Йогурт', grams: 300, caloriesPer100g: 59 },
    { name: 'Банан', grams: 100, caloriesPer100g: 89 },
    { name: 'Мёд', grams: 30, caloriesPer100g: 304 },
    { name: 'Грецкие орехи', grams: 30, caloriesPer100g: 654 },
  ]},
  { id: 'coconut-candy', name: 'Кокосовые конфеты', emoji: '🥥', ingredients: [
    { name: 'Кокосовая стружка', grams: 150, caloriesPer100g: 660 },
    { name: 'Мёд', grams: 80, caloriesPer100g: 304 },
    { name: 'Сливочное масло', grams: 30, caloriesPer100g: 717 },
  ]},
  { id: 'walnut-cookies', name: 'Ореховое печенье', emoji: '🥜', ingredients: [
    { name: 'Мука', grams: 150, caloriesPer100g: 364 },
    { name: 'Грецкие орехи', grams: 100, caloriesPer100g: 654 },
    { name: 'Сахар', grams: 100, caloriesPer100g: 387 },
    { name: 'Сливочное масло', grams: 100, caloriesPer100g: 717 },
    { name: 'Яйцо', grams: 50, caloriesPer100g: 155 },
  ]},
  { id: 'fruit-jelly', name: 'Фруктовое желе', emoji: '🍮', ingredients: [
    { name: 'Желатин', grams: 20, caloriesPer100g: 355 },
    { name: 'Сахар', grams: 100, caloriesPer100g: 387 },
    { name: 'Яблоко', grams: 200, caloriesPer100g: 52 },
  ]},
  { id: 'syrniki', name: 'Сырники', emoji: '🧀', ingredients: [
    { name: 'Творог', grams: 400, caloriesPer100g: 121 },
    { name: 'Яйцо', grams: 50, caloriesPer100g: 155 },
    { name: 'Мука', grams: 60, caloriesPer100g: 364 },
    { name: 'Сахар', grams: 50, caloriesPer100g: 387 },
  ]},
  { id: 'lemon-pie', name: 'Лимонный пирог', emoji: '🍋', ingredients: [
    { name: 'Мука', grams: 200, caloriesPer100g: 364 },
    { name: 'Сахар', grams: 150, caloriesPer100g: 387 },
    { name: 'Яйцо', grams: 150, caloriesPer100g: 155 },
    { name: 'Сливочное масло', grams: 100, caloriesPer100g: 717 },
    { name: 'Лимон', grams: 60, caloriesPer100g: 29 },
  ]},
  { id: 'vanilla-cupcake', name: 'Ванильный кекс', emoji: '🧁', ingredients: [
    { name: 'Мука', grams: 200, caloriesPer100g: 364 },
    { name: 'Сахар', grams: 150, caloriesPer100g: 387 },
    { name: 'Сливочное масло', grams: 150, caloriesPer100g: 717 },
    { name: 'Яйцо', grams: 150, caloriesPer100g: 155 },
    { name: 'Ванилин', grams: 8, caloriesPer100g: 288 },
  ]},
];

let products = loadJSON(STORAGE_PRODUCTS, []);
let desserts = loadJSON(STORAGE_DESSERTS, []);
let calendar = loadJSON(STORAGE_CALENDAR, {});
let pendingPhotoDataUrl = null;
let calendarViewDate = new Date();
let calendarSelectedDateKey = null;

// --- Elements ---
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = {
  menu: document.getElementById('tab-menu'),
  recipes: document.getElementById('tab-recipes'),
  calendar: document.getElementById('tab-calendar'),
};

const productForm = document.getElementById('product-form');
const productNameInput = document.getElementById('product-name');
const productCaloriesInput = document.getElementById('product-calories');
const productListEl = document.getElementById('product-list');
const productsEmptyEl = document.getElementById('products-empty');
const productFormErrorEl = document.getElementById('product-form-error');

const dessertGridEl = document.getElementById('dessert-grid');
const dessertsEmptyEl = document.getElementById('desserts-empty');
const openDessertFormBtn = document.getElementById('open-dessert-form');

const modal = document.getElementById('dessert-modal');
const closeModalBtn = document.getElementById('close-modal');
const cancelDessertBtn = document.getElementById('cancel-dessert');
const dessertForm = document.getElementById('dessert-form');
const dessertNameInput = document.getElementById('dessert-name');
const dessertPhotoInput = document.getElementById('dessert-photo');
const photoPreview = document.getElementById('photo-preview');
const ingredientsPickerEl = document.getElementById('ingredients-picker');
const calorieTotalEl = document.getElementById('calorie-total');
const currentMonthEl = document.getElementById('current-month');

const recipeGridEl = document.getElementById('recipe-grid');
const recipesEmptyEl = document.getElementById('recipes-empty');

const calendarTitleEl = document.getElementById('calendar-title');
const calendarGridEl = document.getElementById('calendar-grid');
const calPrevBtn = document.getElementById('cal-prev');
const calNextBtn = document.getElementById('cal-next');
const calendarModal = document.getElementById('calendar-modal');
const calendarModalTitle = document.getElementById('calendar-modal-title');
const calendarModalBody = document.getElementById('calendar-modal-body');
const closeCalendarModalBtn = document.getElementById('close-calendar-modal');

// --- Storage helpers ---
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveProducts() {
  localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(products));
}

function saveDesserts() {
  localStorage.setItem(STORAGE_DESSERTS, JSON.stringify(desserts));
}

function saveCalendar() {
  localStorage.setItem(STORAGE_CALENDAR, JSON.stringify(calendar));
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// --- Month label ---
currentMonthEl.textContent = MONTH_NAMES[new Date().getMonth()];

// --- Tabs ---
function setupTabs() {
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      Object.values(tabPanels).forEach(p => p.classList.add('hidden'));
      tabPanels[btn.dataset.tab].classList.remove('hidden');

      if (btn.dataset.tab === 'recipes') renderRecipeSuggestions();
      if (btn.dataset.tab === 'calendar') renderCalendar();
    });
  });
}

// --- Products rendering ---
function renderProducts() {
  productListEl.innerHTML = '';
  productsEmptyEl.classList.toggle('hidden', products.length > 0);

  for (const p of products) {
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="product-info">
        <b>${escapeHtml(p.name)}</b>
        <span>${p.calories} ккал / 100 г</span>
      </div>
    `;
    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = '🗑';
    delBtn.title = 'Удалить продукт';
    delBtn.addEventListener('click', () => deleteProduct(p.id));
    li.appendChild(delBtn);
    productListEl.appendChild(li);
  }

  renderRecipeSuggestions();
}

function deleteProduct(id) {
  products = products.filter(p => p.id !== id);
  saveProducts();
  renderProducts();
}

productForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = productNameInput.value.trim();
  const calories = Number(productCaloriesInput.value);

  if (!name || !Number.isFinite(calories) || calories < 0) {
    productFormErrorEl.textContent = 'Заполните название и калорийность продукта (число ≥ 0).';
    productFormErrorEl.classList.remove('hidden');
    return;
  }
  productFormErrorEl.classList.add('hidden');

  products.push({ id: uid(), name, calories });
  saveProducts();
  renderProducts();

  productForm.reset();
  productNameInput.focus();
});

// --- Desserts rendering ---
function renderDesserts() {
  dessertGridEl.innerHTML = '';
  dessertsEmptyEl.classList.toggle('hidden', desserts.length > 0);

  for (const d of desserts) {
    const card = document.createElement('div');
    card.className = 'dessert-card';

    const photoHtml = d.photo
      ? `<img class="dessert-photo" src="${d.photo}" alt="${escapeHtml(d.name)}">`
      : `<div class="dessert-photo placeholder">${d.emoji || '🍰'}</div>`;

    const ingredientsHtml = d.ingredients.map(ing =>
      `<li>${escapeHtml(ing.name)} — ${ing.grams} г (${ing.calories} ккал)</li>`
    ).join('');

    card.innerHTML = `
      ${photoHtml}
      <div class="dessert-body">
        <h3>${escapeHtml(d.name)}</h3>
        <span class="calorie-badge">${d.totalCalories} ккал</span>
        <ul class="ingredient-tags">${ingredientsHtml}</ul>
        <div class="dessert-footer">
          <button class="delete-btn" title="Удалить десерт">🗑</button>
        </div>
      </div>
    `;

    card.querySelector('.delete-btn').addEventListener('click', () => deleteDessert(d.id));
    dessertGridEl.appendChild(card);
  }
}

function deleteDessert(id) {
  desserts = desserts.filter(d => d.id !== id);
  saveDesserts();

  let calendarChanged = false;
  for (const key of Object.keys(calendar)) {
    if (calendar[key] === id) {
      delete calendar[key];
      calendarChanged = true;
    }
  }
  if (calendarChanged) saveCalendar();

  renderDesserts();
  renderCalendar();
}

// --- Dessert modal ---
function openModal() {
  buildIngredientsPicker();
  pendingPhotoDataUrl = null;
  photoPreview.classList.add('hidden');
  photoPreview.src = '';
  dessertForm.reset();
  updateCalorieTotal();
  modal.classList.remove('hidden');
}

function closeModal() {
  modal.classList.add('hidden');
}

openDessertFormBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
cancelDessertBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

function buildIngredientsPicker() {
  if (products.length === 0) {
    ingredientsPickerEl.innerHTML = '<p class="empty-hint">Сначала добавьте продукты на вкладке «Мои продукты и десерты» слева.</p>';
    return;
  }

  ingredientsPickerEl.innerHTML = '';
  for (const p of products) {
    const row = document.createElement('div');
    row.className = 'ingredient-row';
    row.dataset.productId = p.id;
    row.innerHTML = `
      <span>${escapeHtml(p.name)} <small style="color:var(--text-muted)">(${p.calories} ккал/100г)</small></span>
      <input type="number" class="ingredient-grams" placeholder="грамм" min="0" step="1">
    `;
    row.querySelector('.ingredient-grams').addEventListener('input', updateCalorieTotal);
    ingredientsPickerEl.appendChild(row);
  }
}

function getSelectedIngredients() {
  const rows = ingredientsPickerEl.querySelectorAll('.ingredient-row');
  const result = [];
  rows.forEach(row => {
    const gramsInput = row.querySelector('.ingredient-grams');
    const grams = Number(gramsInput.value);
    if (!Number.isFinite(grams) || grams <= 0) return;

    const product = products.find(p => p.id === row.dataset.productId);
    if (!product) return;

    const calories = Math.round((product.calories * grams) / 100);
    result.push({ productId: product.id, name: product.name, grams, calories });
  });
  return result;
}

function updateCalorieTotal() {
  const ingredients = getSelectedIngredients();
  const total = ingredients.reduce((sum, i) => sum + i.calories, 0);
  calorieTotalEl.textContent = total;
}

// --- Photo upload with resize/compress ---
dessertPhotoInput.addEventListener('change', () => {
  const file = dessertPhotoInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, MAX_PHOTO_WIDTH / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      pendingPhotoDataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
      photoPreview.src = pendingPhotoDataUrl;
      photoPreview.classList.remove('hidden');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
});

// --- Dessert form submit ---
dessertForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = dessertNameInput.value.trim();
  const ingredients = getSelectedIngredients();
  if (!name || ingredients.length === 0) {
    alert('Укажите название десерта и хотя бы один продукт с весом в граммах.');
    return;
  }

  const totalCalories = ingredients.reduce((sum, i) => sum + i.calories, 0);

  desserts.unshift({
    id: uid(),
    name,
    photo: pendingPhotoDataUrl,
    ingredients,
    totalCalories,
    createdAt: Date.now(),
  });

  saveDesserts();
  renderDesserts();
  closeModal();
});

// --- Recipe suggestions ---
function ingredientMatches(productName, ingredientName) {
  const a = productName.trim().toLowerCase();
  const b = ingredientName.trim().toLowerCase();
  return a === b || a.includes(b) || b.includes(a);
}

function matchRecipe(recipe) {
  const checks = recipe.ingredients.map(ing => ({
    ...ing,
    have: products.some(p => ingredientMatches(p.name, ing.name)),
  }));
  const haveCount = checks.filter(c => c.have).length;
  return { checks, haveCount, total: checks.length, ratio: haveCount / checks.length };
}

function renderRecipeSuggestions() {
  recipeGridEl.innerHTML = '';

  if (products.length === 0) {
    recipesEmptyEl.textContent = 'Добавьте продукты на вкладке «Мои продукты и десерты», и здесь появятся подходящие рецепты.';
    recipesEmptyEl.classList.remove('hidden');
    return;
  }

  const matched = RECIPES
    .map(recipe => ({ recipe, match: matchRecipe(recipe) }))
    .filter(m => m.match.haveCount > 0)
    .sort((a, b) => b.match.ratio - a.match.ratio || b.match.haveCount - a.match.haveCount);

  if (matched.length === 0) {
    recipesEmptyEl.textContent = 'Пока нет рецептов, подходящих под ваши продукты. Добавьте больше продуктов (мука, яйцо, сахар и т.д.).';
    recipesEmptyEl.classList.remove('hidden');
    return;
  }

  recipesEmptyEl.classList.add('hidden');

  for (const { recipe, match } of matched) {
    const totalCalories = match.checks.reduce(
      (sum, c) => sum + Math.round((c.caloriesPer100g * c.grams) / 100), 0
    );

    const card = document.createElement('div');
    card.className = 'dessert-card';

    const badgeClass = match.ratio === 1 ? 'match-badge full' : 'match-badge';
    const badgeText = match.ratio === 1
      ? 'Все продукты есть!'
      : `Есть ${match.haveCount} из ${match.total} продуктов`;

    const ingredientsHtml = match.checks.map(c =>
      `<li class="${c.have ? '' : 'missing'}">${c.have ? '✓' : '✗'} ${escapeHtml(c.name)} — ${c.grams} г</li>`
    ).join('');

    card.innerHTML = `
      <div class="dessert-photo placeholder">${recipe.emoji}</div>
      <div class="dessert-body">
        <h3>${escapeHtml(recipe.name)}</h3>
        <span class="${badgeClass}">${badgeText}</span>
        <span class="calorie-badge">${totalCalories} ккал</span>
        <ul class="recipe-ingredient-list">${ingredientsHtml}</ul>
        <div class="dessert-footer">
          <button class="btn btn-primary add-recipe-btn">+ Добавить в мои десерты</button>
        </div>
      </div>
    `;

    card.querySelector('.add-recipe-btn').addEventListener('click', (e) => {
      addRecipeAsDessert(recipe, match, totalCalories);
      const btn = e.currentTarget;
      btn.textContent = 'Добавлено ✓';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '+ Добавить в мои десерты';
        btn.disabled = false;
      }, 1500);
    });

    recipeGridEl.appendChild(card);
  }
}

function addRecipeAsDessert(recipe, match, totalCalories) {
  const ingredients = match.checks.map(c => ({
    productId: null,
    name: c.name,
    grams: c.grams,
    calories: Math.round((c.caloriesPer100g * c.grams) / 100),
  }));

  desserts.unshift({
    id: uid(),
    name: recipe.name,
    emoji: recipe.emoji,
    photo: null,
    ingredients,
    totalCalories,
    createdAt: Date.now(),
  });

  saveDesserts();
  renderDesserts();
}

// --- Calendar ---
function dateKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function renderCalendar() {
  const year = calendarViewDate.getFullYear();
  const month = calendarViewDate.getMonth();
  calendarTitleEl.textContent = `${MONTH_TITLES[month]} ${year}`;

  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leadingBlanks = (firstDay.getDay() + 6) % 7; // Monday-first offset

  calendarGridEl.innerHTML = '';

  for (let i = 0; i < leadingBlanks; i++) {
    const blank = document.createElement('div');
    blank.className = 'calendar-day empty';
    calendarGridEl.appendChild(blank);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const key = dateKey(year, month, day);
    const dessertId = calendar[key];
    const dessert = dessertId ? desserts.find(d => d.id === dessertId) : null;

    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'calendar-day' + (dessert ? ' has-dessert' : '');
    cell.innerHTML = `
      <span class="day-num">${day}</span>
      ${dessert ? `<span class="dessert-label">${dessert.emoji || '🍰'} ${escapeHtml(dessert.name)}</span>` : ''}
    `;
    cell.addEventListener('click', () => openCalendarModal(key));
    calendarGridEl.appendChild(cell);
  }
}

function formatDateTitle(key) {
  const [y, m, d] = key.split('-').map(Number);
  return `${d} ${MONTH_TITLES[m - 1].toLowerCase()} ${y}`;
}

function openCalendarModal(key) {
  calendarSelectedDateKey = key;
  calendarModalTitle.textContent = formatDateTitle(key);

  const assignedId = calendar[key];
  const assignedDessert = assignedId ? desserts.find(d => d.id === assignedId) : null;

  let html = '';

  if (assignedDessert) {
    html += `
      <div class="calendar-pick-item" style="margin-bottom:14px;">
        <span>${assignedDessert.emoji || '🍰'} <b>${escapeHtml(assignedDessert.name)}</b> — ${assignedDessert.totalCalories} ккал</span>
        <button class="btn btn-secondary" id="remove-day-dessert">Убрать</button>
      </div>
    `;
  }

  if (desserts.length === 0) {
    html += `<p class="empty-hint">У вас пока нет ни одного десерта. Сначала добавьте его на вкладке «Мои продукты и десерты» или «Рецепты по продуктам».</p>`;
  } else {
    html += `<label class="field-label">${assignedDessert ? 'Выбрать другой десерт' : 'Выбрать десерт на этот день'}</label>`;
    html += `<div class="calendar-pick-list">`;
    for (const d of desserts) {
      if (assignedDessert && d.id === assignedDessert.id) continue;
      html += `
        <div class="calendar-pick-item" data-dessert-id="${d.id}">
          <span>${d.emoji || '🍰'} ${escapeHtml(d.name)}</span>
          <span>${d.totalCalories} ккал</span>
        </div>
      `;
    }
    html += `</div>`;
  }

  calendarModalBody.innerHTML = html;

  const removeBtn = document.getElementById('remove-day-dessert');
  if (removeBtn) {
    removeBtn.addEventListener('click', () => {
      delete calendar[key];
      saveCalendar();
      renderCalendar();
      closeCalendarModal();
    });
  }

  calendarModalBody.querySelectorAll('.calendar-pick-item[data-dessert-id]').forEach(item => {
    item.addEventListener('click', () => {
      calendar[key] = item.dataset.dessertId;
      saveCalendar();
      renderCalendar();
      closeCalendarModal();
    });
  });

  calendarModal.classList.remove('hidden');
}

function closeCalendarModal() {
  calendarModal.classList.add('hidden');
}

calPrevBtn.addEventListener('click', () => {
  calendarViewDate = new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth() - 1, 1);
  renderCalendar();
});

calNextBtn.addEventListener('click', () => {
  calendarViewDate = new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth() + 1, 1);
  renderCalendar();
});

closeCalendarModalBtn.addEventListener('click', closeCalendarModal);
calendarModal.addEventListener('click', (e) => {
  if (e.target === calendarModal) closeCalendarModal();
});

// --- Utils ---
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// --- Init ---
setupTabs();
renderProducts();
renderDesserts();
renderRecipeSuggestions();
renderCalendar();
