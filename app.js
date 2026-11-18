const STORAGE_KEY = 'expiryChef.items';
const DAY_IN_MS = 24 * 60 * 60 * 1000;

const form = document.getElementById('item-form');
const itemList = document.getElementById('item-list');
const formMessage = document.getElementById('form-message');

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
}

function deleteItem(itemId) {
  const items = readItems();
  const updatedItems = items.filter((item) => item.id !== itemId);
  saveItems(updatedItems);
  renderItems();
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
}

form.addEventListener('submit', handleSubmit);
renderItems();
