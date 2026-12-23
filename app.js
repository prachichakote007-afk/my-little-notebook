/* =========================================================
   My Little Notebook — JavaScript
   Simple, beginner-friendly logic using localStorage
   ========================================================= */

// Keys used to store app data and theme in the browser's localStorage
const STORAGE_KEY = 'my_little_notebook_data_v1';
const THEME_KEY = 'my_little_notebook_theme_v1';
const CUSTOM_THEME_KEY = 'my_little_notebook_custom_theme_v1';
const VISION_BOARD_KEY = 'my_little_notebook_vision_board_v1';
const USERS_KEY = 'my_little_notebook_users_v1';
const CURRENT_USER_KEY = 'my_little_notebook_active_user_v1';

// =========================================================
// 1. COVER OPTIONS (Pastel colors, patterns & original SVGs)
// =========================================================
const NOTEBOOK_COVERS = [
  {
    id: 'bunny-pink',
    label: 'Bunny',
    bg: '#ffd6e0',
    pattern: 'pattern-dots',
    svg: `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="29" cy="22" rx="7" ry="17" fill="#fffdf7" stroke="#6c5664" stroke-width="2.5"/>
        <ellipse cx="51" cy="22" rx="7" ry="17" fill="#fffdf7" stroke="#6c5664" stroke-width="2.5"/>
        <ellipse cx="29" cy="23" rx="3.5" ry="10" fill="#ffb6c8"/>
        <ellipse cx="51" cy="23" rx="3.5" ry="10" fill="#ffb6c8"/>
        <circle cx="40" cy="48" r="22" fill="#fffdf7" stroke="#6c5664" stroke-width="2.5"/>
        <circle cx="32" cy="46" r="2.6" fill="#6c5664"/>
        <circle cx="48" cy="46" r="2.6" fill="#6c5664"/>
        <ellipse cx="27" cy="52" rx="4" ry="2.4" fill="#ffb6c8"/>
        <ellipse cx="53" cy="52" rx="4" ry="2.4" fill="#ffb6c8"/>
        <path d="M37 51 Q40 54 43 51" stroke="#6c5664" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    id: 'kitty-lavender',
    label: 'Kitty',
    bg: '#e5d9f2',
    pattern: '',
    svg: `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 36 L24 17 L37 28 Z" fill="#fffdf7" stroke="#6c5664" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M59 36 L56 17 L43 28 Z" fill="#fffdf7" stroke="#6c5664" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="40" cy="47" r="21" fill="#fffdf7" stroke="#6c5664" stroke-width="2.5"/>
        <circle cx="32" cy="45" r="2.6" fill="#6c5664"/>
        <circle cx="48" cy="45" r="2.6" fill="#6c5664"/>
        <ellipse cx="40" cy="49" rx="2.5" ry="1.8" fill="#f28ba8"/>
        <path d="M16 45 H24 M16 50 H24 M56 45 H64 M56 50 H64" stroke="#6c5664" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    id: 'bear-cream',
    label: 'Bear',
    bg: '#fff3c4',
    pattern: 'pattern-gingham',
    svg: `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="28" r="9" fill="#e8c39e" stroke="#6c5664" stroke-width="2.5"/>
        <circle cx="56" cy="28" r="9" fill="#e8c39e" stroke="#6c5664" stroke-width="2.5"/>
        <circle cx="40" cy="46" r="22" fill="#e8c39e" stroke="#6c5664" stroke-width="2.5"/>
        <ellipse cx="40" cy="51" rx="9" ry="7" fill="#fff5e6"/>
        <circle cx="32" cy="43" r="2.5" fill="#6c5664"/>
        <circle cx="48" cy="43" r="2.5" fill="#6c5664"/>
        <ellipse cx="40" cy="48" rx="3" ry="2.2" fill="#6c5664"/>
      </svg>
    `,
  },
  {
    id: 'cloud-sky',
    label: 'Clouds',
    bg: '#d6eeff',
    pattern: '',
    svg: `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 56 H57 C63 56 67 51 67 45 C67 39 62 35 56 35 C54 27 47 22 39 22 C30 22 23 29 22 37 C17 38 13 42 13 47 C13 52 18 56 24 56 Z" fill="#ffffff" stroke="#6c5664" stroke-width="2.5"/>
        <circle cx="34" cy="43" r="2.2" fill="#6c5664"/>
        <circle cx="47" cy="43" r="2.2" fill="#6c5664"/>
        <path d="M38 47 Q40.5 50 43 47" stroke="#6c5664" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    id: 'flower-mint',
    label: 'Daisy',
    bg: '#d4f4e2',
    pattern: 'pattern-dots',
    svg: `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="22" r="9" fill="#ffffff" stroke="#6c5664" stroke-width="2.2"/>
        <circle cx="57" cy="34" r="9" fill="#ffffff" stroke="#6c5664" stroke-width="2.2"/>
        <circle cx="50" cy="54" r="9" fill="#ffffff" stroke="#6c5664" stroke-width="2.2"/>
        <circle cx="30" cy="54" r="9" fill="#ffffff" stroke="#6c5664" stroke-width="2.2"/>
        <circle cx="23" cy="34" r="9" fill="#ffffff" stroke="#6c5664" stroke-width="2.2"/>
        <circle cx="40" cy="40" r="11" fill="#ffe082" stroke="#6c5664" stroke-width="2.2"/>
        <circle cx="36" cy="39" r="1.8" fill="#6c5664"/>
        <circle cx="44" cy="39" r="1.8" fill="#6c5664"/>
      </svg>
    `,
  },
  {
    id: 'gingham-pink',
    label: 'Gingham',
    bg: '#ffc9d9',
    pattern: 'pattern-gingham',
    svg: `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 58 C40 58 18 45 18 30 C18 22 24 17 31 17 C35 17 38 19 40 22 C42 19 45 17 49 17 C56 17 62 22 62 30 C62 45 40 58 40 58 Z" fill="#fffdf7" stroke="#6c5664" stroke-width="2.5"/>
      </svg>
    `,
  },
  {
    id: 'stars-lavender',
    label: 'Stars',
    bg: '#dcd2f7',
    pattern: 'pattern-dots',
    svg: `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 16 L46 31 L62 32 L50 42 L54 58 L40 49 L26 58 L30 42 L18 32 L34 31 Z" fill="#fff3b0" stroke="#6c5664" stroke-width="2.5" stroke-linejoin="round"/>
      </svg>
    `,
  },
  {
    id: 'plain-mint',
    label: 'Minty',
    bg: '#c7f0db',
    pattern: '',
    svg: `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="22" y="20" width="36" height="42" rx="8" fill="#fffdf7" stroke="#6c5664" stroke-width="2.5"/>
        <line x1="30" y1="33" x2="50" y2="33" stroke="#f28ba8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="30" y1="42" x2="50" y2="42" stroke="#b9a4d1" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="30" y1="51" x2="43" y2="51" stroke="#8ecae6" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    `,
  },
];

// Sticky note color palette
const NOTE_COLORS = [
  { id: 'cream', hex: '#fffdf7', name: 'Cream' },
  { id: 'pink', hex: '#ffd6e0', name: 'Baby Pink' },
  { id: 'mint', hex: '#d4f4e2', name: 'Mint' },
  { id: 'lavender', hex: '#e5d9f2', name: 'Lavender' },
  { id: 'sky', hex: '#d6eeff', name: 'Sky Blue' },
  { id: 'butter', hex: '#fff3c4', name: 'Butter' },
];

// Preset pastel themes users can choose from
const THEME_PRESETS = [
  { id: 'strawberry', name: 'Strawberry 🍓', accent: '#f28ba8', soft: '#ffd6e0', bg: '#fff6f9' },
  { id: 'matcha', name: 'Mint Matcha 🍵', accent: '#5eb88a', soft: '#d4f4e2', bg: '#f2fcf6' },
  { id: 'lavender', name: 'Lavender 🪻', accent: '#9d84d1', soft: '#e5d9f2', bg: '#f7f3fc' },
  { id: 'sky', name: 'Sky Cloud ☁️', accent: '#6fb3e8', soft: '#d6eeff', bg: '#f2f9ff' },
  { id: 'butter', name: 'Honey Butter 🌼', accent: '#e0a94f', soft: '#fff3c4', bg: '#fffdf2' },
  { id: 'peach', name: 'Peach Milk 🍑', accent: '#f29f7d', soft: '#ffe0d1', bg: '#fff7f3' },
];

// =========================================================
// 2. APP STATE & INITIAL DATA
// =========================================================
let notebooks = [];
let visionBoardImages = [];
let currentUsername = null;
let authMode = 'login'; // 'login' or 'signup'
let currentNotebookId = null;
let selectedCoverId = NOTEBOOK_COVERS[0].id;
let selectedNoteColor = NOTE_COLORS[1].hex;
let selectedNoteType = 'text'; // 'text' or 'checklist'
let draftChecklistItems = []; // Temporary items while editing a checklist note
let draftNoteImage = ''; // Base64 Data URL for optional attached image
let pendingDeleteAction = null;

// Starter notebooks shown on very first visit
function getStarterData() {
  return [
    {
      id: 'nb-diary',
      name: 'My Diary',
      coverId: 'bunny-pink',
      notes: [
        {
          id: 'note-1',
          title: 'A sunny morning ☀️',
          text: 'Made a warm cup of tea and wrote down my goals for the week.',
          color: '#ffd6e0',
          updatedAt: 'Today',
        },
      ],
    },
    {
      id: 'nb-gratitude',
      name: 'Gratitude',
      coverId: 'cloud-sky',
      notes: [
        {
          id: 'note-2',
          title: 'Little joys 🌸',
          text: '1. Fresh breeze outside\n2. Cozy music\n3. Learning something new!',
          color: '#d6eeff',
          updatedAt: 'Today',
        },
      ],
    },
    {
      id: 'nb-study',
      name: 'Study',
      coverId: 'flower-mint',
      notes: [],
    },
  ];
}

// Build a user-specific localStorage key so every user's data stays separate
function userKey(baseKey) {
  return currentUsername ? `${baseKey}__${currentUsername}` : baseKey;
}

// Simple deterministic passkey hash (uses SHA-256 when available, with safe fallback for file://)
async function hashPasskey(passkey) {
  if (window.crypto && window.crypto.subtle) {
    const data = new TextEncoder().encode(passkey);
    const buf = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  let hash = 0;
  for (let i = 0; i < passkey.length; i++) {
    hash = (hash << 5) - hash + passkey.charCodeAt(i);
    hash |= 0;
  }
  return `fb_${hash}`;
}

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
  } catch (err) {
    return {};
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Load data from localStorage (or use starter data if empty)
function loadData() {
  try {
    const raw = localStorage.getItem(userKey(STORAGE_KEY));
    if (raw) {
      notebooks = JSON.parse(raw);
    } else {
      notebooks = getStarterData();
      saveData();
    }
  } catch (err) {
    console.error('Could not load saved notebooks:', err);
    notebooks = getStarterData();
  }
}

// Save current notebooks array to localStorage
function saveData() {
  localStorage.setItem(userKey(STORAGE_KEY), JSON.stringify(notebooks));
}

// Load & save Vision Board images
function loadVisionBoard() {
  try {
    const raw = localStorage.getItem(userKey(VISION_BOARD_KEY));
    visionBoardImages = raw ? JSON.parse(raw) : [];
  } catch (err) {
    visionBoardImages = [];
  }
}

function saveVisionBoard() {
  localStorage.setItem(userKey(VISION_BOARD_KEY), JSON.stringify(visionBoardImages));
}

// Helper to find a cover object by id
function getCoverById(coverId) {
  return NOTEBOOK_COVERS.find((c) => c.id === coverId) || NOTEBOOK_COVERS[0];
}

// Helper to check if a note matches a search query
function noteMatchesQuery(note, query) {
  if (!query) return true;
  if (note.title.toLowerCase().includes(query)) return true;
  if (note.text && note.text.toLowerCase().includes(query)) return true;
  if (Array.isArray(note.items)) {
    return note.items.some((item) => item.text.toLowerCase().includes(query));
  }
  return false;
}
const SELF_CARE_HABITS = ['Drink Water 💧', 'Read 📖', 'Exercise 🏃', 'Skincare ✨', 'Good Sleep 😴', 'Me Time 🍵'];
const DIARY_MOODS = ['😄', '🙂', '😐', '🙁', '😢'];
const TODO_PASTEL_DOTS = ['#ffd6e0', '#ffe0d1', '#fff3c4', '#d4f4e2', '#d6eeff', '#e5d9f2'];

const DEFAULT_DIARY_LABELS = {
  aboutMe: 'About Me ♥',
  lblName: 'Name:',
  lblNickname: 'Nickname:',
  lblBirthday: 'Birthday:',
  lblHobby: 'Hobby:',
  lblColor: 'Fav Color:',
  lblQuote: 'Fav Quote:',
  memories: 'Memories ♥',
  grateful: "I'm Grateful For ♥",
  plan: "Today's Plan 🌼",
  selfCare: 'Self Care ✨',
  future: 'Dear Future Me ♥',
  mood: 'Current Mood',
  rate: 'Rate Today ♥',
};

function getDefaultExtras() {
  return {
    todoItems: [
      { text: 'Plan my day with a warm drink', done: false },
      { text: 'Finish one important task', done: false },
    ],
    lined: { subject: '', date: '', main: '', keyPoints: '', important: '', review: '' },
    diary: {
      title: 'My Personal Diary 💜',
      subtitle: 'This is me. My story, my life, my little universe ♥',
      labels: { ...DEFAULT_DIARY_LABELS },
      selfCareItems: SELF_CARE_HABITS.map((label) => ({ label, done: false })),
      aboutMe: { name: '', nickname: '', birthday: '', hobby: '', color: '', quote: '' },
      mePhoto: { src: '', caption: 'me ♡' },
      memories: [
        { src: '', caption: 'Good Times' },
        { src: '', caption: 'Special Moments ♥' },
        { src: '', caption: 'Never Forget ♥' },
        { src: '', caption: 'Forever ♥' },
      ],
      grateful: '',
      plan: '',
      future: '',
      selfCare: {},
      mood: '🙂',
      stars: 4,
    },
  };
}

function getCurrentNotebook() {
  return notebooks.find((item) => item.id === currentNotebookId);
}

// Helper to generate a simple unique ID
function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

// =========================================================
// 3. VIEW NAVIGATION (Home, Notebook Detail, Search)
// =========================================================
const homeView = document.getElementById('home-view');
const notebookView = document.getElementById('notebook-view');
const searchView = document.getElementById('search-view');

function setActiveNav(tab) {
  document.getElementById('desktop-home-btn').classList.toggle('active', tab === 'home');
  document.getElementById('mobile-home-btn').classList.toggle('active', tab === 'home');
  document.getElementById('desktop-search-btn').classList.toggle('active', tab === 'search');
  document.getElementById('mobile-search-btn').classList.toggle('active', tab === 'search');
}

function showHome() {
  currentNotebookId = null;
  homeView.classList.remove('hidden');
  notebookView.classList.add('hidden');
  searchView.classList.add('hidden');
  setActiveNav('home');
  renderVisionBoard();
  renderNotebooks();
}

function showNotebook(notebookId) {
  currentNotebookId = notebookId;
  homeView.classList.add('hidden');
  notebookView.classList.remove('hidden');
  searchView.classList.add('hidden');
  document.getElementById('notebook-search-input').value = '';
  setActiveNav('home');

  const nb = getCurrentNotebook();
  const initialMode = (nb && nb.defaultMode) ? nb.defaultMode : 'grid';
  switchNotebookMode(initialMode);
}

function switchNotebookMode(mode) {
  document.querySelectorAll('.mode-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.getAttribute('data-mode') === mode);
  });

  document.getElementById('mode-grid-panel').classList.toggle('hidden', mode !== 'grid');
  document.getElementById('mode-todo-panel').classList.toggle('hidden', mode !== 'todo');
  document.getElementById('mode-lined-panel').classList.toggle('hidden', mode !== 'lined');
  document.getElementById('mode-diary-panel').classList.toggle('hidden', mode !== 'diary');

  // Show search bar and Add Note + only in Sticky Grid mode
  document.getElementById('notebook-search-box').classList.toggle('hidden', mode !== 'grid');
  document.getElementById('add-note-btn').classList.toggle('hidden', mode !== 'grid');

  if (mode === 'grid') renderNotebookDetail();
  if (mode === 'todo') renderTodoPage();
  if (mode === 'lined') renderLinedPage();
  if (mode === 'diary') renderDiaryPage();
}

function showSearch() {
  currentNotebookId = null;
  homeView.classList.add('hidden');
  notebookView.classList.add('hidden');
  searchView.classList.remove('hidden');
  setActiveNav('search');
  renderGlobalSearch();
  document.getElementById('global-search-input').focus();
}

// =========================================================
// 4. RENDERING VISION BOARD & NOTEBOOKS (HOME SCREEN)
// =========================================================
function renderVisionBoard() {
  const grid = document.getElementById('vision-board-grid');
  const emptyState = document.getElementById('vision-board-empty');
  grid.innerHTML = '';

  if (visionBoardImages.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  visionBoardImages.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'vision-item';
    card.innerHTML = `
      <img src="" alt="Vision board inspiration" />
      <button class="icon-btn vision-delete-btn" type="button" title="Remove photo" aria-label="Remove photo">✕</button>
    `;

    card.querySelector('img').src = item.src;
    card.querySelector('.vision-delete-btn').addEventListener('click', () => {
      openConfirmModal('Remove this photo from your Vision Board?', () => {
        visionBoardImages = visionBoardImages.filter((img) => img.id !== item.id);
        saveVisionBoard();
        renderVisionBoard();
      });
    });

    grid.appendChild(card);
  });
}

function renderNotebooks() {
  const grid = document.getElementById('notebooks-grid');
  const emptyState = document.getElementById('notebooks-empty');
  grid.innerHTML = '';

  if (notebooks.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  notebooks.forEach((nb) => {
    const cover = getCoverById(nb.coverId);
    const noteCount = nb.notes.length;
    const countText = noteCount === 1 ? '1 note' : `${noteCount} notes`;

    const card = document.createElement('div');
    card.className = `notebook-card ${cover.pattern}`;
    card.style.backgroundColor = cover.bg;

    card.innerHTML = `
      <div class="notebook-clasp" aria-hidden="true"></div>
      <div class="notebook-cover-art">${cover.svg}</div>
      <div class="notebook-label">
        <div class="notebook-name"></div>
        <div class="notebook-meta">
          <span class="notebook-count">${countText}</span>
          <div class="card-actions">
            <button class="icon-btn edit-nb-btn" type="button" title="Edit notebook" aria-label="Edit notebook">✏️</button>
            <button class="icon-btn delete-nb-btn" type="button" title="Delete notebook" aria-label="Delete notebook">🗑️</button>
          </div>
        </div>
      </div>
    `;

    // Safely set text content to prevent HTML injection
    card.querySelector('.notebook-name').textContent = nb.name;

    // Clicking the card opens the notebook
    card.addEventListener('click', () => showNotebook(nb.id));

    // Edit button (stopPropagation prevents opening the notebook)
    card.querySelector('.edit-nb-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      openNotebookModal(nb);
    });

    // Delete button with confirmation
    card.querySelector('.delete-nb-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      openConfirmModal(
        `Delete "${nb.name}" and all ${noteCount} note(s) inside it?`,
        () => {
          notebooks = notebooks.filter((item) => item.id !== nb.id);
          saveData();
          renderNotebooks();
        }
      );
    });

    grid.appendChild(card);
  });
}

// =========================================================
// 5. RENDERING STICKY NOTES (NOTEBOOK DETAIL SCREEN)
// =========================================================
function renderNotebookDetail() {
  const nb = notebooks.find((item) => item.id === currentNotebookId);
  if (!nb) {
    showHome();
    return;
  }

  document.getElementById('current-notebook-title').textContent = nb.name;
  const totalCount = nb.notes.length;
  document.getElementById('current-notebook-count').textContent =
    totalCount === 1 ? '1 note' : `${totalCount} notes`;

  const query = document.getElementById('notebook-search-input').value.trim().toLowerCase();
  const filteredNotes = nb.notes.filter((note) => noteMatchesQuery(note, query));

  const grid = document.getElementById('notes-grid');
  const emptyState = document.getElementById('notes-empty');
  grid.innerHTML = '';

  if (filteredNotes.length === 0) {
    emptyState.classList.remove('hidden');
    if (query) {
      document.getElementById('notes-empty-icon').textContent = '🔍☁️';
      document.getElementById('notes-empty-title').textContent = 'No matching notes found';
      document.getElementById('notes-empty-text').textContent = 'Try another word in the search bar.';
    } else {
      document.getElementById('notes-empty-icon').textContent = '📝🌸';
      document.getElementById('notes-empty-title').textContent = 'No notes yet, write your first one!';
      document.getElementById('notes-empty-text').textContent = 'Tap "Add Note +" to jot down a cute thought.';
    }
    return;
  }

  emptyState.classList.add('hidden');

  filteredNotes.forEach((note) => {
    const card = createNoteCardElement(note, nb.id);
    grid.appendChild(card);
  });
}

// =========================================================
// 5B. NOTEBOOK PAGE TEMPLATES (To-Do, Study Notes, Diary)
// =========================================================
function ensureNotebookExtras(nb) {
  if (!nb.extras) {
    nb.extras = getDefaultExtras();
  }
  return nb.extras;
}

function renderTodoPage() {
  const nb = getCurrentNotebook();
  if (!nb) return;
  document.getElementById('current-notebook-title').textContent = nb.name;
  const extras = ensureNotebookExtras(nb);
  const listEl = document.getElementById('todo-list-items');
  listEl.innerHTML = '';

  extras.todoItems.forEach((item, index) => {
    const li = document.createElement('li');
    li.className = `todo-pastel-row ${item.done ? 'done' : ''}`;
    const dotColor = TODO_PASTEL_DOTS[index % TODO_PASTEL_DOTS.length];

    const checkBtn = document.createElement('button');
    checkBtn.type = 'button';
    checkBtn.className = 'todo-circle-check';
    checkBtn.style.backgroundColor = item.done ? '#5f5260' : dotColor;
    checkBtn.textContent = item.done ? '✓' : '';
    checkBtn.addEventListener('click', () => {
      extras.todoItems[index].done = !extras.todoItems[index].done;
      saveData();
      renderTodoPage();
    });

    const textSpan = document.createElement('span');
    textSpan.className = 'todo-pastel-text';
    textSpan.textContent = item.text;

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'icon-btn';
    delBtn.textContent = '✕';
    delBtn.addEventListener('click', () => {
      extras.todoItems.splice(index, 1);
      saveData();
      renderTodoPage();
    });

    li.appendChild(checkBtn);
    li.appendChild(textSpan);
    li.appendChild(delBtn);
    listEl.appendChild(li);
  });
}

function renderLinedPage() {
  const nb = getCurrentNotebook();
  if (!nb) return;
  document.getElementById('current-notebook-title').textContent = nb.name;
  const lined = ensureNotebookExtras(nb).lined;

  document.getElementById('lined-subject').value = lined.subject || '';
  document.getElementById('lined-date').value = lined.date || '';
  document.getElementById('lined-main-text').value = lined.main || '';
  document.getElementById('lined-keypoints').value = lined.keyPoints || '';
  document.getElementById('lined-important').value = lined.important || '';
  document.getElementById('lined-review').value = lined.review || '';
}

// Helper to render one editable Polaroid frame (photo upload + caption + delete)
function createPolaroidElement(photoObj, onUpdate) {
  const card = document.createElement('div');
  card.className = 'polaroid-card';

  const photoBox = document.createElement('label');
  photoBox.className = 'polaroid-photo-box';
  photoBox.title = 'Click to upload your own photo';

  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/*';
  fileInput.className = 'hidden';

  if (photoObj.src) {
    const img = document.createElement('img');
    img.src = photoObj.src;
    img.alt = photoObj.caption || 'Memory photo';
    photoBox.appendChild(img);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'icon-btn polaroid-remove-btn';
    removeBtn.textContent = '✕';
    removeBtn.title = 'Remove photo';
    removeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      photoObj.src = '';
      onUpdate();
    });
    card.appendChild(removeBtn);
  } else {
    photoBox.innerHTML = '<span>📷<br/>Upload Photo</span>';
  }

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      readAndResizeImage(file, (dataUrl) => {
        photoObj.src = dataUrl;
        onUpdate();
      });
    }
  });
  photoBox.appendChild(fileInput);

  const captionInput = document.createElement('input');
  captionInput.type = 'text';
  captionInput.className = 'polaroid-caption-input';
  captionInput.value = photoObj.caption || '';
  captionInput.placeholder = 'Write caption...';
  captionInput.addEventListener('input', (e) => {
    photoObj.caption = e.target.value;
    saveData();
  });

  card.appendChild(photoBox);
  card.appendChild(captionInput);
  return card;
}

function renderDiaryPage() {
  const nb = getCurrentNotebook();
  if (!nb) return;
  document.getElementById('current-notebook-title').textContent = nb.name;
  const diary = ensureNotebookExtras(nb).diary;

  // Ensure newer diary fields exist for older saved notebooks
  if (!diary.labels) diary.labels = { ...DEFAULT_DIARY_LABELS };
  if (!Array.isArray(diary.selfCareItems)) {
    diary.selfCareItems = SELF_CARE_HABITS.map((label) => ({
      label,
      done: Boolean(diary.selfCare && diary.selfCare[label]),
    }));
  }
  if (!diary.aboutMe) diary.aboutMe = { name: '', nickname: '', birthday: '', hobby: '', color: '', quote: '' };
  if (!diary.mePhoto) diary.mePhoto = { src: '', caption: 'me ♡' };
  if (!Array.isArray(diary.memories) || diary.memories.length === 0) {
    diary.memories = getDefaultExtras().diary.memories;
  }

  // Restore editable section tags & field labels
  document.querySelectorAll('#mode-diary-panel [data-label-key]').forEach((el) => {
    const key = el.getAttribute('data-label-key');
    el.textContent = diary.labels[key] || DEFAULT_DIARY_LABELS[key] || '';
  });

  // Diary heading & subtitle inputs
  document.getElementById('diary-title-input').value = diary.title || 'My Personal Diary 💜';
  document.getElementById('diary-subtitle-input').value =
    diary.subtitle || 'This is me. My story, my life, my little universe ♥';

  // About Me inputs
  document.getElementById('diary-name').value = diary.aboutMe.name || '';
  document.getElementById('diary-nickname').value = diary.aboutMe.nickname || '';
  document.getElementById('diary-birthday').value = diary.aboutMe.birthday || '';
  document.getElementById('diary-hobby').value = diary.aboutMe.hobby || '';
  document.getElementById('diary-color').value = diary.aboutMe.color || '';
  document.getElementById('diary-quote').value = diary.aboutMe.quote || '';

  // "me ♡" Polaroid
  const meSlot = document.getElementById('diary-me-polaroid');
  meSlot.innerHTML = '';
  meSlot.appendChild(
    createPolaroidElement(diary.mePhoto, () => {
      saveData();
      renderDiaryPage();
    })
  );

  // Memories ♥ 4 Polaroid Frames
  const memGrid = document.getElementById('diary-memories-grid');
  memGrid.innerHTML = '';
  diary.memories.forEach((mem) => {
    memGrid.appendChild(
      createPolaroidElement(mem, () => {
        saveData();
        renderDiaryPage();
      })
    );
  });

  document.getElementById('diary-grateful').value = diary.grateful || '';
  document.getElementById('diary-plan').value = diary.plan || '';
  document.getElementById('diary-future').value = diary.future || '';

  // Self Care checkboxes (with editable habit labels)
  const scEl = document.getElementById('diary-selfcare-list');
  scEl.innerHTML = '';
  diary.selfCareItems.forEach((habitObj) => {
    const row = document.createElement('div');
    row.className = 'selfcare-item';

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = Boolean(habitObj.done);
    cb.addEventListener('change', () => {
      habitObj.done = cb.checked;
      saveData();
    });

    const span = document.createElement('span');
    span.className = 'editable-text';
    span.contentEditable = 'true';
    span.textContent = habitObj.label;
    span.addEventListener('input', () => {
      habitObj.label = span.textContent;
      saveData();
    });

    row.appendChild(cb);
    row.appendChild(span);
    scEl.appendChild(row);
  });

  // Mood picker
  const moodEl = document.getElementById('diary-mood-picker');
  moodEl.innerHTML = '';
  DIARY_MOODS.forEach((emoji) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `mood-btn ${diary.mood === emoji ? 'active' : ''}`;
    btn.textContent = emoji;
    btn.addEventListener('click', () => {
      diary.mood = emoji;
      saveData();
      renderDiaryPage();
    });
    moodEl.appendChild(btn);
  });

  // Star rating
  const starEl = document.getElementById('diary-star-picker');
  starEl.innerHTML = '';
  for (let i = 1; i <= 5; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `star-btn ${i <= (diary.stars || 0) ? 'active' : ''}`;
    btn.textContent = i <= (diary.stars || 0) ? '⭐' : '☆';
    btn.addEventListener('click', () => {
      diary.stars = i;
      saveData();
      renderDiaryPage();
    });
    starEl.appendChild(btn);
  }
}

// Creates a reusable sticky-note DOM card
function createNoteCardElement(note, notebookId, notebookName = null) {
  const card = document.createElement('article');
  card.className = 'note-card';
  card.style.backgroundColor = note.color || '#fffdf7';

  card.innerHTML = `
    <div>
      <div class="note-card-header">
        <h3 class="note-title"></h3>
        <div class="card-actions">
          <button class="icon-btn edit-note-btn" type="button" title="Edit note" aria-label="Edit note">✏️</button>
          <button class="icon-btn delete-note-btn" type="button" title="Delete note" aria-label="Delete note">🗑️</button>
        </div>
      </div>
      <div class="note-content-area"></div>
    </div>
    <div class="note-footer">
      <span class="note-date"></span>
      ${notebookName ? '<span class="note-notebook-tag"></span>' : ''}
    </div>
  `;

  card.querySelector('.note-title').textContent = note.title;
  const contentArea = card.querySelector('.note-content-area');

  // Show attached image if this note has one
  if (note.image) {
    const img = document.createElement('img');
    img.className = 'note-image';
    img.src = note.image;
    img.alt = note.title || 'Note image';
    contentArea.appendChild(img);
  }

  if (note.type === 'checklist' && Array.isArray(note.items)) {
    // Render interactive tickbox list
    const list = document.createElement('ul');
    list.className = 'note-checklist';

    note.items.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = `note-checklist-item ${item.done ? 'done' : ''}`;

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = Boolean(item.done);
      checkbox.addEventListener('change', () => {
        note.items[index].done = checkbox.checked;
        li.classList.toggle('done', checkbox.checked);
        saveData();
      });

      const labelSpan = document.createElement('span');
      labelSpan.textContent = item.text;

      // Clicking the text also toggles the checkbox
      li.addEventListener('click', (e) => {
        if (e.target !== checkbox) {
          checkbox.checked = !checkbox.checked;
          checkbox.dispatchEvent(new Event('change'));
        }
      });

      li.appendChild(checkbox);
      li.appendChild(labelSpan);
      list.appendChild(li);
    });

    contentArea.appendChild(list);
  } else {
    // Render normal text note
    const p = document.createElement('p');
    p.className = 'note-body';
    p.textContent = note.text || '';
    contentArea.appendChild(p);
  }

  card.querySelector('.note-date').textContent = note.updatedAt || 'Saved';
  if (notebookName) {
    card.querySelector('.note-notebook-tag').textContent = notebookName;
  }

  // Edit note
  card.querySelector('.edit-note-btn').addEventListener('click', () => {
    currentNotebookId = notebookId;
    openNoteModal(note);
  });

  // Delete note with confirmation
  card.querySelector('.delete-note-btn').addEventListener('click', () => {
    openConfirmModal(`Delete the note "${note.title}"?`, () => {
      const targetNb = notebooks.find((n) => n.id === notebookId);
      if (targetNb) {
        targetNb.notes = targetNb.notes.filter((n) => n.id !== note.id);
        saveData();
      }
      if (!searchView.classList.contains('hidden')) {
        renderGlobalSearch();
      } else {
        renderNotebookDetail();
      }
    });
  });

  return card;
}

// =========================================================
// 6. GLOBAL SEARCH SCREEN
// =========================================================
function renderGlobalSearch() {
  const query = document.getElementById('global-search-input').value.trim().toLowerCase();
  const grid = document.getElementById('global-search-results');
  const emptyState = document.getElementById('global-search-empty');
  grid.innerHTML = '';

  const matches = [];
  notebooks.forEach((nb) => {
    nb.notes.forEach((note) => {
      if (noteMatchesQuery(note, query)) {
        matches.push({ note, notebook: nb });
      }
    });
  });

  if (matches.length === 0) {
    emptyState.classList.remove('hidden');
    document.getElementById('global-search-empty-title').textContent =
      query ? 'No matching notes found' : 'No notes yet, write your first one!';
    document.getElementById('global-search-empty-text').textContent =
      query ? 'Try searching with a different keyword.' : 'Open a notebook from Home to add your first note.';
    return;
  }

  emptyState.classList.add('hidden');
  matches.forEach(({ note, notebook }) => {
    const card = createNoteCardElement(note, notebook.id, notebook.name);
    grid.appendChild(card);
  });
}

// =========================================================
// 7. MODALS (Notebook, Note & Delete Confirmation)
// =========================================================
function openModal(modalId) {
  document.getElementById(modalId).classList.remove('hidden');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.add('hidden');
}

// Render cover choices in the Notebook modal
function renderCoverPicker() {
  const picker = document.getElementById('cover-picker');
  picker.innerHTML = '';

  NOTEBOOK_COVERS.forEach((cover) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cover-option ${cover.pattern} ${cover.id === selectedCoverId ? 'selected' : ''}`;
    btn.style.backgroundColor = cover.bg;
    btn.innerHTML = `${cover.svg}<span class="cover-option-name">${cover.label}</span>`;
    btn.addEventListener('click', () => {
      selectedCoverId = cover.id;
      renderCoverPicker();
    });
    picker.appendChild(btn);
  });
}

// Open modal to create or edit a notebook
function openNotebookModal(existingNotebook = null) {
  const titleEl = document.getElementById('notebook-modal-title');
  const idInput = document.getElementById('notebook-id-input');
  const nameInput = document.getElementById('notebook-name-input');

  const styleInput = document.getElementById('notebook-style-input');

  if (existingNotebook) {
    titleEl.textContent = 'Edit Notebook ✏️';
    idInput.value = existingNotebook.id;
    nameInput.value = existingNotebook.name;
    styleInput.value = existingNotebook.defaultMode || 'grid';
    selectedCoverId = existingNotebook.coverId;
  } else {
    titleEl.textContent = 'New Notebook ✨';
    idInput.value = '';
    nameInput.value = '';
    styleInput.value = 'grid';
    selectedCoverId = NOTEBOOK_COVERS[0].id;
  }

  renderCoverPicker();
  openModal('notebook-modal');
  nameInput.focus();
}

// Render color swatches in the Note modal
function renderNoteColorPicker() {
  const picker = document.getElementById('note-color-picker');
  picker.innerHTML = '';

  NOTE_COLORS.forEach((color) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `color-swatch ${color.hex === selectedNoteColor ? 'selected' : ''}`;
    btn.style.backgroundColor = color.hex;
    btn.title = color.name;
    btn.setAttribute('aria-label', color.name);
    btn.addEventListener('click', () => {
      selectedNoteColor = color.hex;
      renderNoteColorPicker();
    });
    picker.appendChild(btn);
  });
}

// Switch between Text Note and Checklist inside the Note modal
function setNoteType(type) {
  selectedNoteType = type;
  document.getElementById('type-text-btn').classList.toggle('active', type === 'text');
  document.getElementById('type-checklist-btn').classList.toggle('active', type === 'checklist');
  document.getElementById('text-note-section').classList.toggle('hidden', type !== 'text');
  document.getElementById('checklist-note-section').classList.toggle('hidden', type !== 'checklist');
}

// Render the list of editable checklist items inside the Note modal
function renderChecklistBuilder() {
  const container = document.getElementById('checklist-builder');
  container.innerHTML = '';

  draftChecklistItems.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'checklist-builder-row';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = Boolean(item.done);
    checkbox.addEventListener('change', () => {
      draftChecklistItems[index].done = checkbox.checked;
    });

    const textInput = document.createElement('input');
    textInput.type = 'text';
    textInput.value = item.text;
    textInput.placeholder = `Item ${index + 1}...`;
    textInput.addEventListener('input', () => {
      draftChecklistItems[index].text = textInput.value;
    });
    // Pressing Enter adds another item right below
    textInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addChecklistDraftItem();
      }
    });

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'icon-btn';
    removeBtn.textContent = '✕';
    removeBtn.title = 'Remove item';
    removeBtn.addEventListener('click', () => {
      draftChecklistItems.splice(index, 1);
      if (draftChecklistItems.length === 0) {
        draftChecklistItems.push({ text: '', done: false });
      }
      renderChecklistBuilder();
    });

    row.appendChild(checkbox);
    row.appendChild(textInput);
    row.appendChild(removeBtn);
    container.appendChild(row);
  });
}

function addChecklistDraftItem() {
  draftChecklistItems.push({ text: '', done: false });
  renderChecklistBuilder();
  const inputs = document.querySelectorAll('#checklist-builder input[type="text"]');
  if (inputs.length > 0) {
    inputs[inputs.length - 1].focus();
  }
}

// Resize uploaded image slightly so it fits easily in localStorage
function readAndResizeImage(file, callback) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const maxWidth = 700;
      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      callback(canvas.toDataURL('image/jpeg', 0.82));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// Update the image preview inside the Add/Edit Note modal
function updateNoteImagePreview(dataUrl) {
  draftNoteImage = dataUrl || '';
  const wrap = document.getElementById('note-image-preview-wrap');
  const preview = document.getElementById('note-image-preview');
  const fileInput = document.getElementById('note-image-input');

  if (draftNoteImage) {
    preview.src = draftNoteImage;
    wrap.classList.remove('hidden');
  } else {
    preview.src = '';
    wrap.classList.add('hidden');
    fileInput.value = '';
  }
}

// Open modal to create or edit a note
function openNoteModal(existingNote = null) {
  const titleEl = document.getElementById('note-modal-title');
  const idInput = document.getElementById('note-id-input');
  const noteTitleInput = document.getElementById('note-title-input');
  const noteTextInput = document.getElementById('note-text-input');

  if (existingNote) {
    titleEl.textContent = 'Edit Note ✏️';
    idInput.value = existingNote.id;
    noteTitleInput.value = existingNote.title;
    noteTextInput.value = existingNote.text || '';
    selectedNoteColor = existingNote.color || NOTE_COLORS[1].hex;
    updateNoteImagePreview(existingNote.image || '');

    if (existingNote.type === 'checklist' && Array.isArray(existingNote.items)) {
      // Make a copy so Cancel doesn't overwrite existing items
      draftChecklistItems = existingNote.items.map((item) => ({ ...item }));
      setNoteType('checklist');
    } else {
      draftChecklistItems = [{ text: '', done: false }];
      setNoteType('text');
    }
  } else {
    titleEl.textContent = 'Add Note 📝';
    idInput.value = '';
    noteTitleInput.value = '';
    noteTextInput.value = '';
    selectedNoteColor = NOTE_COLORS[1].hex;
    updateNoteImagePreview('');
    draftChecklistItems = [{ text: '', done: false }];
    setNoteType('text');
  }

  renderChecklistBuilder();
  renderNoteColorPicker();
  openModal('note-modal');
  noteTitleInput.focus();
}

// Open delete confirmation modal
function openConfirmModal(message, onConfirm) {
  document.getElementById('confirm-modal-message').textContent = message;
  pendingDeleteAction = onConfirm;
  openModal('confirm-modal');
}

// =========================================================
// 8. DARK MODE & CUSTOM THEME PICKER
// =========================================================
function applyCustomTheme(theme) {
  const root = document.documentElement;
  root.style.setProperty('--theme-accent', theme.accent);
  root.style.setProperty('--theme-accent-soft', theme.soft || theme.accent + '33');
  root.style.setProperty('--theme-bg', theme.bg);

  document.getElementById('custom-accent-input').value = theme.accent;
  if (theme.bg.startsWith('#')) {
    document.getElementById('custom-bg-input').value = theme.bg;
  }
}

function saveCustomTheme(theme) {
  localStorage.setItem(userKey(CUSTOM_THEME_KEY), JSON.stringify(theme));
}

function loadCustomTheme() {
  try {
    const raw = localStorage.getItem(userKey(CUSTOM_THEME_KEY));
    if (raw) {
      applyCustomTheme(JSON.parse(raw));
    } else {
      applyCustomTheme(THEME_PRESETS[0]);
    }
  } catch (err) {
    applyCustomTheme(THEME_PRESETS[0]);
  }
}

function renderThemePresets() {
  const container = document.getElementById('theme-presets');
  const currentAccent = document.getElementById('custom-accent-input').value.toLowerCase();
  container.innerHTML = '';

  THEME_PRESETS.forEach((preset) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `theme-preset-btn ${preset.accent.toLowerCase() === currentAccent ? 'selected' : ''}`;
    btn.innerHTML = `<span class="theme-dot" style="background:${preset.accent}"></span><span>${preset.name}</span>`;
    btn.addEventListener('click', () => {
      applyCustomTheme(preset);
      saveCustomTheme(preset);
      renderThemePresets();
    });
    container.appendChild(btn);
  });
}

function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (toggleBtn) {
    toggleBtn.textContent = isDark ? '☀️' : '🌙';
    toggleBtn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }
}

function loadTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  applyTheme(savedTheme === 'dark');
}

function toggleTheme() {
  const isDark = !document.body.classList.contains('dark-mode');
  applyTheme(isDark);
  localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
}

// =========================================================
// 9. AUTHENTICATION (Login, Sign Up & Lock)
// =========================================================
function setAuthMode(mode) {
  authMode = mode;
  document.getElementById('auth-tab-login').classList.toggle('active', mode === 'login');
  document.getElementById('auth-tab-signup').classList.toggle('active', mode === 'signup');
  document.getElementById('auth-submit-btn').textContent =
    mode === 'login' ? '🔓 Unlock My Notebook' : '✨ Create Private Notebook';
  document.getElementById('auth-error').classList.add('hidden');
}

function showAuthError(msg) {
  const errEl = document.getElementById('auth-error');
  errEl.textContent = msg;
  errEl.classList.remove('hidden');
}

function enterAppAsUser(username) {
  currentUsername = username;
  localStorage.setItem(CURRENT_USER_KEY, username);
  document.getElementById('current-user-label').textContent = `🐰 ${username}`;
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('app-wrapper').classList.remove('hidden');
  document.querySelector('.bottom-nav').classList.remove('hidden');

  loadCustomTheme();
  loadVisionBoard();
  loadData();
  showHome();
}

function lockAndLogout() {
  currentUsername = null;
  localStorage.removeItem(CURRENT_USER_KEY);
  document.getElementById('app-wrapper').classList.add('hidden');
  document.querySelector('.bottom-nav').classList.add('hidden');
  document.getElementById('auth-screen').classList.remove('hidden');
  document.getElementById('auth-passkey').value = '';
  setAuthMode('login');
}

// =========================================================
// 10. EVENT LISTENERS & STARTUP
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();

  // Auth screen events
  document.getElementById('auth-tab-login').addEventListener('click', () => setAuthMode('login'));
  document.getElementById('auth-tab-signup').addEventListener('click', () => setAuthMode('signup'));

  document.getElementById('toggle-passkey-btn').addEventListener('click', () => {
    const input = document.getElementById('auth-passkey');
    input.type = input.type === 'password' ? 'text' : 'password';
  });

  document.getElementById('auth-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('auth-username').value.trim().toLowerCase();
    const passkey = document.getElementById('auth-passkey').value;
    if (!username || passkey.length < 4) {
      showAuthError('Please enter a username and a passkey of at least 4 characters.');
      return;
    }

    const users = loadUsers();
    const passHash = await hashPasskey(passkey);

    if (authMode === 'signup') {
      if (users[username]) {
        showAuthError('That username already exists. Please Sign In instead!');
        return;
      }
      // If this is the very first account and guest data exists, migrate it so nothing is lost
      if (Object.keys(users).length === 0) {
        const guestNotes = localStorage.getItem(STORAGE_KEY);
        const guestBoard = localStorage.getItem(VISION_BOARD_KEY);
        const guestTheme = localStorage.getItem(CUSTOM_THEME_KEY);
        if (guestNotes) localStorage.setItem(`${STORAGE_KEY}__${username}`, guestNotes);
        if (guestBoard) localStorage.setItem(`${VISION_BOARD_KEY}__${username}`, guestBoard);
        if (guestTheme) localStorage.setItem(`${CUSTOM_THEME_KEY}__${username}`, guestTheme);
      }

      users[username] = { passHash, createdAt: Date.now() };
      saveUsers(users);
      enterAppAsUser(username);
    } else {
      if (!users[username] || users[username].passHash !== passHash) {
        showAuthError('Incorrect username or passkey. Please try again!');
        return;
      }
      enterAppAsUser(username);
    }
  });

  document.getElementById('logout-btn').addEventListener('click', lockAndLogout);

  // Continue with Google (Gmail) local sign-in flow
  const googleForm = document.getElementById('google-email-form');
  document.getElementById('google-login-btn').addEventListener('click', () => {
    googleForm.classList.remove('hidden');
    document.getElementById('google-email-input').focus();
  });

  document.getElementById('google-cancel-btn').addEventListener('click', () => {
    googleForm.classList.add('hidden');
    document.getElementById('auth-error').classList.add('hidden');
  });

  googleForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('google-email-input').value.trim().toLowerCase();
    if (!email || !email.includes('@')) {
      showAuthError('Please enter a valid Gmail address (e.g. you@gmail.com).');
      return;
    }

    const users = loadUsers();
    if (!users[email]) {
      // Migrate existing guest data if this is the very first account
      if (Object.keys(users).length === 0) {
        const guestNotes = localStorage.getItem(STORAGE_KEY);
        const guestBoard = localStorage.getItem(VISION_BOARD_KEY);
        const guestTheme = localStorage.getItem(CUSTOM_THEME_KEY);
        if (guestNotes) localStorage.setItem(`${STORAGE_KEY}__${email}`, guestNotes);
        if (guestBoard) localStorage.setItem(`${VISION_BOARD_KEY}__${email}`, guestBoard);
        if (guestTheme) localStorage.setItem(`${CUSTOM_THEME_KEY}__${email}`, guestTheme);
      }
      users[email] = { provider: 'google', createdAt: Date.now() };
      saveUsers(users);
    }

    googleForm.classList.add('hidden');
    enterAppAsUser(email);
  });

  // Restore active session or show login lock screen
  const savedUser = localStorage.getItem(CURRENT_USER_KEY);
  const allUsers = loadUsers();
  if (savedUser && allUsers[savedUser]) {
    enterAppAsUser(savedUser);
  } else {
    lockAndLogout();
  }

  // Vision Board multiple photo upload
  document.getElementById('vision-board-input').addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      readAndResizeImage(file, (dataUrl) => {
        visionBoardImages.unshift({ id: makeId('vb'), src: dataUrl });
        saveVisionBoard();
        renderVisionBoard();
      });
    });
    e.target.value = '';
  });

  // Dark mode toggle button
  document.getElementById('theme-toggle-btn').addEventListener('click', toggleTheme);

  // Custom Theme modal controls
  document.getElementById('open-theme-modal-btn').addEventListener('click', () => {
    renderThemePresets();
    openModal('theme-modal');
  });

  document.getElementById('custom-accent-input').addEventListener('input', (e) => {
    const accent = e.target.value;
    const bg = document.getElementById('custom-bg-input').value;
    const custom = { id: 'custom', name: 'Custom', accent, soft: accent + '38', bg };
    applyCustomTheme(custom);
    saveCustomTheme(custom);
    renderThemePresets();
  });

  document.getElementById('custom-bg-input').addEventListener('input', (e) => {
    const accent = document.getElementById('custom-accent-input').value;
    const bg = e.target.value;
    const custom = { id: 'custom', name: 'Custom', accent, soft: accent + '38', bg };
    applyCustomTheme(custom);
    saveCustomTheme(custom);
    renderThemePresets();
  });

  document.getElementById('reset-theme-btn').addEventListener('click', () => {
    applyCustomTheme(THEME_PRESETS[0]);
    saveCustomTheme(THEME_PRESETS[0]);
    renderThemePresets();
  });

  // Note image upload & remove
  document.getElementById('note-image-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      readAndResizeImage(file, (dataUrl) => updateNoteImagePreview(dataUrl));
    }
  });

  document.getElementById('remove-note-image-btn').addEventListener('click', () => {
    updateNoteImagePreview('');
  });

  // Navigation buttons
  document.getElementById('brand-home-btn').addEventListener('click', showHome);
  document.getElementById('desktop-home-btn').addEventListener('click', showHome);
  document.getElementById('mobile-home-btn').addEventListener('click', showHome);
  document.getElementById('back-home-btn').addEventListener('click', showHome);

  document.getElementById('desktop-search-btn').addEventListener('click', showSearch);
  document.getElementById('mobile-search-btn').addEventListener('click', showSearch);

  // New Notebook buttons
  document.getElementById('new-notebook-btn').addEventListener('click', () => openNotebookModal());
  document.getElementById('empty-new-notebook-btn').addEventListener('click', () => openNotebookModal());

  // Notebook Page Mode Tabs
  document.querySelectorAll('.mode-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      switchNotebookMode(tab.getAttribute('data-mode'));
    });
  });

  // To-Do List Template: Add task
  const addTodoTask = () => {
    const input = document.getElementById('todo-new-input');
    const text = input.value.trim();
    const nb = getCurrentNotebook();
    if (!text || !nb) return;
    ensureNotebookExtras(nb).todoItems.push({ text, done: false });
    input.value = '';
    saveData();
    renderTodoPage();
  };
  document.getElementById('todo-add-btn').addEventListener('click', addTodoTask);
  document.getElementById('todo-new-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTodoTask();
    }
  });

  // Study Notes Lined Template: Auto-save on typing
  const bindLinedField = (elId, key) => {
    document.getElementById(elId).addEventListener('input', (e) => {
      const nb = getCurrentNotebook();
      if (!nb) return;
      ensureNotebookExtras(nb).lined[key] = e.target.value;
      saveData();
    });
  };
  bindLinedField('lined-subject', 'subject');
  bindLinedField('lined-date', 'date');
  bindLinedField('lined-main-text', 'main');
  bindLinedField('lined-keypoints', 'keyPoints');
  bindLinedField('lined-important', 'important');
  bindLinedField('lined-review', 'review');

  // Personal Diary Template: Auto-save on typing
  const bindAboutMeField = (elId, key) => {
    document.getElementById(elId).addEventListener('input', (e) => {
      const nb = getCurrentNotebook();
      if (!nb) return;
      const diary = ensureNotebookExtras(nb).diary;
      if (!diary.aboutMe) diary.aboutMe = {};
      diary.aboutMe[key] = e.target.value;
      saveData();
    });
  };
  bindAboutMeField('diary-name', 'name');
  bindAboutMeField('diary-nickname', 'nickname');
  bindAboutMeField('diary-birthday', 'birthday');
  bindAboutMeField('diary-hobby', 'hobby');
  bindAboutMeField('diary-color', 'color');
  bindAboutMeField('diary-quote', 'quote');

  const bindDiaryField = (elId, key) => {
    document.getElementById(elId).addEventListener('input', (e) => {
      const nb = getCurrentNotebook();
      if (!nb) return;
      ensureNotebookExtras(nb).diary[key] = e.target.value;
      saveData();
    });
  };
  bindDiaryField('diary-title-input', 'title');
  bindDiaryField('diary-subtitle-input', 'subtitle');
  bindDiaryField('diary-grateful', 'grateful');
  bindDiaryField('diary-plan', 'plan');
  bindDiaryField('diary-future', 'future');

  // Auto-save editable Diary section tags & field labels
  document.querySelectorAll('#mode-diary-panel [data-label-key]').forEach((el) => {
    el.addEventListener('input', () => {
      const nb = getCurrentNotebook();
      if (!nb) return;
      const diary = ensureNotebookExtras(nb).diary;
      if (!diary.labels) diary.labels = { ...DEFAULT_DIARY_LABELS };
      diary.labels[el.getAttribute('data-label-key')] = el.textContent;
      saveData();
    });
  });

  // Diary Save, Save as Note & Clear/Delete buttons
  document.getElementById('diary-save-btn').addEventListener('click', () => {
    saveData();
    const btn = document.getElementById('diary-save-btn');
    btn.textContent = 'Saved! ✓';
    setTimeout(() => {
      btn.textContent = '💾 Save Diary';
    }, 1400);
  });

  document.getElementById('diary-save-note-btn').addEventListener('click', () => {
    const nb = getCurrentNotebook();
    if (!nb) return;
    const d = ensureNotebookExtras(nb).diary;
    const today = new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    const firstPhoto = (d.memories && d.memories.find((m) => m.src)) || d.mePhoto;
    const summaryLines = [
      `Mood: ${d.mood || '🙂'}  |  Rating: ${'⭐'.repeat(d.stars || 0)}`,
      d.grateful ? `Grateful for:\n${d.grateful}` : '',
      d.plan ? `Today's Plan:\n${d.plan}` : '',
      d.future ? `Dear Future Me:\n${d.future}` : '',
    ].filter(Boolean);

    nb.notes.unshift({
      id: makeId('note'),
      title: `Diary Entry (${today}) 💜`,
      type: 'text',
      text: summaryLines.join('\n\n') || 'My personal diary entry 💜',
      image: firstPhoto && firstPhoto.src ? firstPhoto.src : '',
      color: '#e5d9f2',
      updatedAt: today,
    });
    saveData();
    switchNotebookMode('grid');
  });

  document.getElementById('diary-clear-btn').addEventListener('click', () => {
    openConfirmModal('Clear and reset this Diary page?', () => {
      const nb = getCurrentNotebook();
      if (!nb) return;
      ensureNotebookExtras(nb).diary = getDefaultExtras().diary;
      saveData();
      renderDiaryPage();
    });
  });

  // Add Note button
  document.getElementById('add-note-btn').addEventListener('click', () => openNoteModal());

  // Note Type toggle buttons (Text Note vs Checklist)
  document.getElementById('type-text-btn').addEventListener('click', () => setNoteType('text'));
  document.getElementById('type-checklist-btn').addEventListener('click', () => setNoteType('checklist'));
  document.getElementById('add-checklist-item-btn').addEventListener('click', addChecklistDraftItem);

  // Live search inputs (filter as you type)
  document.getElementById('notebook-search-input').addEventListener('input', renderNotebookDetail);
  document.getElementById('global-search-input').addEventListener('input', renderGlobalSearch);

  // Save Notebook form
  document.getElementById('notebook-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('notebook-id-input').value;
    const name = document.getElementById('notebook-name-input').value.trim();
    const defaultMode = document.getElementById('notebook-style-input').value;
    if (!name) return;

    if (id) {
      // Update existing notebook
      const nb = notebooks.find((item) => item.id === id);
      if (nb) {
        nb.name = name;
        nb.coverId = selectedCoverId;
        nb.defaultMode = defaultMode;
      }
    } else {
      // Create new notebook
      notebooks.unshift({
        id: makeId('nb'),
        name,
        coverId: selectedCoverId,
        defaultMode,
        notes: [],
      });
    }

    saveData();
    closeModal('notebook-modal');
    renderNotebooks();
  });

  // Save Note form
  document.getElementById('note-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const noteId = document.getElementById('note-id-input').value;
    const title = document.getElementById('note-title-input').value.trim();
    const text = document.getElementById('note-text-input').value.trim();
    const cleanItems = draftChecklistItems
      .map((item) => ({ text: item.text.trim(), done: Boolean(item.done) }))
      .filter((item) => item.text.length > 0);

    if (!title) return;
    if (selectedNoteType === 'text' && !text && !draftNoteImage) return;
    if (selectedNoteType === 'checklist' && cleanItems.length === 0 && !draftNoteImage) return;

    const nb = notebooks.find((item) => item.id === currentNotebookId);
    if (!nb) return;

    const today = new Date().toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    });

    if (noteId) {
      // Update existing note
      const note = nb.notes.find((n) => n.id === noteId);
      if (note) {
        note.title = title;
        note.type = selectedNoteType;
        note.text = selectedNoteType === 'text' ? text : '';
        note.items = selectedNoteType === 'checklist' ? cleanItems : [];
        note.image = draftNoteImage;
        note.color = selectedNoteColor;
        note.updatedAt = today;
      }
    } else {
      // Create new note
      nb.notes.unshift({
        id: makeId('note'),
        title,
        type: selectedNoteType,
        text: selectedNoteType === 'text' ? text : '',
        items: selectedNoteType === 'checklist' ? cleanItems : [],
        image: draftNoteImage,
        color: selectedNoteColor,
        updatedAt: today,
      });
    }

    saveData();
    closeModal('note-modal');

    if (!searchView.classList.contains('hidden')) {
      renderGlobalSearch();
    } else {
      renderNotebookDetail();
    }
  });

  // Confirm delete action
  document.getElementById('confirm-delete-btn').addEventListener('click', () => {
    if (typeof pendingDeleteAction === 'function') {
      pendingDeleteAction();
    }
    pendingDeleteAction = null;
    closeModal('confirm-modal');
  });

  // Close modal buttons & backdrop click
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close')));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        backdrop.classList.add('hidden');
      }
    });
  });
});
