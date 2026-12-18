/*
   script.js — Лабораторна робота №4, Частина 1
   Варіант 7
*/

// ===== 1. ЗБЕРІГАННЯ ДАНИХ У БРАУЗЕРІ (localStorage) =====

// Збираємо інформацію про операційну систему та браузер
const systemInfo = {
  userAgent: navigator.userAgent,          // повний рядок браузера та ОС
  platform: navigator.platform,            // платформа (наприклад, Win32)
  language: navigator.language,            // мова браузера
  cookiesEnabled: navigator.cookieEnabled, // чи увімкнені cookie
  online: navigator.onLine,                // чи є підключення до мережі
  screen: screen.width + 'x' + screen.height, // роздільна здатність екрана
  cpuCores: navigator.hardwareConcurrency, // кількість ядер процесора
};

// Зберігаємо кожну пару ключ/значення в localStorage
for (const key in systemInfo) {
  localStorage.setItem(key, String(systemInfo[key]));
}

// Виводимо ВСЕ, що є в localStorage, у футер
function showLocalStorage() {
  const list = document.getElementById('storage-list');
  list.innerHTML = '';
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const value = localStorage.getItem(key);
    const li = document.createElement('li');
    const b = document.createElement('b');
    b.textContent = key + ': ';
    li.append(b, value);
    list.appendChild(li);
  }
}
showLocalStorage();


// ===== 2. ДИНАМІЧНИЙ ВМІСТ ІЗ СЕРВЕРА (Fetch API) =====

const VARIANT = 7;
const COMMENTS_URL = 'https://jsonplaceholder.typicode.com/posts/' + VARIANT + '/comments';

async function loadReviews() {
  const status = document.getElementById('reviews-status');
  const container = document.getElementById('reviews-list');
  try {
    const response = await fetch(COMMENTS_URL);
    if (!response.ok) {
      throw new Error('Помилка сервера: ' + response.status);
    }
    const comments = await response.json();
    status.textContent = 'Отримано відгуків: ' + comments.length;

    // Виводимо коментарі в порядку їх отримання
    comments.forEach(function (comment) {
      const card = document.createElement('article');
      card.className = 'review';
      // textContent (а не innerHTML) — захист від вставки чужого HTML-коду
      const title = document.createElement('h3');
      title.textContent = comment.name;
      const email = document.createElement('p');
      email.className = 'review-email';
      email.textContent = comment.email;
      const text = document.createElement('p');
      text.textContent = comment.body;
      card.append(title, email, text);
      container.appendChild(card);
    });
  } catch (error) {
    status.textContent = 'Не вдалося завантажити відгуки: ' + error.message;
    console.error('Error:', error);
  }
}
loadReviews();


// ===== 3. МОДАЛЬНЕ ВІКНО З ФОРМОЮ (через 1 хвилину) =====

const modal = document.getElementById('feedback-modal');
const closeBtn = document.getElementById('modal-close');

setTimeout(function () {
  modal.classList.add('open');   // показуємо вікно
}, 60000);                       // 60000 мс = 1 хвилина

closeBtn.addEventListener('click', function () {
  modal.classList.remove('open'); // ховаємо вікно
});


// ===== 4. НІЧНИЙ / ДЕННИЙ РЕЖИМ =====

const themeBtn = document.getElementById('theme-toggle');

function setTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.add('dark');
    themeBtn.textContent = '☀️ Денна тема';
  } else {
    document.body.classList.remove('dark');
    themeBtn.textContent = '🌙 Нічна тема';
  }
}

// Автоматичний вибір теми за часом доби
const hours = new Date().getHours();
if (hours >= 7 && hours < 21) {
  setTheme('light');   // день: 07:00–20:59
} else {
  setTheme('dark');    // ніч: увесь інший час
}

// Ручне перемикання кнопкою
themeBtn.addEventListener('click', function () {
  const isDark = document.body.classList.contains('dark');
  setTheme(isDark ? 'light' : 'dark');
});
