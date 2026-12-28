const header = document.querySelector('.header');
const mobile = window.matchMedia('(width < 48em)');
const hideDistance = 80;
const showDistance = 8;
let startY = window.scrollY;

function showHeader() {
  header.classList.remove('header--hidden');
  startY = window.scrollY;
}

function updateHeader() {
  if (!mobile.matches) return;
  if (header.querySelector(':is(:focus-visible, :popover-open)')) return showHeader();

  const maxY = document.documentElement.scrollHeight - window.innerHeight;
  const y = Math.max(0, Math.min(window.scrollY, maxY));

  // Пока шапка видна, отсчитываем путь от верхней точки, пока скрыта — от нижней.
  const hidden = header.classList.contains('header--hidden');
  startY = hidden ? Math.max(startY, y) : Math.min(startY, y);

  if (hidden && (startY - y >= showDistance || y === 0)) showHeader();
  if (!hidden && y - startY >= hideDistance) {
    header.classList.add('header--hidden');
    startY = y;
  }
}

window.addEventListener('scroll', updateHeader, { passive: true });
mobile.addEventListener('change', showHeader);
header.addEventListener('focusin', showHeader);

const menu = header.querySelector('.header__menu');

menu.addEventListener('keydown', (event) => {
  if (event.key !== 'Tab') return;

  const items = menu.querySelectorAll('button:enabled, a[href]');
  const first = items[0];
  const last = items[items.length - 1];

  // На границе меню продолжаем обход с противоположного края.
  if (event.target === (event.shiftKey ? first : last)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
});

menu.addEventListener('click', (event) => {
  if (event.target.closest('a[href]')) menu.hidePopover();
});
