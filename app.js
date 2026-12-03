'use strict';

const STORAGE_KEY = 'huellitas_registros_demo_v1';
const BASE_TOTAL = 24;
const BASE_DOGS = 15;
const BASE_CATS = 9;

const views = {
  dashboard: document.getElementById('view-dashboard'),
  register: document.getElementById('view-register'),
  confirmation: document.getElementById('view-confirmation')
};
const pageTitle = document.getElementById('page-title');
const form = document.getElementById('animal-form');

function getSavedAnimals() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.warn('No fue posible leer los registros locales.', error);
    return [];
  }
}

function saveAnimal(animal) {
  const animals = getSavedAnimals();
  animals.push(animal);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(animals));
    return true;
  } catch (error) {
    console.error('No fue posible guardar el registro local...', error);
    return false;
  }
}

function showView(viewName) {
  if (!Object.prototype.hasOwnProperty.call(views, viewName)) return;
  Object.entries(views).forEach(([name, element]) => {
    const isActive = name === viewName;
    element.classList.toggle('active', isActive);
    element.hidden = !isActive;
  });

  document.querySelectorAll('.nav-item').forEach((button) => {
    const isActive = button.dataset.view === viewName;
    button.classList.toggle('active', isActive);
    if (isActive) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });

  const titles = { dashboard: 'Panel de gestión', register: 'Registrar ingreso', confirmation: 'Ingreso registrado' };
  pageTitle.textContent = titles[viewName];
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (viewName === 'dashboard') updateDashboard();
  if (viewName === 'register') document.getElementById('animal-name').focus({ preventScroll: true });
}

document.querySelectorAll('[data-view]').forEach((button) => {
  button.addEventListener('click', () => showView(button.dataset.view));
});

function formatDate(dateString) {
  if (!dateString) return '—';
  const parts = dateString.split('-');
  if (parts.length !== 3) return dateString;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function updateDashboard() {
  const saved = getSavedAnimals();
  const dogs = saved.filter((animal) => animal.species === 'Perro').length;
  const cats = saved.filter((animal) => animal.species === 'Gato').length;
  document.getElementById('total-count').textContent = BASE_TOTAL + saved.length;
  document.getElementById('dog-count').textContent = BASE_DOGS + dogs;
  document.getElementById('cat-count').textContent = BASE_CATS + cats;

  const tbody = document.getElementById('recent-animals');
  const recent = saved.slice(-4).reverse();
  const rows = recent.map((animal) => {
    const icon = animal.species === 'Gato' ? '🐱' : '🐶';
    const animalClass = animal.species === 'Gato' ? 'cat' : 'dog';
    const stateClass = animal.health === 'Estable' ? 'status-green' : (animal.health === 'En observación' ? 'status-amber' : 'status-red');
    return `<tr>
      <td><span class="animal-cell"><span class="animal-avatar ${animalClass}" aria-hidden="true">${icon}</span><span><strong>${escapeHTML(animal.name)}</strong><small>${escapeHTML(animal.code)}</small></span></span></td>
      <td>${escapeHTML(animal.species)}</td><td>${formatDate(animal.entryDate)}</td>
      <td><span class="status ${stateClass}">${escapeHTML(animal.health)}</span></td>
    </tr>`;
  });

  // Se conservan las filas ficticias como referencia y se agregan los ingresos del prototipo.
  const sampleRows = `
    <tr><td><span class="animal-cell"><span class="animal-avatar dog" aria-hidden="true">🐶</span><span><strong>Max</strong><small>ALB-0021</small></span></span></td><td>Perro</td><td>18/11/2026</td><td><span class="status status-green">Estable</span></td></tr>
    <tr><td><span class="animal-cell"><span class="animal-avatar cat" aria-hidden="true">🐱</span><span><strong>Michi</strong><small>ALB-0022</small></span></span></td><td>Gato</td><td>20/11/2026</td><td><span class="status status-amber">En observación</span></td></tr>
    <tr><td><span class="animal-cell"><span class="animal-avatar dog" aria-hidden="true">🐶</span><span><strong>Luna</strong><small>ALB-0023</small></span></span></td><td>Perro</td><td>25/11/2026</td><td><span class="status status-green">Estable</span></td></tr>`;
  tbody.innerHTML = rows.length ? rows.join('') + sampleRows : sampleRows;
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  })[character]);
}

function setTodayAsDefault() {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  document.getElementById('entry-date').value = localDate;
}

function clearErrors() {
  ['animal-name', 'species', 'entry-date', 'health'].forEach((id) => {
    document.getElementById(id).classList.remove('invalid');
  });
  ['name-error', 'species-error', 'date-error', 'health-error'].forEach((id) => {
    document.getElementById(id).textContent = '';
  });
  document.getElementById('form-alert').hidden = true;
}

function showFieldError(fieldId, errorId, message) {
  document.getElementById(fieldId).classList.add('invalid');
  document.getElementById(errorId).textContent = message;
}

function validateForm() {
  clearErrors();
  let valid = true;
  const name = document.getElementById('animal-name').value.trim();
  const species = document.getElementById('species').value;
  const entryDate = document.getElementById('entry-date').value;
  const health = document.getElementById('health').value;
  const today = new Date();
  const todayString = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  if (!name) { showFieldError('animal-name', 'name-error', 'Escribe un nombre o “Sin nombre”.'); valid = false; }
  if (!species) { showFieldError('species', 'species-error', 'Selecciona si es perro o gato.'); valid = false; }
  if (!entryDate) { showFieldError('entry-date', 'date-error', 'Indica la fecha de ingreso.'); valid = false; }
  else if (entryDate > todayString) { showFieldError('entry-date', 'date-error', 'La fecha no puede ser futura.'); valid = false; }
  if (!health) { showFieldError('health', 'health-error', 'Selecciona el estado de salud.'); valid = false; }
  if (!valid) document.getElementById('form-alert').hidden = false;
  return valid;
}

function showConfirmation(animal) {
  document.getElementById('record-code').textContent = animal.code;
  document.getElementById('summary-name').textContent = animal.name;
  document.getElementById('summary-species').textContent = animal.species;
  document.getElementById('summary-sex').textContent = animal.sex;
  document.getElementById('summary-age').textContent = animal.age || 'No especificada';
  document.getElementById('summary-date').textContent = formatDate(animal.entryDate);
  document.getElementById('summary-health').textContent = animal.health;
  document.getElementById('summary-notes').textContent = animal.notes || 'Sin observaciones';
  document.getElementById('confirmation-message').textContent = `El ingreso de ${animal.name} se registró correctamente en este navegador.`;
  showView('confirmation');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!validateForm()) {
    const firstInvalid = form.querySelector('.invalid');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const saved = getSavedAnimals();
  const animal = {
    code: `ALB-${String(24 + saved.length + 1).padStart(4, '0')}`,
    name: document.getElementById('animal-name').value.trim(),
    species: document.getElementById('species').value,
    sex: document.getElementById('sex').value,
    age: document.getElementById('age').value.trim(),
    entryDate: document.getElementById('entry-date').value,
    health: document.getElementById('health').value,
    notes: document.getElementById('notes').value.trim()
  };

  if (!saveAnimal(animal)) {
    document.getElementById('form-alert').textContent = 'No se pudo guardar el registro en este navegador. Comprueba el espacio disponible e inténtalo otra vez.';
    document.getElementById('form-alert').hidden = false;
    return;
  }

  showConfirmation(animal);
  form.reset();
  clearErrors();
  setTodayAsDefault();
});

form.querySelectorAll('input, select, textarea').forEach((field) => {
  field.addEventListener('input', () => {
    field.classList.remove('invalid');
    const error = document.getElementById(`${field.id.replace('animal-', '').replace('entry-', '')}-error`);
    if (error) error.textContent = '';
  });
});

setTodayAsDefault();
updateDashboard();
