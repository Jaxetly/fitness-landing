const cards = [...document.querySelectorAll('.service-card')];
const controls = document.querySelector('.services__controls');
let activeIndex = cards.findIndex((card) => card.classList.contains('service-card--active'));

function selectService(step) {
  cards[activeIndex].classList.remove('service-card--active');
  activeIndex = (activeIndex + step + cards.length) % cards.length;
  cards[activeIndex].classList.add('service-card--active');
}

controls.hidden = false;
controls.querySelectorAll('button').forEach((button) => {
  button.addEventListener('click', () => selectService(Number(button.dataset.step)));
});

cards.forEach((card) => {
  const details = card.querySelector('details');
  details.addEventListener('toggle', () => {
    if (details.open) details.scrollIntoView({ block: 'nearest' });
  });
});
