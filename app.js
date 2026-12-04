const STORAGE_KEY = 'expiryChef.items';
const DAY_IN_MS = 24 * 60 * 60 * 1000;

const form = document.getElementById('item-form');
const itemList = document.getElementById('item-list');
const formMessage = document.getElementById('form-message');

const PANTRY_STAPLES = new Set(['oil', 'salt', 'sugar', 'water', 'ghee', 'butter']);

const recipeButton = document.getElementById('recipe-button');
const dietFilter = document.getElementById('diet-filter');
const recipeMessage = document.getElementById('recipe-message');
const recipeList = document.getElementById('recipe-list');

let recipes = [];
let recipesLoaded = false;

function readItems() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return [];
    }

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Unable to read items:', error);
    return [];
  }
}

function saveItems(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Unable to save items:', error);
  }
}

function safeDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function getDaysRemaining(expiryDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = safeDate(expiryDate);
  expiry.setHours(0, 0, 0, 0);

  return Math.ceil((expiry.getTime() - today.getTime()) / DAY_IN_MS);
}

function getExpiryStatus(expiryDate) {
  const daysRemaining = getDaysRemaining(expiryDate);

  if (daysRemaining < 0) {
    return 'grey';
  }

  if (daysRemaining <= 2) {
    return 'red';
  }

  if (daysRemaining <= 5) {
    return 'yellow';
  }

  return 'green';
}

function formatDisplayDate(dateString) {
  const date = safeDate(dateString);
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(date);
}

function formatDateType(type) {
  return type === 'use_by' ? 'Use by' : 'Best before';
}

function sortItems(items) {
  return [...items].sort((first, second) => {
    const firstDate = safeDate(first.expiryDate).getTime();
    const secondDate = safeDate(second.expiryDate).getTime();
    return firstDate - secondDate;
  });
}

function showFormMessage(message, isSuccess = false) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${isSuccess ? 'success' : ''}`.trim();
}

function getNewId() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') {
    return window.crypto.randomUUID();
  }

  return `item-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function renderItems() {
  const items = sortItems(readItems().filter((item) => item.status === 'active'));

  if (items.length === 0) {
    itemList.innerHTML = '<li class="empty-state">No items yet. Add your first food.</li>';
    return;
  }

  itemList.innerHTML = '';

  items.forEach((item) => {
    const listItem = document.createElement('li');
    listItem.className = 'item-card';
    listItem.dataset.status = getExpiryStatus(item.expiryDate);

    const header = document.createElement('div');
    header.className = 'item-header';

    const titleWrap = document.createElement('div');
    const title = document.createElement('h3');
    title.className = 'item-name';
    title.textContent = item.name;
    titleWrap.appendChild(title);

    const badge = document.createElement('span');
    badge.className = 'badge';
    const daysRemaining = getDaysRemaining(item.expiryDate);

    if (daysRemaining < 0) {
      badge.textContent = 'Expired';
    } else if (daysRemaining === 0) {
      badge.textContent = 'Today';
    } else {
      badge.textContent = `${daysRemaining} day${daysRemaining === 1 ? '' : 's'} left`;
    }

    header.appendChild(titleWrap);
    header.appendChild(badge);

    const meta = document.createElement('div');
    meta.className = 'item-meta';

    const expiryText = document.createElement('span');
    expiryText.textContent = `Expires ${formatDisplayDate(item.expiryDate)}`;

    const typeText = document.createElement('span');
    typeText.textContent = formatDateType(item.dateType);

    const quantity = document.createElement('span');
    quantity.textContent = item.quantity ? item.quantity : 'No quantity set';

    meta.append(expiryText, typeText, quantity);

    const actions = document.createElement('div');
    actions.className = 'item-actions';

    const usedButton = document.createElement('button');
    usedButton.type = 'button';
    usedButton.className = 'action-button used';
    usedButton.textContent = 'Mark used';
    usedButton.addEventListener('click', () => markItemUsed(item.id));

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'action-button delete';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => deleteItem(item.id));

    actions.append(usedButton, deleteButton);

    listItem.append(header, meta, actions);
    itemList.appendChild(listItem);
  });
}

function markItemUsed(itemId) {
  const items = readItems();
  const updatedItems = items.map((item) => {
    if (item.id === itemId) {
      return { ...item, status: 'used' };
    }
    return item;
  });

  saveItems(updatedItems);
  renderItems();
  if (recipesLoaded) {
    findRecipes();
  }
}

function deleteItem(itemId) {
  const items = readItems();
  const updatedItems = items.filter((item) => item.id !== itemId);
  saveItems(updatedItems);
  renderItems();
  if (recipesLoaded) {
    findRecipes();
  }
}

function handleSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('item-name').value.trim();
  const expiryDate = document.getElementById('expiry-date').value;
  const quantity = document.getElementById('quantity').value.trim();
  const dateType = document.querySelector('input[name="date-type"]:checked').value;

  if (!name) {
    showFormMessage('Please enter a food name.');
    return;
  }

  if (!expiryDate) {
    showFormMessage('Please choose an expiry date.');
    return;
  }

  const parsedDate = safeDate(expiryDate);
  if (Number.isNaN(parsedDate.getTime())) {
    showFormMessage('Please use a valid expiry date.');
    return;
  }

  const items = readItems();
  const nextItem = {
    id: getNewId(),
    name,
    expiryDate,
    dateType,
    quantity: quantity || 'Not set',
    status: 'active',
    addedAt: new Date().toISOString()
  };

  items.push(nextItem);
  saveItems(items);

  form.reset();
  const defaultType = document.querySelector('input[name="date-type"][value="use_by"]');
  if (defaultType) {
    defaultType.checked = true;
  }

  showFormMessage('Item added successfully.', true);
  renderItems();
  if (recipesLoaded) {
    findRecipes();
  }
}

function normalizeIngredient(value) {
  const normalized = String(value).trim().toLowerCase();

  if (normalized.endsWith('ies') && normalized.length > 3) {
    return `${normalized.slice(0, -3)}y`;
  }

  if (normalized.endsWith('oes') && normalized.length > 3) {
    return normalized.slice(0, -2);
  }

  if (/(ches|shes|sses|xes|zes)$/.test(normalized) && normalized.length > 4) {
    return normalized.slice(0, -2);
  }

  if (normalized.endsWith('s') && !normalized.endsWith('ss') && normalized.length > 2) {
    return normalized.slice(0, -1);
  }

  return normalized;
}

function getDietCategory(diet) {
  const normalized = String(diet).trim().toLowerCase().replace(/[^a-z]+/g, '_');

  if (normalized.includes('egg')) {
    return 'veg_egg';
  }

  if (normalized.includes('veg') || normalized.includes('vegetarian')) {
    return 'veg';
  }

  return 'non_veg';
}

async function loadRecipes() {
  if (recipesLoaded) {
    findRecipes();
    return;
  }

  try {
    recipeButton.disabled = true;
    recipeMessage.textContent = 'Loading recipes...';

    const response = await fetch('recipes.json');
    if (!response.ok) {
      throw new Error(`Recipe request failed with status ${response.status}`);
    }

    const loadedRecipes = await response.json();
    if (!Array.isArray(loadedRecipes)) {
      throw new Error('recipes.json must contain a list of recipes');
    }

    recipes = loadedRecipes;
    recipesLoaded = true;
    findRecipes();
  } catch (error) {
    console.error('Unable to load recipes:', error);
    recipeMessage.textContent = 'Recipes could not be loaded. Check your connection and try again.';
  } finally {
    recipeButton.disabled = false;
  }
}

function recipeEmoji(recipe) {
  const ingredientNames = Array.isArray(recipe.ingredients)
    ? recipe.ingredients.join(' ')
    : '';
  const searchText = `${recipe.name || ''} ${ingredientNames}`.toLowerCase();

  if (/rice/.test(searchText)) return '🍚';
  if (/egg/.test(searchText)) return '🥚';
  if (/dal|lentil|soup/.test(searchText)) return '🥣';
  if (/roti|paratha|chapati|puri|dosa/.test(searchText)) return '🫓';
  if (/chicken|mutton/.test(searchText)) return '🍗';
  if (/fish|prawn/.test(searchText)) return '🐟';
  if (/kheer|halwa|payasam/.test(searchText)) return '🍮';
  if (/tea|chai|lassi|shake/.test(searchText)) return '🥤';
  if (/chutney|raita|salad/.test(searchText)) return '🥗';

  return '🍛';
}

function findRecipes() {
  const activeItems = sortItems(readItems().filter((item) => {
    return item.status === 'active' && getDaysRemaining(item.expiryDate) >= 0;
  }));

  if (activeItems.length === 0) {
    recipeMessage.textContent = 'Add a non-expired food item to find recipes.';
    recipeList.innerHTML = '';
    return;
  }

  const diet = dietFilter.value;
  const pantryNames = new Map();

  activeItems.forEach((item) => {
    const name = normalizeIngredient(item.name);
    if (name && !PANTRY_STAPLES.has(name)) {
      pantryNames.set(name, getDaysRemaining(item.expiryDate));
    }
  });

  const matches = [];

  recipes.forEach((recipe) => {
    const recipeDiet = getDietCategory(recipe.diet);

    if (diet === 'veg' && recipeDiet !== 'veg') {
      return;
    }

    if (diet === 'veg_egg' && recipeDiet === 'non_veg') {
      return;
    }

    const ingredientNames = Array.isArray(recipe.ingredients)
      ? recipe.ingredients.map(normalizeIngredient)
      : [];

    const relevantIngredients = ingredientNames.filter((ingredientName) => {
      return ingredientName && !PANTRY_STAPLES.has(ingredientName);
    });

    const missing = [];
    const matchedItems = [];

    relevantIngredients.forEach((ingredientName) => {
      if (pantryNames.has(ingredientName)) {
        matchedItems.push(ingredientName);
      } else {
        missing.push(ingredientName);
      }
    });

    if (matchedItems.length > 0) {
      const soonExpiringCount = matchedItems.filter((ingredientName) => {
        return pantryNames.get(ingredientName) <= 5;
      }).length;

      matches.push({
        recipe,
        missing,
        matchedItems,
        soonExpiringCount,
        matchRatio: matchedItems.length / relevantIngredients.length,
        matchCount: matchedItems.length
      });
    }
  });

  matches.sort((first, second) => {
    if (first.soonExpiringCount !== second.soonExpiringCount) {
      return second.soonExpiringCount - first.soonExpiringCount;
    }

    if (first.matchRatio !== second.matchRatio) {
      return second.matchRatio - first.matchRatio;
    }

    if (first.missing.length !== second.missing.length) {
      return first.missing.length - second.missing.length;
    }

    return String(first.recipe.name).localeCompare(String(second.recipe.name));
  });

  renderRecipes(matches);
}

function renderRecipes(matches) {
  recipeList.innerHTML = '';

  if (matches.length === 0) {
    recipeMessage.textContent = 'No matching recipes found.';
    return;
  }

  recipeMessage.textContent = 'Top 10 matches.';

  matches.slice(0, 10).forEach((match) => {
    const recipe = match.recipe;
    const card = document.createElement('article');
    card.className = 'recipe-card';

    const header = document.createElement('div');
    header.className = 'recipe-header';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'recipe-title-wrap';

    const emoji = document.createElement('span');
    emoji.className = 'recipe-emoji';
    emoji.setAttribute('aria-hidden', 'true');
    emoji.textContent = recipeEmoji(recipe);

    const title = document.createElement('h3');
    title.textContent = recipe.name;

    titleWrap.append(emoji, title);

    const time = document.createElement('span');
    time.className = 'recipe-time';
    time.textContent = `${recipe.time_mins} min`;

    header.append(titleWrap, time);

    const diet = document.createElement('p');
    diet.className = 'recipe-diet';
    diet.textContent = String(recipe.diet).replace(/_/g, ' ');

    const matchedTitle = document.createElement('p');
    matchedTitle.className = 'missing-title';
    matchedTitle.textContent = `You have: ${match.matchedItems.join(', ')}`;

    const missingTitle = document.createElement('p');
    missingTitle.className = 'missing-title';

    if (match.missing.length === 0) {
      missingTitle.textContent = 'You have all the ingredients.';
    } else {
      missingTitle.textContent = `Missing: ${match.missing.join(', ')}`;
    }

    card.append(header, diet, matchedTitle, missingTitle);

    if (Array.isArray(recipe.steps) && recipe.steps.length > 0) {
      const steps = document.createElement('ol');
      steps.className = 'recipe-steps';

      recipe.steps.forEach((step) => {
        const listItem = document.createElement('li');
        listItem.textContent = step;
        steps.appendChild(listItem);
      });

      card.appendChild(steps);
    }

    recipeList.appendChild(card);
  });
}

form.addEventListener('submit', handleSubmit);
renderItems();
recipeButton.addEventListener('click', loadRecipes);
dietFilter.addEventListener('change', () => {
  if (recipesLoaded) {
    findRecipes();
  }
});
